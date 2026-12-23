import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {KineticCaptions} from '../../shared/KineticCaptions';
import {SeriesHud} from '../../shared/SeriesHud';
import {CAPTION_CUES} from './captions';
import {
  RELIEF_SWITCH_FRAME,
  SCENE_CUTS,
  SCENE_DURATIONS,
} from './timeline';
import {Scene1Hook} from './scenes/Scene1Hook';
import {Scene2Pressure} from './scenes/Scene2Pressure';
import {Scene3Ears} from './scenes/Scene3Ears';
import {Scene4ThroatEyes} from './scenes/Scene4ThroatEyes';
import {Scene5HowTo} from './scenes/Scene5HowTo';
import {Scene6Close} from './scenes/Scene6Close';

export const AguantarEstornudo: React.FC = () => {
  const frame = useCurrentFrame();
  const isSafe = frame >= RELIEF_SWITCH_FRAME;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050812',
        fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      <Audio src={staticFile('audio/AguantarEstornudo.wav')} />

      <Sequence
        name="01 · Gancho (Aire comprimido)"
        from={SCENE_CUTS.hook}
        durationInFrames={SCENE_DURATIONS.hook}
      >
        <Scene1Hook />
      </Sequence>
      <Sequence
        name="02 · Presión ×5 interna"
        from={SCENE_CUTS.pressure}
        durationInFrames={SCENE_DURATIONS.pressure}
      >
        <Scene2Pressure />
      </Sequence>
      <Sequence
        name="03 · Oídos y tímpano"
        from={SCENE_CUTS.ears}
        durationInFrames={SCENE_DURATIONS.ears}
      >
        <Scene3Ears />
      </Sequence>
      <Sequence
        name="04 · Garganta y ojos"
        from={SCENE_CUTS.throatEyes}
        durationInFrames={SCENE_DURATIONS.throatEyes}
      >
        <Scene4ThroatEyes />
      </Sequence>
      <Sequence
        name="05 · Cómo soltarlo bien"
        from={SCENE_CUTS.howTo}
        durationInFrames={SCENE_DURATIONS.howTo}
      >
        <Scene5HowTo />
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
          isSafe ? 'CUIDADO RESPIRATORIO · SEGURO' : 'CUERPO HUMANO · PRESIÓN'
        }
        dotColor={isSafe ? '#4ADE80' : '#F87171'}
      />
    </AbsoluteFill>
  );
};
