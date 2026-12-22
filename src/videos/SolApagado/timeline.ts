/**
 * Timeline for SolApagado, synced to public/audio/SolApagado.wav
 * (24 kHz mono PCM, 54.183 s = 3251 frames at 60 fps).
 */
export const FPS = 60;

export const SCENE_CUTS = {
  hook: 0, // 0.000 s — "¿Qué pasaría si el Sol se apagara..."
  eightMinutes: 516, // 8.600 s — "Al minuto ocho..."
  firstWeek: 1118, // 18.633 s — "En una semana..."
  firstYear: 1664, // 27.733 s — "Al año siguiente..."
  deepLife: 2246, // 37.433 s — "Pero bajo kilómetros de hielo..."
  balance: 2820, // 47.000 s — "Cada mañana que sientes su calor..."
} as const;

export const SCENE_DURATIONS = {
  hook: 516,
  eightMinutes: 602,
  firstWeek: 546,
  firstYear: 582,
  deepLife: 574,
  balance: 431,
} as const;

export const TOTAL_FRAMES = 3251;

/** Global frame where HUD transitions to warm sunrise / life sustained. */
export const SUN_RESTORE_FRAME = SCENE_CUTS.balance + 90;
