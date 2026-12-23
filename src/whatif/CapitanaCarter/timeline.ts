/**
 * Timeline for CapitanaCarter (What If...? T1E1 full-context micro-episode),
 * synced to public/audio/CapitanaCarter.wav
 * (24 kHz mono PCM, 117.800 s = 7068 frames at 60 fps, voice Charon).
 */
export const FPS = 60;

export const SCENE_CUTS = {
  hook: 0, // 0.000 s — "¿Qué pasaría si Peggy Carter..."
  sabotage: 1460, // 24.333 s — "Entre los testigos de arriba..."
  decision: 2425, // 40.417 s — "Con el reactor perdiendo energía..."
  debut: 3600, // 60.000 s — "Emergió con fuerza sobrehumana..."
  convoy: 4765, // 79.417 s — "Esa noche, bajo la lluvia del bosque..."
  epilogue: 5795, // 96.583 s — "Con ese cubo en manos aliadas..."
} as const;

export const SCENE_DURATIONS = {
  hook: 1460,
  sabotage: 965,
  decision: 1175,
  debut: 1165,
  convoy: 1030,
  epilogue: 1273,
} as const;

export const TOTAL_FRAMES = 7068;
