import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {KineticCaptions} from '../../shared/KineticCaptions';
import {SeriesHud} from '../../shared/SeriesHud';
import {CAPTION_CUES} from './captions';
import {
  CREATOR_SWITCH_FRAME,
  SCENE_CUTS,
  SCENE_DURATIONS,
} from './timeline';
import {Scene1Hook} from './scenes/Scene1Hook';
import {Scene2MathTrick} from './scenes/Scene2MathTrick';
import {Scene3MidnightBug} from './scenes/Scene3MidnightBug';
import {Scene4WorldInside} from './scenes/Scene4WorldInside';
import {Scene5CareerField} from './scenes/Scene5CareerField';
import {Scene6Close} from './scenes/Scene6Close';

export const EstudiarSistemas: React.FC = () => {
  const frame = useCurrentFrame();
  const isCreator = frame >= CREATOR_SWITCH_FRAME;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050812',
        fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      <Audio src={staticFile('audio/EstudiarSistemas.wav')} />

      <Sequence
        name="01 · Gancho (Campus)"
        from={SCENE_CUTS.hook}
        durationInFrames={SCENE_DURATIONS.hook}
      >
        <Scene1Hook />
      </Sequence>
      <Sequence
        name="02 · Matemáticas y piezas"
        from={SCENE_CUTS.mathTrick}
        durationInFrames={SCENE_DURATIONS.mathTrick}
      >
        <Scene2MathTrick />
      </Sequence>
      <Sequence
        name="03 · Madrugada del error"
        from={SCENE_CUTS.midnightBug}
        durationInFrames={SCENE_DURATIONS.midnightBug}
      >
        <Scene3MidnightBug />
      </Sequence>
      <Sequence
        name="04 · El mundo por dentro"
        from={SCENE_CUTS.worldInside}
        durationInFrames={SCENE_DURATIONS.worldInside}
      >
        <Scene4WorldInside />
      </Sequence>
      <Sequence
        name="05 · Campo profesional"
        from={SCENE_CUTS.careerField}
        durationInFrames={SCENE_DURATIONS.careerField}
      >
        <Scene5CareerField />
      </Sequence>
      <Sequence
        name="06 · Cierre (Así que ya sabes)"
        from={SCENE_CUTS.close}
        durationInFrames={SCENE_DURATIONS.close}
      >
        <Scene6Close />
      </Sequence>

      <KineticCaptions cues={CAPTION_CUES} />
      <SeriesHud
        label={
          isCreator
            ? 'INGENIERÍA DE SISTEMAS · CREADOR'
            : 'INGENIERÍA DE SISTEMAS'
        }
        dotColor={isCreator ? '#4ADE80' : '#FACC15'}
      />
    </AbsoluteFill>
  );
};
