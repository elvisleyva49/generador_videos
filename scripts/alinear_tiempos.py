"""Alinea el audio WAV de un proyecto con Whisper + RMS para obtener cortes y wordFrames.

Uso:
    python scripts/alinear_tiempos.py --video VideoViralBase

Requiere `faster-whisper` en Python. Imprime en JSON los bloques de habla
detectados por energía RMS y las marcas palabra por palabra de Whisper para
construir o actualizar `timeline.ts` y `captions.ts`.
"""

import argparse
import json
import math
import pathlib
import struct
import wave

import numpy as np
from faster_whisper import WhisperModel

ROOT = pathlib.Path(__file__).resolve().parent.parent
FPS = 60


def read_wav_mono(path: pathlib.Path) -> tuple[int, list[int]]:
    with wave.open(str(path), "rb") as wf:
        if wf.getnchannels() != 1 or wf.getsampwidth() != 2:
            raise ValueError("Se esperaba WAV PCM mono de 16 bits")
        rate = wf.getframerate()
        raw = wf.readframes(wf.getnframes())
    samples = list(struct.unpack(f"<{len(raw) // 2}h", raw))
    return rate, samples


def detect_speech_chunks(
    rate: int, samples: list[int], threshold_db: float = -38.0, min_silence_ms: int = 240
) -> list[dict]:
    win = int(rate * 0.01)  # 10 ms
    rms_db = []
    for i in range(0, len(samples), win):
        chunk = samples[i : i + win]
        if not chunk:
            continue
        mean_sq = sum(s * s for s in chunk) / len(chunk)
        db = 20 * math.log10(max(1e-9, math.sqrt(mean_sq) / 32768.0))
        rms_db.append(db)

    active = [db > threshold_db for db in rms_db]
    min_gap = max(1, min_silence_ms // 10)
    chunks = []
    start_idx = None
    silence_run = 0

    for idx, is_speech in enumerate(active):
        if is_speech:
            if start_idx is None:
                start_idx = idx
            silence_run = 0
        elif start_idx is not None:
            silence_run += 1
            if silence_run >= min_gap:
                end_idx = idx - silence_run + 1
                chunks.append(
                    {
                        "start_s": round(start_idx * 0.01, 3),
                        "end_s": round(end_idx * 0.01, 3),
                        "start_frame": round(start_idx * 0.01 * FPS),
                        "end_frame": round(end_idx * 0.01 * FPS),
                    }
                )
                start_idx = None
                silence_run = 0

    if start_idx is not None:
        end_idx = len(active)
        chunks.append(
            {
                "start_s": round(start_idx * 0.01, 3),
                "end_s": round(end_idx * 0.01, 3),
                "start_frame": round(start_idx * 0.01 * FPS),
                "end_frame": round(end_idx * 0.01 * FPS),
            }
        )
    return chunks


def resolve_voice_config(video_id: str) -> pathlib.Path:
    for folder in ("videos", "whatif"):
        candidate = ROOT / "src" / folder / video_id / "voice.json"
        if candidate.exists():
            return candidate
    raise SystemExit(
        f"No existe voice.json para {video_id} ni en src/videos/ ni en src/whatif/"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Analiza tiempos de voz para Remotion.")
    parser.add_argument("--video", required=True, help="Nombre de carpeta bajo src/videos/ o src/whatif/")
    parser.add_argument("--model", default="small", help="Modelo faster-whisper (default: small)")
    parser.add_argument("--out", help="Ruta opcional para guardar el JSON completo")
    args = parser.parse_args()

    cfg_path = resolve_voice_config(args.video)
    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
    wav_path = ROOT / cfg.get("audioFile", f"public/audio/{args.video}.wav")
    if not wav_path.exists():
        raise SystemExit(f"No existe el audio: {wav_path}")

    rate, samples = read_wav_mono(wav_path)
    total_frames = round((len(samples) / rate) * FPS)
    rms_chunks = detect_speech_chunks(rate, samples)

    # Convert PCM int16 -> float32 16 kHz numpy array to bypass PyAV container decoding.
    arr = np.asarray(samples, dtype=np.float32) / 32768.0
    if rate != 16000:
        target_len = int(round(len(arr) * 16000 / rate))
        arr = np.interp(
            np.linspace(0, len(arr) - 1, target_len, dtype=np.float32),
            np.arange(len(arr), dtype=np.float32),
            arr,
        ).astype(np.float32)

    model = WhisperModel(args.model, device="cpu", compute_type="int8")
    segments, _ = model.transcribe(arr, language="es", word_timestamps=True)
    words = []
    for seg in segments:
        for w in seg.words or []:
            words.append(
                {
                    "word": w.word.strip(),
                    "start_s": round(w.start, 3),
                    "end_s": round(w.end, 3),
                    "frame": round(w.start * FPS),
                }
            )

    report = {
        "video": args.video,
        "sample_rate": rate,
        "total_samples": len(samples),
        "total_frames": total_frames,
        "duration_s": round(len(samples) / rate, 3),
        "rms_chunks": rms_chunks,
        "words": words,
    }

    if args.out:
        out_path = pathlib.Path(args.out)
        out_path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"Reporte guardado en {out_path}")
    else:
        print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
