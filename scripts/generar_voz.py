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


def load_api_keys() -> list[str]:
    """Carga clave principal y respaldos (GEMINI_API_KEY, _2.._4 o GEMINI_API_KEYS)."""
    env_vars: dict[str, str] = {}
    env_path = ROOT / ".env"
    if env_path.exists():
        for raw_line in env_path.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            env_vars[k.strip()] = v.strip().strip('"').strip("'")

    def get_val(name: str) -> str:
        return (os.environ.get(name) or env_vars.get(name) or "").strip()

    keys: list[str] = []
    for name in (
        "GEMINI_API_KEY",
        "GEMINI_API_KEY_2",
        "GEMINI_API_KEY_3",
        "GEMINI_API_KEY_4",
    ):
        val = get_val(name)
        if val and val not in keys:
            keys.append(val)

    extra = get_val("GEMINI_API_KEYS")
    if extra:
        for item in extra.split(","):
            cleaned = item.strip()
            if cleaned and cleaned not in keys:
                keys.append(cleaned)

    if not keys:
        raise SystemExit("Falta GEMINI_API_KEY (o GEMINI_API_KEY_2..4) en .env")
    return keys


def is_quota_error(exc: Exception) -> bool:
    msg = str(exc).upper()
    return any(
        token in msg
        for token in ("429", "RESOURCE_EXHAUSTED", "QUOTA", "RATE_LIMIT", "EXHAUSTED")
    )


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


def resolve_voice_config(video_id: str) -> pathlib.Path:
    for folder in ("videos", "whatif"):
        candidate = ROOT / "src" / folder / video_id / "voice.json"
        if candidate.exists():
            return candidate
    raise SystemExit(
        f"No existe voice.json para {video_id} ni en src/videos/ ni en src/whatif/"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Genera voz.wav para un proyecto Remotion.")
    parser.add_argument("--video", required=True, help="Nombre de carpeta bajo src/videos/ o src/whatif/")
    parser.add_argument("--style", help="Sobrescribe el estilo definido en voice.json")
    parser.add_argument("--voice", help="Sobrescribe la voz definida en voice.json")
    parser.add_argument(
        "--key",
        type=int,
        default=1,
        help="Número de clave inicial (1..N) antes de rotar respaldos",
    )
    args = parser.parse_args()

    config_path = resolve_voice_config(args.video)

    cfg = json.loads(config_path.read_text(encoding="utf-8"))
    scenes = cfg["scenes"]
    script = " <long pause>\n\n".join(scene["text"].strip() for scene in scenes)
    voice = args.voice or cfg.get("voice") or DEFAULT_VOICE
    style = args.style or cfg.get("style") or DEFAULT_STYLE
    out_path = ROOT / cfg.get("audioFile", f"public/audio/{args.video}.wav")
    out_path.parent.mkdir(parents=True, exist_ok=True)

    keys = load_api_keys()
    start_idx = max(0, (args.key - 1) % len(keys))
    ordered_slots = [((start_idx + i) % len(keys)) for i in range(len(keys))]

    interaction = None
    used_slot = 1
    last_err: Exception | None = None
    for slot in ordered_slots:
        client = genai.Client(
            api_key=keys[slot],
            http_options={"api_version": "v1beta"},
        )
        try:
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
            used_slot = slot + 1
            break
        except Exception as exc:
            last_err = exc
            if is_quota_error(exc) and slot != ordered_slots[-1]:
                print(
                    f"Cuota/límite alcanzado en clave #{slot + 1}; cambiando a respaldo..."
                )
                continue
            raise

    if interaction is None:
        raise RuntimeError(f"No se pudo generar el audio: {last_err}")

    raw = base64.b64decode(interaction.output_audio.data)
    wav = build_wav(extract_pcm(raw))
    out_path.write_bytes(wav)

    data_bytes = len(wav) - 44
    samples = data_bytes // 2
    seconds = samples / SAMPLE_RATE
    print(
        f"Audio guardado en {out_path} | voz={voice} | clave=#{used_slot} | "
        f"{seconds:.3f} s | {samples // SAMPLES_PER_FRAME} frames a {FPS} fps"
    )


if __name__ == "__main__":
    main()
