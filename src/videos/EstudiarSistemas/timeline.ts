/**
 * Timeline for EstudiarSistemas, synced to public/audio/EstudiarSistemas.wav
 * (24 kHz mono PCM, 55.100 s = 3306 frames at 60 fps).
 */
export const FPS = 60;

export const SCENE_CUTS = {
  hook: 0, // 0.000 s — "¿Qué pasaría si decides estudiar..."
  mathTrick: 664, // 11.067 s — "Al principio las matemáticas..."
  midnightBug: 1268, // 21.133 s — "Pasarás madrugadas enteras..."
  worldInside: 1856, // 30.933 s — "Empiezas a entender..."
  careerField: 2358, // 39.300 s — "Al egresar puedes crear..."
  close: 2918, // 48.633 s — "Así que ya sabes:"
} as const;

export const SCENE_DURATIONS = {
  hook: 664,
  mathTrick: 604,
  midnightBug: 588,
  worldInside: 502,
  careerField: 560,
  close: 388,
} as const;

export const TOTAL_FRAMES = 3306;

export const CREATOR_SWITCH_FRAME = SCENE_CUTS.close + 120;
