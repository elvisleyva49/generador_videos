import {Composition, staticFile} from 'remotion';
import {getAudioDurationInSeconds} from '@remotion/media-utils';
import {FPS, TOTAL_FRAMES} from './lib/timeline';
import {VideoViralBase} from './VideoViralBase';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VideoViralBase"
        component={VideoViralBase}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={async () => {
          // The composition length is always the exact length of the voice-over.
          const durationInSeconds = await getAudioDurationInSeconds(
            staticFile('voz.wav'),
          );
          return {
            durationInFrames: Math.max(1, Math.round(durationInSeconds * FPS)),
          };
        }}
      />
    </>
  );
};
