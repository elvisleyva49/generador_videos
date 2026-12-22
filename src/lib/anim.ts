import {Easing, interpolate} from 'remotion';

export const TAU = Math.PI * 2;

/** Deterministic pseudo random so every render produces identical particles. */
export const seeded = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** 0 -> 1 -> 0 ease used for soft pulses. */
export const pulse = (frame: number, speed: number, phase = 0) =>
  0.5 + 0.5 * Math.sin(frame * speed + phase);

export const smoothstep = (
  frame: number,
  inputRange: [number, number],
  outputRange: [number, number] = [0, 1],
) =>
  interpolate(frame, inputRange, outputRange, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Soft window: 1 at `center`, falling to 0 at `center ± halfWidth`. */
export const bell = (value: number, center: number, halfWidth: number) => {
  const distance = Math.abs(value - center) / halfWidth;
  if (distance >= 1) {
    return 0;
  }
  return 0.5 + 0.5 * Math.cos(distance * Math.PI);
};
