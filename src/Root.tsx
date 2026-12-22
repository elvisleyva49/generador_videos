import {Composition, Folder} from 'remotion';
import {getAudioDurationMetadata} from './shared/audioDuration';
import {
  FPS as GRAVITY_FPS,
  TOTAL_FRAMES as GRAVITY_TOTAL_FRAMES,
} from './videos/Gravedad5Segundos/timeline';
import {Gravedad5Segundos} from './videos/Gravedad5Segundos/Gravedad5Segundos';
import {
  FPS as SUN_FPS,
  TOTAL_FRAMES as SUN_TOTAL_FRAMES,
} from './videos/SolApagado/timeline';
import {SolApagado} from './videos/SolApagado/SolApagado';
import {FPS, TOTAL_FRAMES} from './videos/VideoViralBase/timeline';
import {VideoViralBase} from './videos/VideoViralBase/VideoViralBase';

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Videos">
      <Composition
        id="VideoViralBase"
        component={VideoViralBase}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={() =>
          getAudioDurationMetadata('audio/VideoViralBase.wav', FPS)
        }
      />
      <Composition
        id="Gravedad5Segundos"
        component={Gravedad5Segundos}
        durationInFrames={GRAVITY_TOTAL_FRAMES}
        fps={GRAVITY_FPS}
        width={1080}
        height={1920}
        calculateMetadata={() =>
          getAudioDurationMetadata('audio/Gravedad5Segundos.wav', GRAVITY_FPS)
        }
      />
      <Composition
        id="SolApagado"
        component={SolApagado}
        durationInFrames={SUN_TOTAL_FRAMES}
        fps={SUN_FPS}
        width={1080}
        height={1920}
        calculateMetadata={() =>
          getAudioDurationMetadata('audio/SolApagado.wav', SUN_FPS)
        }
      />
    </Folder>
  );
};
