import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {KineticCaptions} from '../../shared/KineticCaptions';
import {SeriesHud} from '../../shared/SeriesHud';
import {CAPTION_CUES} from './captions';
import {
  RECOVERY_SWITCH_FRAME,
  SCENE_CUTS,
  SCENE_DURATIONS,
} from './timeline';
import {Scene1Hook} from './scenes/Scene1Hook';
import {Scene2First24} from './scenes/Scene2First24';
import {Scene3Microsleep} from './scenes/Scene3Microsleep';
import {Scene4Hallucinations} from './scenes/Scene4Hallucinations';
import {Scene5Physical} from './scenes/Scene5Physical';
import {Scene6Recovery} from './scenes/Scene6Recovery';

export const VideoViralBase: React.FC = () => {
  const frame = useCurrentFrame();
  const inRecovery = frame >= RECOVERY_SWITCH_FRAME;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#05050c',
        fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      <Audio src={staticFile('audio/VideoViralBase.wav')} />

      <Sequence
        name="01 · Gancho"
        from={SCENE_CUTS.hook}
        durationInFrames={SCENE_DURATIONS.hook}
      >
        <Scene1Hook />
      </Sequence>
      <Sequence
        name="02 · Primeras 24 horas"
        from={SCENE_CUTS.first24}
        durationInFrames={SCENE_DURATIONS.first24}
      >
        <Scene2First24 />
      </Sequence>
      <Sequence
        name="03 · 48 horas y micro-sueños"
        from={SCENE_CUTS.microsleep}
        durationInFrames={SCENE_DURATIONS.microsleep}
      >
        <Scene3Microsleep />
      </Sequence>
      <Sequence
        name="04 · 72 horas y alucinaciones"
        from={SCENE_CUTS.hallucinations}
        durationInFrames={SCENE_DURATIONS.hallucinations}
      >
        <Scene4Hallucinations />
      </Sequence>
      <Sequence
        name="05 · Riesgo físico"
        from={SCENE_CUTS.physical}
        durationInFrames={SCENE_DURATIONS.physical}
      >
        <Scene5Physical />
      </Sequence>
      <Sequence
        name="06 · Recuperación"
        from={SCENE_CUTS.recovery}
        durationInFrames={SCENE_DURATIONS.recovery}
      >
        <Scene6Recovery />
      </Sequence>

      <KineticCaptions cues={CAPTION_CUES} />
      <SeriesHud
        label={inRecovery ? 'RECUPERACIÓN · SUEÑO PROFUNDO' : '72 H · SIN DORMIR'}
        dotColor={inRecovery ? '#4ADE80' : '#F87171'}
      />
    </AbsoluteFill>
  );
};
