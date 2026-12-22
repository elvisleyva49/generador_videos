import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {KineticCaptions} from '../../shared/KineticCaptions';
import {SeriesHud} from '../../shared/SeriesHud';
import {CAPTION_CUES} from './captions';
import {
  BALANCE_SWITCH_FRAME,
  SCENE_CUTS,
  SCENE_DURATIONS,
} from './timeline';
import {Scene1Hook} from './scenes/Scene1Hook';
import {Scene2LiftOff} from './scenes/Scene2LiftOff';
import {Scene3Atmosphere} from './scenes/Scene3Atmosphere';
import {Scene4BodyZeroG} from './scenes/Scene4BodyZeroG';
import {Scene5Impact} from './scenes/Scene5Impact';
import {Scene6Balance} from './scenes/Scene6Balance';

export const Gravedad5Segundos: React.FC = () => {
  const frame = useCurrentFrame();
  const isStable = frame < 414 || frame >= BALANCE_SWITCH_FRAME;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#05050c',
        fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      <Audio src={staticFile('audio/Gravedad5Segundos.wav')} />

      <Sequence
        name="01 · Gancho (00:00)"
        from={SCENE_CUTS.hook}
        durationInFrames={SCENE_DURATIONS.hook}
      >
        <Scene1Hook />
      </Sequence>
      <Sequence
        name="02 · Segundo 1 (Despegue)"
        from={SCENE_CUTS.liftoff}
        durationInFrames={SCENE_DURATIONS.liftoff}
      >
        <Scene2LiftOff />
      </Sequence>
      <Sequence
        name="03 · Segundos 2–3 (Atmósfera)"
        from={SCENE_CUTS.atmosphere}
        durationInFrames={SCENE_DURATIONS.atmosphere}
      >
        <Scene3Atmosphere />
      </Sequence>
      <Sequence
        name="04 · Segundo 4 (Cuerpo en 0G)"
        from={SCENE_CUTS.body}
        durationInFrames={SCENE_DURATIONS.body}
      >
        <Scene4BodyZeroG />
      </Sequence>
      <Sequence
        name="05 · Segundo 5 (Impacto)"
        from={SCENE_CUTS.impact}
        durationInFrames={SCENE_DURATIONS.impact}
      >
        <Scene5Impact />
      </Sequence>
      <Sequence
        name="06 · Cierre (Equilibrio)"
        from={SCENE_CUTS.balance}
        durationInFrames={SCENE_DURATIONS.balance}
      >
        <Scene6Balance />
      </Sequence>

      <KineticCaptions cues={CAPTION_CUES} />
      <SeriesHud
        label={
          frame >= BALANCE_SWITCH_FRAME
            ? '9.8 m/s² · GRAVEDAD ESTABLE'
            : isStable
              ? '9.8 m/s² · TIERRA NORMAL'
              : '0.0 m/s² · SIN GRAVEDAD'
        }
        dotColor={
          frame >= BALANCE_SWITCH_FRAME
            ? '#4ADE80'
            : isStable
              ? '#38BDF8'
              : '#F87171'
        }
      />
    </AbsoluteFill>
  );
};
