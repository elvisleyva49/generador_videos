import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {KineticCaptions} from '../../shared/KineticCaptions';
import {CAPTION_CUES} from './captions';
import {SCENE_CUTS, SCENE_DURATIONS} from './timeline';
import {Scene1Abduction} from './scenes/Scene1Abduction';
import {Scene2Galaxy} from './scenes/Scene2Galaxy';
import {Scene3Heist} from './scenes/Scene3Heist';
import {Scene4Betrayal} from './scenes/Scene4Betrayal';
import {Scene5Homecoming} from './scenes/Scene5Homecoming';
import {Scene6Epilogue} from './scenes/Scene6Epilogue';

export const TChallaStarLord: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050812',
        fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      <Audio src={staticFile('audio/TChallaStarLord.wav')} />

      <Sequence
        name="01 · Error en 1988"
        from={SCENE_CUTS.hook}
        durationInFrames={SCENE_DURATIONS.hook}
      >
        <Scene1Abduction />
      </Sequence>
      <Sequence
        name="02 · Leyenda galáctica"
        from={SCENE_CUTS.galaxy}
        durationInFrames={SCENE_DURATIONS.galaxy}
      >
        <Scene2Galaxy />
      </Sequence>
      <Sequence
        name="03 · Las Ascuas del Génesis"
        from={SCENE_CUTS.heist}
        durationInFrames={SCENE_DURATIONS.heist}
      >
        <Scene3Heist />
      </Sequence>
      <Sequence
        name="04 · La nave wakandiana"
        from={SCENE_CUTS.betrayal}
        durationInFrames={SCENE_DURATIONS.betrayal}
      >
        <Scene4Betrayal />
      </Sequence>
      <Sequence
        name="05 · Perdón y regreso a casa"
        from={SCENE_CUTS.homecoming}
        durationInFrames={SCENE_DURATIONS.homecoming}
      >
        <Scene5Homecoming />
      </Sequence>
      <Sequence
        name="06 · Epílogo (Observador)"
        from={SCENE_CUTS.epilogue}
        durationInFrames={SCENE_DURATIONS.epilogue}
      >
        <Scene6Epilogue />
      </Sequence>

      <KineticCaptions cues={CAPTION_CUES} />
    </AbsoluteFill>
  );
};
