import {interpolate, useCurrentFrame} from 'remotion';
import {seeded, TAU} from '../lib/anim';

export type BackgroundVariant =
  | 'room'
  | 'brain'
  | 'screen'
  | 'split'
  | 'body'
  | 'sleep';

type Theme = {
  top: string;
  mid: string;
  bottom: string;
  glowA: string;
  glowB: string;
  beam: string;
  particle: string;
  particleAlt: string;
  accent: string;
};

const THEMES: Record<BackgroundVariant, Theme> = {
  room: {
    top: '#090913',
    mid: '#1b0b20',
    bottom: '#05050c',
    glowA: 'rgba(239, 68, 68, 0.36)',
    glowB: 'rgba(124, 58, 237, 0.26)',
    beam: 'rgba(248, 113, 113, 0.3)',
    particle: 'rgba(254, 202, 202, 0.8)',
    particleAlt: 'rgba(248, 113, 113, 0.75)',
    accent: '#ef4444',
  },
  brain: {
    top: '#040817',
    mid: '#0a1a3d',
    bottom: '#050712',
    glowA: 'rgba(34, 211, 238, 0.34)',
    glowB: 'rgba(99, 102, 241, 0.3)',
    beam: 'rgba(56, 189, 248, 0.28)',
    particle: 'rgba(165, 243, 252, 0.85)',
    particleAlt: 'rgba(129, 140, 248, 0.8)',
    accent: '#22d3ee',
  },
  screen: {
    top: '#070814',
    mid: '#10102a',
    bottom: '#06060f',
    glowA: 'rgba(96, 165, 250, 0.32)',
    glowB: 'rgba(167, 139, 250, 0.24)',
    beam: 'rgba(125, 211, 252, 0.26)',
    particle: 'rgba(191, 219, 254, 0.8)',
    particleAlt: 'rgba(165, 180, 252, 0.76)',
    accent: '#60a5fa',
  },
  split: {
    top: '#08070f',
    mid: '#170a1c',
    bottom: '#06060c',
    glowA: 'rgba(232, 121, 249, 0.28)',
    glowB: 'rgba(34, 211, 238, 0.24)',
    beam: 'rgba(232, 121, 249, 0.24)',
    particle: 'rgba(245, 208, 254, 0.8)',
    particleAlt: 'rgba(103, 232, 249, 0.75)',
    accent: '#e879f9',
  },
  body: {
    top: '#0d0509',
    mid: '#200912',
    bottom: '#06070f',
    glowA: 'rgba(239, 68, 68, 0.36)',
    glowB: 'rgba(251, 146, 60, 0.22)',
    beam: 'rgba(248, 113, 113, 0.3)',
    particle: 'rgba(254, 202, 202, 0.85)',
    particleAlt: 'rgba(251, 146, 60, 0.8)',
    accent: '#ef4444',
  },
  sleep: {
    top: '#020b13',
    mid: '#061b26',
    bottom: '#030811',
    glowA: 'rgba(52, 211, 153, 0.3)',
    glowB: 'rgba(34, 211, 238, 0.24)',
    beam: 'rgba(110, 231, 183, 0.26)',
    particle: 'rgba(167, 243, 208, 0.82)',
    particleAlt: 'rgba(103, 232, 249, 0.78)',
    accent: '#34d399',
  },
};

type Props = {
  readonly variant: BackgroundVariant;
  /** Duration of the scene in frames. Used for the slow virtual camera zoom. */
  readonly sceneDuration: number;
  /** Unique prefix so SVG filter ids never clash between scenes. */
  readonly idPrefix: string;
  /** Strength of the animated film grain. */
  readonly grain?: number;
  /** Extra darkening at the edges. */
  readonly vignette?: number;
};

const PARTICLES = Array.from({length: 34}, (_, index) => ({
  x: seeded(index * 3.71 + 1) * 1080,
  y: seeded(index * 7.13 + 2) * 1920,
  size: 2 + seeded(index * 5.37 + 3) * 5.5,
  speed: 0.25 + seeded(index * 9.19 + 4) * 0.75,
  sway: 18 + seeded(index * 2.41 + 5) * 46,
  phase: seeded(index * 4.63 + 6) * TAU,
  alt: index % 3 === 0,
  blur: index % 4 === 0,
}));

export const BackgroundScene: React.FC<Props> = ({
  variant,
  sceneDuration,
  idPrefix,
  grain = 0.16,
  vignette = 0.62,
}) => {
  const frame = useCurrentFrame();
  const theme = THEMES[variant];

  // Very slow virtual camera push-in across the whole scene.
  const zoom = interpolate(frame, [0, sceneDuration], [1.015, 1.075], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const driftX = interpolate(frame, [0, sceneDuration], [-10, 10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const driftY = interpolate(frame, [0, sceneDuration], [8, -8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const beamSwayA = Math.sin(frame / 95) * 6;
  const beamSwayB = Math.sin(frame / 120 + 1.8) * 7.5;
  const beamSwayC = Math.sin(frame / 80 + 3.4) * 5;
  const beamOpacityA = 0.55 + Math.sin(frame / 42) * 0.16;
  const beamOpacityB = 0.42 + Math.sin(frame / 55 + 2) * 0.15;
  const glowPulse = 0.82 + Math.sin(frame / 36) * 0.12;
  const grainSeed = Math.floor(frame / 2) % 19;
  const scanY = ((frame * 4.2) % 2100) - 90;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: theme.bottom,
      }}
    >
      {/* Virtual camera: slow zoom + drift */}
      <div
        style={{
          position: 'absolute',
          inset: -90,
          scale: zoom,
          translate: `${driftX}px ${driftY}px`,
          background: `
            radial-gradient(980px 880px at 50% 26%, ${theme.glowA} 0%, rgba(0,0,0,0) 64%),
            radial-gradient(900px 1020px at 12% 80%, ${theme.glowB} 0%, rgba(0,0,0,0) 68%),
            linear-gradient(176deg, ${theme.top} 0%, ${theme.mid} 48%, ${theme.bottom} 100%)
          `,
        }}
      >
        {/* Faint technical grid for depth */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1080 1920"
          preserveAspectRatio="none"
          style={{position: 'absolute', inset: 0, opacity: 0.09}}
        >
          <defs>
            <pattern
              id={`${idPrefix}-grid`}
              width="90"
              height="90"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 90 0 L 0 0 0 90"
                fill="none"
                stroke={theme.accent}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="1080" height="1920" fill={`url(#${idPrefix}-grid)`} />
        </svg>

        {/* Soft volumetric light beams */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1080 1920"
          preserveAspectRatio="none"
          style={{position: 'absolute', inset: 0, mixBlendMode: 'screen'}}
        >
          <defs>
            <linearGradient id={`${idPrefix}-beam-a`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={theme.beam} stopOpacity="0.95" />
              <stop offset="55%" stopColor={theme.beam} stopOpacity="0.22" />
              <stop offset="100%" stopColor={theme.beam} stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-beam-b`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.42" />
              <stop offset="42%" stopColor={theme.beam} stopOpacity="0.2" />
              <stop offset="100%" stopColor={theme.beam} stopOpacity="0" />
            </linearGradient>
            <filter id={`${idPrefix}-beam-blur`} x="-30%" y="-20%" width="160%" height="140%">
              <feGaussianBlur stdDeviation="22" />
            </filter>
            <filter id={`${idPrefix}-beam-blur-soft`} x="-30%" y="-20%" width="160%" height="140%">
              <feGaussianBlur stdDeviation="38" />
            </filter>
          </defs>
          <g
            filter={`url(#${idPrefix}-beam-blur)`}
            opacity={beamOpacityA}
            transform={`rotate(${-18 + beamSwayA} 80 -40)`}
          >
            <polygon points="80,-40 180,-40 650,1960 260,1960" fill={`url(#${idPrefix}-beam-a)`} />
          </g>
          <g
            filter={`url(#${idPrefix}-beam-blur-soft)`}
            opacity={beamOpacityB}
            transform={`rotate(${16 + beamSwayB} 990 -40)`}
          >
            <polygon points="960,-60 1040,-60 820,1960 430,1960" fill={`url(#${idPrefix}-beam-a)`} />
          </g>
          <g
            filter={`url(#${idPrefix}-beam-blur)`}
            opacity={0.3 + Math.sin(frame / 33) * 0.08}
            transform={`rotate(${beamSwayC} 540 -120)`}
          >
            <polygon points="500,-120 580,-120 700,1500 390,1500" fill={`url(#${idPrefix}-beam-b)`} />
          </g>
        </svg>

        {/* Breathing halo behind the main subject */}
        <div
          style={{
            position: 'absolute',
            left: 90,
            top: 520,
            width: 900,
            height: 900,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${theme.glowA} 0%, rgba(0,0,0,0) 68%)`,
            opacity: glowPulse,
            scale: 1 + Math.sin(frame / 48) * 0.045,
          }}
        />

        {/* X-ray scan sweep for the clinical chapters */}
        {(variant === 'brain' || variant === 'body' || variant === 'screen') && (
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1080 1920"
            preserveAspectRatio="none"
            style={{position: 'absolute', inset: 0, opacity: 0.5}}
          >
            <defs>
              <linearGradient id={`${idPrefix}-scan`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={theme.accent} stopOpacity="0" />
                <stop offset="50%" stopColor={theme.accent} stopOpacity="0.8" />
                <stop offset="100%" stopColor={theme.accent} stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect x="0" y={scanY} width="1080" height="2" fill={`url(#${idPrefix}-scan)`} />
            <rect
              x="0"
              y={scanY - 46}
              width="1080"
              height="46"
              fill={theme.accent}
              opacity="0.035"
            />
          </svg>
        )}

        {/* Floating dust / energy particles */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1080 1920"
          style={{position: 'absolute', inset: 0}}
        >
          <defs>
            <filter id={`${idPrefix}-particle-glow`} x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>
          {PARTICLES.map((particle, index) => {
            const travel = (particle.y - frame * particle.speed + 2200) % 2140;
            const x = particle.x + Math.sin(frame * 0.018 + particle.phase) * particle.sway;
            const y = travel - 110;
            const twinkle = 0.28 + 0.52 * (0.5 + 0.5 * Math.sin(frame * 0.045 + particle.phase));
            const stretch = 1 + Math.sin(frame * 0.03 + index) * 0.22;
            return (
              <g key={index} opacity={twinkle} transform={`translate(${x} ${y})`}>
                <circle
                  r={particle.size * 2.6 * stretch}
                  fill={particle.alt ? theme.particleAlt : theme.particle}
                  opacity="0.35"
                  filter={`url(#${idPrefix}-particle-glow)`}
                />
                <circle
                  r={particle.size}
                  fill={particle.alt ? theme.particleAlt : theme.particle}
                  opacity={particle.blur ? 0.55 : 0.9}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Animated film grain: runs over the camera layer so it stays locked to the lens */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: grain,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
        }}
      >
        <filter id={`${idPrefix}-grain`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.86"
            numOctaves="2"
            seed={grainSeed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${idPrefix}-grain)`} />
      </svg>

      {/* Vignette keeps the focus in the centre of the vertical frame */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 42%, rgba(0,0,0,${vignette}) 100%)`,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
