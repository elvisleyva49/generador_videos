import {staticFile} from 'remotion';
import {getAudioDurationInSeconds} from '@remotion/media-utils';

/**
 * Computes exact frame count from a WAV/audio file under `public/`
 * so every Composition length matches its voice-over without drift.
 */
export const getAudioDurationMetadata = async (
  publicAudioPath: string,
  fps: number,
) => {
  const durationInSeconds = await getAudioDurationInSeconds(
    staticFile(publicAudioPath),
  );
  return {
    durationInFrames: Math.max(1, Math.round(durationInSeconds * fps)),
  };
};
