"""Generador estándar de voz para composiciones de Remotion (Gemini TTS).

Uso:
    python scripts/generar_voz.py --video VideoViralBase

Lee `src/videos/<video>/voice.json`, concatena las escenas con `<long pause>`,
llama a Gemini TTS (`gemini-3.8-flash-tts`, voz `Fenrir` en estilo natural por defecto),
extrae el PCM mono de 24 kHz limpiando chunks extra y rellena silencio hasta un
múltiplo exacto de 400 muestras (1 fotograma a 60 fps).
"""

import argparse
import base64
import json
import os
import pathlib
import re
import struct
import wave
from io import BytesIO

from google import genai

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODEL = "gemini-3.8-flash-tts"
DEFAULT_VOICE = "Fenrir"
DEFAULT_STYLE = (
    "Natural Latin-American Spanish documentary narrator, neutral Mexican "
    "accent, warm, clear and engaging, natural pacing."
)
SAMPLE_RATE = 24000
FPS = 60
SAMPLES_PER_FRAME = SAMPLE_RATE // FPS  # 400


def load_api_key() -> str:
    key = os.environ.get("GEMINI_API_KEY")
    if key:
        return key.strip()
    env_path = ROOT / ".env"
    if not env_path.exists():
        raise SystemExit("Falta GEMINI_API_KEY (variable de entorno o .env)")
    match = re.search(
        r"^GEMINI_API_KEY=(.+)$", env_path.read_text(encoding="utf-8"), re.M
    )
    if not match:
        raise SystemExit("Falta GEMINI_API_KEY en .env")
    return match.group(1).strip()


def extract_pcm(wav_bytes: bytes) -> bytes:
    """Devuelve solo el bloque PCM del WAV (ignora chunks extra como C2PA)."""
    if wav_bytes[:4] != b"RIFF" or wav_bytes[8:12] != b"WAVE":
        return wav_bytes
    offset = 12
    fmt = None
    data = None
    while offset + 8 <= len(wav_bytes):
        chunk_id = wav_bytes[offset : offset + 4]
        size = struct.unpack_from("<I", wav_bytes, offset + 4)[0]
        body = wav_bytes[offset + 8 : offset + 8 + size]
        if chunk_id == b"fmt ":
            fmt = struct.unpack_from("<HHIIHH", body, 0)
        elif chunk_id == b"data":
            data = body
        offset += 8 + size + (size % 2)
    if data is None:
        raise ValueError("El WAV no contiene un chunk data")
    if fmt is not None and fmt != (1, 1, SAMPLE_RATE, SAMPLE_RATE * 2, 2, 16):
        raise ValueError(
            f"Formato inesperado (se esperaba PCM mono 24 kHz 16 bits): {fmt}"
        )
    return data


def build_wav(pcm: bytes, pad_to_frames: bool = True) -> bytes:
    """Envuelve el PCM en un WAV limpio y lo rellena hasta un frame exacto de 60 fps."""
    frame_bytes = SAMPLES_PER_FRAME * 2
    pcm = pcm[: len(pcm) - (len(pcm) % 2)]
    if pad_to_frames:
        remainder = len(pcm) % frame_bytes
        if remainder:
            pcm += b"\x00" * (frame_bytes - remainder)
    out = BytesIO()
    with wave.open(out, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm)
    return out.getvalue()


def main() -> None:
    parser = argparse.ArgumentParser(description="Genera voz.wav para un proyecto Remotion.")
    parser.add_argument("--video", required=True, help="Nombre de carpeta bajo src/videos/")
    parser.add_argument("--style", help="Sobrescribe el estilo definido en voice.json")
    parser.add_argument("--voice", help="Sobrescribe la voz definida en voice.json")
    args = parser.parse_args()

    config_path = ROOT / "src" / "videos" / args.video / "voice.json"
    if not config_path.exists():
        raise SystemExit(f"No existe {config_path}")

    cfg = json.loads(config_path.read_text(encoding="utf-8"))
    scenes = cfg["scenes"]
    script = " <long pause>\n\n".join(scene["text"].strip() for scene in scenes)
    voice = args.voice or cfg.get("voice") or DEFAULT_VOICE
    style = args.style or cfg.get("style") or DEFAULT_STYLE
    out_path = ROOT / cfg.get("audioFile", f"public/audio/{args.video}.wav")
    out_path.parent.mkdir(parents=True, exist_ok=True)

    client = genai.Client(
        api_key=load_api_key(),
        http_options={"api_version": "v1beta"},
    )
    interaction = client.interactions.create(
        model=MODEL,
        input=[
            {
                "type": "user_input",
                "content": [
                    {
                        "type": "text",
                        "text": script,
                        "annotations": [{"type": "speech_metadata", "style": style}],
                    }
                ],
            }
        ],
        response_format={"type": "audio"},
        generation_config={"speech_config": [{"voice": voice}]},
    )
    raw = base64.b64decode(interaction.output_audio.data)
    wav = build_wav(extract_pcm(raw))
    out_path.write_bytes(wav)

    data_bytes = len(wav) - 44
    samples = data_bytes // 2
    seconds = samples / SAMPLE_RATE
    print(
        f"Audio guardado en {out_path} | voz={voice} | "
        f"{seconds:.3f} s | {samples // SAMPLES_PER_FRAME} frames a {FPS} fps"
    )


if __name__ == "__main__":
    main()
