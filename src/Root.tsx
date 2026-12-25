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
import {
  FPS as ESTUDIAR_FPS,
  TOTAL_FRAMES as ESTUDIAR_TOTAL_FRAMES,
} from './videos/EstudiarSistemas/timeline';
import {EstudiarSistemas} from './videos/EstudiarSistemas/EstudiarSistemas';
import {
  FPS as SNEEZE_FPS,
  TOTAL_FRAMES as SNEEZE_TOTAL_FRAMES,
} from './videos/AguantarEstornudo/timeline';
import {AguantarEstornudo} from './videos/AguantarEstornudo/AguantarEstornudo';
import {
  FPS as CARTER_FPS,
  TOTAL_FRAMES as CARTER_TOTAL_FRAMES,
} from './whatif/CapitanaCarter/timeline';
import {CapitanaCarter} from './whatif/CapitanaCarter/CapitanaCarter';
import {
  FPS as TCHALLA_FPS,
  TOTAL_FRAMES as TCHALLA_TOTAL_FRAMES,
} from './whatif/TChallaStarLord/timeline';
import {TChallaStarLord} from './whatif/TChallaStarLord/TChallaStarLord';
import {FPS, TOTAL_FRAMES} from './videos/VideoViralBase/timeline';
import {VideoViralBase} from './videos/VideoViralBase/VideoViralBase';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Videos">
      <Composition
        id="VideoPrueba"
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
      <Composition
        id="EstudiarSistemas"
        component={EstudiarSistemas}
        durationInFrames={ESTUDIAR_TOTAL_FRAMES}
        fps={ESTUDIAR_FPS}
        width={1080}
        height={1920}
        calculateMetadata={() =>
          getAudioDurationMetadata('audio/EstudiarSistemas.wav', ESTUDIAR_FPS)
        }
      />
      <Composition
        id="AguantarEstornudo"
        component={AguantarEstornudo}
        durationInFrames={SNEEZE_TOTAL_FRAMES}
        fps={SNEEZE_FPS}
        width={1080}
        height={1920}
        calculateMetadata={() =>
          getAudioDurationMetadata('audio/AguantarEstornudo.wav', SNEEZE_FPS)
        }
      />
    </Folder>
    <Folder name="WhatIf">
      <Composition
        id="CapitanaCarter"
        component={CapitanaCarter}
        durationInFrames={CARTER_TOTAL_FRAMES}
        fps={CARTER_FPS}
        width={1080}
        height={1920}
        defaultProps={{includeMusic: true, musicVolume: 0.09}}
        calculateMetadata={() =>
          getAudioDurationMetadata('audio/CapitanaCarter.wav', CARTER_FPS)
        }
      />
      <Composition
        id="TChallaStarLord"
        component={TChallaStarLord}
        durationInFrames={TCHALLA_TOTAL_FRAMES}
        fps={TCHALLA_FPS}
        width={1080}
        height={1920}
        calculateMetadata={() =>
          getAudioDurationMetadata('audio/TChallaStarLord.wav', TCHALLA_FPS)
        }
      />
    </Folder>
  </>
  );
};
