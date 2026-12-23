/**
 * Timeline for AguantarEstornudo, synced to public/audio/AguantarEstornudo.wav
 * (24 kHz mono PCM, 54.650 s = 3279 frames at 60 fps).
 */
export const FPS = 60;

export const SCENE_CUTS = {
  hook: 0, // 0.000 s — "¿Qué pasaría si te aguantas..."
  pressure: 517, // 8.617 s — "Un estornudo sale a más de..."
  ears: 1130, // 18.833 s — "La primera parada son los oídos."
  throatEyes: 1747, // 29.117 s — "Esa misma sacudida tensa..."
  howTo: 2344, // 39.067 s — "Por eso nunca lo detengas..."
  close: 2888, // 48.133 s — "Así que ya sabes:"
} as const;

export const SCENE_DURATIONS = {
  hook: 517,
  pressure: 613,
  ears: 617,
  throatEyes: 597,
  howTo: 544,
  close: 391,
} as const;

export const TOTAL_FRAMES = 3279;

export const RELIEF_SWITCH_FRAME = SCENE_CUTS.howTo + 267;
