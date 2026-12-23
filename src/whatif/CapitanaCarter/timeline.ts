/**
 * Timeline for CapitanaCarter (What If...? T1E1 full-context micro-episode),
 * synced to public/audio/CapitanaCarter.wav
 * (24 kHz mono PCM, 111.400 s = 6684 frames at 60 fps, voice Charon).
 */
export const FPS = 60;

export const SCENE_CUTS = {
  hook: 0, // 0.000 s — "En 1943, la agente Peggy Carter..."
  sabotage: 1300, // 21.667 s — "Entre los testigos de arriba..."
  decision: 2408, // 40.133 s — "Con el reactor perdiendo energía..."
  debut: 3590, // 59.833 s — "Emergió con fuerza sobrehumana..."
  convoy: 4675, // 77.917 s — "Esa noche, bajo la lluvia del bosque..."
  epilogue: 5731, // 95.517 s — "Con ese cubo en manos aliadas..."
} as const;

export const SCENE_DURATIONS = {
  hook: 1300,
  sabotage: 1108,
  decision: 1182,
  debut: 1085,
  convoy: 1056,
  epilogue: 953,
} as const;

export const TOTAL_FRAMES = 6684;
