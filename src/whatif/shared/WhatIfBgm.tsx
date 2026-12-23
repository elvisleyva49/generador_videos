import {Audio, interpolate, staticFile, useVideoConfig} from 'remotion';

export type WhatIfAudioProps = {
  includeMusic?: boolean;
  musicVolume?: number;
};

type WhatIfBgmProps = {
  enabled?: boolean;
  baseVolume?: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
};

/** Cama musical CC0 estándar para episodios What If con fade-in/out automático. */
export const WhatIfBgm: React.FC<WhatIfBgmProps> = ({
  enabled = true,
  baseVolume = 0.09,
  fadeInFrames = 45,
  fadeOutFrames = 150,
}) => {
  const {durationInFrames} = useVideoConfig();

  if (!enabled || baseVolume <= 0) {
    return null;
  }

  return (
    <Audio
      src={staticFile('audio/whatif_bgm.mp3')}
      loop
      volume={(f) => {
        const fadeIn =
          fadeInFrames > 0
            ? interpolate(f, [0, fadeInFrames], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : 1;
        const fadeOutStart = Math.max(0, durationInFrames - fadeOutFrames);
        const fadeOut =
          fadeOutFrames > 0
            ? interpolate(f, [fadeOutStart, durationInFrames], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : 1;
        return baseVolume * fadeIn * fadeOut;
      }}
    />
  );
};
