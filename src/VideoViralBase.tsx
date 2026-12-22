import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {KineticCaptions} from './components/KineticCaptions';
import {
  RECOVERY_SWITCH_FRAME,
  SCENE_CUTS,
  SCENE_DURATIONS,
} from './lib/timeline';
import {Scene1Hook} from './scenes/Scene1Hook';
import {Scene2First24} from './scenes/Scene2First24';
import {Scene3Microsleep} from './scenes/Scene3Microsleep';
import {Scene4Hallucinations} from './scenes/Scene4Hallucinations';
import {Scene5Physical} from './scenes/Scene5Physical';
import {Scene6Recovery} from './scenes/Scene6Recovery';

const formatTime = (totalSeconds: number): string => {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
};

const SeriesHud: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const elapsedSeconds = Math.floor(frame / fps);
  const totalSeconds = Math.floor(durationInFrames / fps);
  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dotPulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(frame / 9));
  // Once the lamp switches off in scene 6, the HUD flips from "awake" to "recovery".
  const inRecovery = frame >= RECOVERY_SWITCH_FRAME;
  const dotColor = inRecovery ? '#4ADE80' : '#F87171';

  return (
    <div
      style={{
        position: 'absolute',
        left: 80,
        right: 80,
        bottom: 48,
        zIndex: 70,
        pointerEvents: 'none',
        fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 23,
        fontWeight: 700,
        letterSpacing: 2.4,
        textShadow: '0 2px 14px rgba(0, 0, 0, 0.85)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 14,
        }}
      >
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 11}}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: dotColor,
              boxShadow: `0 0 12px ${dotColor}`,
              opacity: dotPulse,
            }}
          />
          {inRecovery ? 'RECUPERACIÓN · SUEÑO PROFUNDO' : '72 H · SIN DORMIR'}
        </span>
        <span style={{fontVariantNumeric: 'tabular-nums'}}>
          {formatTime(elapsedSeconds)} / {formatTime(totalSeconds)}
        </span>
      </div>
      <div
        style={{
          height: 4,
          borderRadius: 2,
          background: 'rgba(255, 255, 255, 0.16)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            borderRadius: 2,
            background: 'linear-gradient(90deg, #22D3EE 0%, #3B82F6 35%, #FACC15 62%, #FB923C 78%, #F87171 90%, #4ADE80 100%)',
            boxShadow: '0 0 12px rgba(255, 255, 255, 0.25)',
          }}
        />
      </div>
    </div>
  );
};

export const VideoViralBase: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#05050c',
        fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      {/* Narración completa (voz Fenrir, español latino, sin música ni SFX) */}
      <Audio src={staticFile('voz.wav')} />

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

      {/* Fixed upper-third kinetic captions run across all six scenes */}
      <KineticCaptions />
      <SeriesHud />
    </AbsoluteFill>
  );
};
