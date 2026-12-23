import {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {seeded, TAU} from '../../../shared/anim';

type Props = {
  readonly glowColor: string;
  readonly beamColor: string;
  readonly particleColor: string;
  readonly vignette?: number;
  readonly particleCount?: number;
};

const MOTES = Array.from({length: 22}, (_, index) => ({
  x: seeded(index * 4.71 + 9) * 1080,
  y: seeded(index * 8.37 + 5) * 1920,
  size: 2.2 + seeded(index * 5.93 + 3) * 4.8,
  speed: 0.3 + seeded(index * 7.21 + 11) * 0.75,
  sway: 14 + seeded(index * 3.43 + 7) * 36,
  phase: seeded(index * 6.59 + 2) * TAU,
}));

/**
 * Instance-scoped cinematic lighting overlay (beams, ambient halo, drifting sparks/motes,
 * and dark vignette) using React useId() to avoid SVG filter/gradient collisions.
 */
export const SceneAtmosphere: React.FC<Props> = ({
  glowColor,
  beamColor,
  particleColor,
  vignette = 0.58,
  particleCount = 18,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const beamSwayA = Math.sin(frame / 90) * 5;
  const beamSwayB = Math.sin(frame / 115 + 1.8) * 6;
  const beamOpacityA = 0.44 + Math.sin(frame / 42) * 0.1;
  const beamOpacityB = 0.34 + Math.sin(frame / 54 + 1.4) * 0.08;
  const glowPulse = 0.72 + Math.sin(frame / 36) * 0.14;

  return (
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 470,
          width: 860,
          height: 860,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${glowColor} 0%, rgba(0,0,0,0) 68%)`,
          opacity: glowPulse,
          transform: `scale(${1 + Math.sin(frame / 48) * 0.04})`,
        }}
      />

      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}
      >
        <defs>
          <linearGradient id={`wi-beam-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={beamColor} stopOpacity="0.46" />
            <stop offset="55%" stopColor={beamColor} stopOpacity="0.14" />
            <stop offset="100%" stopColor={beamColor} stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`wi-mote-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={particleColor} stopOpacity="0.95" />
            <stop offset="45%" stopColor={particleColor} stopOpacity="0.34" />
            <stop offset="100%" stopColor={particleColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        <g opacity={beamOpacityA} transform={`rotate(${-16 + beamSwayA} 140 -40)`}>
          <polygon points="100,-40 240,-40 710,1920 260,1920" fill={`url(#wi-beam-${uid})`} />
        </g>
        <g opacity={beamOpacityB} transform={`rotate(${15 + beamSwayB} 920 -40)`}>
          <polygon points="840,-60 980,-60 760,1920 390,1920" fill={`url(#wi-beam-${uid})`} />
        </g>

        {MOTES.slice(0, particleCount).map((m, idx) => {
          const travel = (m.y - frame * m.speed + 2140) % 2100;
          const x = m.x + Math.sin(frame * 0.02 + m.phase) * m.sway;
          const y = travel - 90;
          const twinkle = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.045 + m.phase));
          return (
            <g key={idx} opacity={twinkle} transform={`translate(${x} ${y})`}>
              <circle r={m.size * 3.1} fill={`url(#wi-mote-${uid})`} />
              <circle r={m.size * 0.85} fill={particleColor} opacity="0.88" />
            </g>
          );
        })}
      </svg>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 44%, rgba(0,0,0,${vignette}) 100%)`,
        }}
      />
    </div>
  );
};
