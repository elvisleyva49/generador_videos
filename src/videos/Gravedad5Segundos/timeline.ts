/**
 * Timeline for Gravedad5Segundos, synced to public/audio/Gravedad5Segundos.wav
 * (24 kHz mono PCM, 61.833 s = 3710 frames at 60 fps).
 */
export const FPS = 60;

export const SCENE_CUTS = {
  hook: 0, // 0.000 s — "¿Qué pasaría si no hubiera gravedad..."
  liftoff: 596, // 9.933 s — "Segundo uno:"
  atmosphere: 1168, // 19.467 s — "Segundo dos y tres:"
  body: 1826, // 30.433 s — "Segundo cuatro:"
  impact: 2482, // 41.367 s — "Segundo cinco:"
  balance: 3244, // 54.067 s — "Por suerte,"
} as const;

export const SCENE_DURATIONS = {
  hook: 596,
  liftoff: 572,
  atmosphere: 658,
  body: 656,
  impact: 762,
  balance: 466,
} as const;

export const TOTAL_FRAMES = 3710;

/** Global frame where the HUD flips from 0.0 m/s² emergency back to stable gravity. */
export const BALANCE_SWITCH_FRAME = SCENE_CUTS.balance + 120;
