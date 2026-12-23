import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {KineticCaptions} from '../../shared/KineticCaptions';
import {WhatIfAudioProps, WhatIfBgm} from '../shared/WhatIfBgm';
import {CAPTION_CUES} from './captions';
import {SCENE_CUTS, SCENE_DURATIONS} from './timeline';
import {Scene1Hook} from './scenes/Scene1Hook';
import {Scene2Sabotage} from './scenes/Scene2Sabotage';
import {Scene3Decision} from './scenes/Scene3Decision';
import {Scene4Debut} from './scenes/Scene4Debut';
import {Scene5Convoy} from './scenes/Scene5Convoy';
import {Scene6Epilogue} from './scenes/Scene6Epilogue';

export const CapitanaCarter: React.FC<WhatIfAudioProps> = ({
  includeMusic = true,
  musicVolume = 0.09,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050812',
        fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      <Audio src={staticFile('audio/CapitanaCarter.wav')} />
      <WhatIfBgm enabled={includeMusic} baseVolume={musicVolume} />

      <Sequence
        name="01 · Divergencia (1943)"
        from={SCENE_CUTS.hook}
        durationInFrames={SCENE_DURATIONS.hook}
      >
        <Scene1Hook />
      </Sequence>
      <Sequence
        name="02 · El espía y la explosión"
        from={SCENE_CUTS.sabotage}
        durationInFrames={SCENE_DURATIONS.sabotage}
      >
        <Scene2Sabotage />
      </Sequence>
      <Sequence
        name="03 · Decisión sin tiempo"
        from={SCENE_CUTS.decision}
        durationInFrames={SCENE_DURATIONS.decision}
      >
        <Scene3Decision />
      </Sequence>
      <Sequence
        name="04 · Prohibición y entrega secreta"
        from={SCENE_CUTS.debut}
        durationInFrames={SCENE_DURATIONS.debut}
      >
        <Scene4Debut />
      </Sequence>
      <Sequence
        name="05 · Emboscada bajo la lluvia"
        from={SCENE_CUTS.convoy}
        durationInFrames={SCENE_DURATIONS.convoy}
      >
        <Scene5Convoy />
      </Sequence>
      <Sequence
        name="06 · Epílogo (Nuevo universo)"
        from={SCENE_CUTS.epilogue}
        durationInFrames={SCENE_DURATIONS.epilogue}
      >
        <Scene6Epilogue />
      </Sequence>

      <KineticCaptions cues={CAPTION_CUES} />
    </AbsoluteFill>
  );
};
