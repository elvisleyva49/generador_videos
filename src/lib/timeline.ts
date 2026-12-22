/**
 * Timeline shared by the composition, scenes and HUD.
 * Every cut is synced to the narration onsets in public/voz.wav
 * (24 kHz mono PCM, 70.183 s = 4211 frames at 60 fps).
 */
export const FPS = 60;

/** Global frame at which each scene's first spoken word starts. */
export const SCENE_CUTS = {
  hook: 0, // 0.000 s — "¿Qué pasaría si dejaras de dormir...?"
  first24: 493, // 8.217 s — "Primeras 24 horas:"
  microsleep: 1296, // 21.600 s — "A las 48 horas,"
  hallucinations: 2147, // 35.783 s — "A las 72 horas,"
  physical: 2924, // 48.733 s — "Pero el peligro no es solo mental."
  recovery: 3592, // 59.867 s — "Entonces, por fin,"
} as const;

/** Frames each scene stays on screen (the last one runs until the audio ends). */
export const SCENE_DURATIONS = {
  hook: 493,
  first24: 803,
  microsleep: 851,
  hallucinations: 777,
  physical: 668,
  recovery: 619,
} as const;

/** Exact length of public/voz.wav at 60 fps. */
export const TOTAL_FRAMES = 4211;

/** Scene 6 beats, in scene-local frames, matched to the narration. */
export const RECOVERY_BEATS = {
  /** "apagas la luz": the lamp is pulled and fades out. */
  lampOffStart: 132,
  lampPull: 140,
  lampOffEnd: 164,
  /** "duermes.": the character falls asleep and the header flips. */
  asleep: 200,
  /** "Las ondas del sueño profundo...": clock resets to 00:00, green waves start. */
  sleepWaves: 283,
} as const;

/**
 * Global frame where the HUD switches from "72 H · SIN DORMIR" to recovery.
 * Fires on "duermes." (local frame 200), together with the scene header and character.
 */
export const RECOVERY_SWITCH_FRAME =
  SCENE_CUTS.recovery + RECOVERY_BEATS.asleep;
