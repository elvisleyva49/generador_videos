"""Genera la narración completa de VideoViralBase con Gemini TTS (voz Fenrir).

Requiere `google-genai` y una clave de API en la variable de entorno
GEMINI_API_KEY o en el archivo .env de esta carpeta (GEMINI_API_KEY=...).
El resultado se guarda en public/voz.wav como PCM mono de 24 kHz y se rellena
con silencio hasta un múltiplo exacto de 400 muestras (1 fotograma a 60 fps).
"""

import base64
import os
import pathlib
import re
import struct
import wave
from io import BytesIO

from google import genai

MODEL = "gemini-3.8-flash-tts"
VOICE = "Fenrir"
SAMPLE_RATE = 24000
FPS = 60
SAMPLES_PER_FRAME = SAMPLE_RATE // FPS  # 400

SCRIPT = (
    "¿Qué pasaría si dejaras de dormir durante setenta y dos horas? "
    "Tu cuerpo empieza a cobrar la factura. <long pause>\n\n"
    "Primeras veinticuatro horas: tu cerebro está cansado, pero todavía puede "
    "mantenerse en pie. El cortisol sube y aparece la niebla mental: tu atención "
    "ya no es la misma. <long pause>\n\n"
    "A las cuarenta y ocho horas, tu cuerpo empieza a desconectarse sin avisar. "
    "Llegan los microsueños: tres segundos en los que tu cerebro se apaga. "
    "Parpadeas y pierdes recuerdos que ni recuerdas. <long pause>\n\n"
    "A las setenta y dos horas, la realidad empieza a romperse en tu cabeza. "
    "Ves sombras que se mueven, oyes ruidos que no están. Tu cerebro confunde "
    "lo real con lo imaginado. <long pause>\n\n"
    "Pero el peligro no es solo mental. Tu corazón late acelerado y el cortisol "
    "inunda cada rincón de tu sangre. El cuerpo cobra caro. <long pause>\n\n"
    "Entonces, por fin, apagas la luz y duermes. Las ondas del sueño profundo "
    "limpian tu cerebro. Mañana todo vuelve a empezar."
)

STYLE = (
    "Spanish-language suspense documentary narration, intense and authoritative, "
    "measured dramatic pace, crisp articulation, short weighty pauses between "
    "paragraphs, building tension with every scene and landing calmly on the "
    "final line."
)


def load_api_key() -> str:
    key = os.environ.get("GEMINI_API_KEY")
    if key:
        return key.strip()
    env_path = pathlib.Path(__file__).with_name(".env")
    match = re.search(r"^GEMINI_API_KEY=(.+)$", env_path.read_text(encoding="utf-8"), re.M)
    if not match:
        raise SystemExit("Falta GEMINI_API_KEY (variable de entorno o .env)")
    return match.group(1).strip()


def extract_pcm(wav_bytes: bytes) -> bytes:
    """Devuelve solo el bloque PCM del WAV (ignora chunks extra como C2PA)."""
    if wav_bytes[:4] != b"RIFF" or wav_bytes[8:12] != b"WAVE":
        # Algunos modelos devuelven PCM crudo sin cabecera.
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
        raise ValueError(f"Formato inesperado (se esperaba PCM mono 24 kHz 16 bits): {fmt}")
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
                        "text": SCRIPT,
                        "annotations": [{"type": "speech_metadata", "style": STYLE}],
                    }
                ],
            }
        ],
        response_format={"type": "audio"},
        generation_config={"speech_config": [{"voice": VOICE}]},
    )
    raw = base64.b64decode(interaction.output_audio.data)
    wav = build_wav(extract_pcm(raw))

    out_path = pathlib.Path(__file__).resolve().parent / "public" / "voz.wav"
    out_path.write_bytes(wav)

    data_bytes = len(wav) - 44
    samples = data_bytes // 2
    seconds = samples / SAMPLE_RATE
    print(
        f"Audio guardado en {out_path} | {seconds:.3f} s | "
        f"{samples // SAMPLES_PER_FRAME} frames a {FPS} fps"
    )


if __name__ == "__main__":
    main()
