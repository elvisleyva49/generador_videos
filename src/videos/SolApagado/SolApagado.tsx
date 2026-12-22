import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {KineticCaptions} from '../../shared/KineticCaptions';
import {SeriesHud} from '../../shared/SeriesHud';
import {CAPTION_CUES} from './captions';
import {
  SCENE_CUTS,
  SCENE_DURATIONS,
  SUN_RESTORE_FRAME,
} from './timeline';
import {Scene1Hook} from './scenes/Scene1Hook';
import {Scene2EightMinutes} from './scenes/Scene2EightMinutes';
import {Scene3FirstWeek} from './scenes/Scene3FirstWeek';
import {Scene4FirstYear} from './scenes/Scene4FirstYear';
import {Scene5DeepLife} from './scenes/Scene5DeepLife';
import {Scene6Balance} from './scenes/Scene6Balance';

export const SolApagado: React.FC = () => {
  const frame = useCurrentFrame();
  const sunRestored = frame >= SUN_RESTORE_FRAME;
  const beforeDark = frame < SCENE_CUTS.eightMinutes + 195;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#05050c',
        fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      <Audio src={staticFile('audio/SolApagado.wav')} />

      <Sequence
        name="01 · Gancho (00:00)"
        from={SCENE_CUTS.hook}
        durationInFrames={SCENE_DURATIONS.hook}
      >
        <Scene1Hook />
      </Sequence>
      <Sequence
        name="02 · Minuto 8 (Apagón)"
        from={SCENE_CUTS.eightMinutes}
        durationInFrames={SCENE_DURATIONS.eightMinutes}
      >
        <Scene2EightMinutes />
      </Sequence>
      <Sequence
        name="03 · Semana 1 (Sin fotosíntesis)"
        from={SCENE_CUTS.firstWeek}
        durationInFrames={SCENE_DURATIONS.firstWeek}
      >
        <Scene3FirstWeek />
      </Sequence>
      <Sequence
        name="04 · Año 1 (-70 °C)"
        from={SCENE_CUTS.firstYear}
        durationInFrames={SCENE_DURATIONS.firstYear}
      >
        <Scene4FirstYear />
      </Sequence>
      <Sequence
        name="05 · Bajo el hielo"
        from={SCENE_CUTS.deepLife}
        durationInFrames={SCENE_DURATIONS.deepLife}
      >
        <Scene5DeepLife />
      </Sequence>
      <Sequence
        name="06 · El Sol sostiene la vida"
        from={SCENE_CUTS.balance}
        durationInFrames={SCENE_DURATIONS.balance}
      >
        <Scene6Balance />
      </Sequence>

      <KineticCaptions cues={CAPTION_CUES} />
      <SeriesHud
        label={
          sunRestored
            ? 'SOL ACTIVO · VIDA SOSTENIDA'
            : beforeDark
              ? 'LUZ EN CAMINO · 08:00'
              : 'SIN SOL · CONGELACIÓN GLOBAL'
        }
        dotColor={
          sunRestored ? '#4ADE80' : beforeDark ? '#FACC15' : '#38BDF8'
        }
      />
    </AbsoluteFill>
  );
};
