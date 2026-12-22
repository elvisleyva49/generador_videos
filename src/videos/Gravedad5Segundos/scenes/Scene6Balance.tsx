import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {Character} from '../../../shared/Character';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01} from '../../../shared/anim';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.balance;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const Scene6Balance: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..466):
  // 0-216: "Por suerte, esa fuerza invisible nunca descansa."
  // 216-466: "Cada segundo que pisas firme, la gravedad sostiene tu mundo entero en su lugar."
  const calmSettle = clamp01(frame / 110);
  const groundedBeat = clamp01((frame - 120) / 50);
  const charLandingY = interpolate(calmSettle, [0, 1], [670, 728], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame / 16);

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#020b12'}}>
      <BackgroundScene variant="sleep" sceneDuration={SCENE_DURATION} idPrefix="g6-bg" grain={0.14} />

      {/* Header */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 540,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: MONO_FONT,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 2.4,
          color: '#D1FAE5',
          zIndex: 25,
        }}
      >
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 13,
              height: 13,
              borderRadius: '50%',
              background: '#4ADE80',
              boxShadow: '0 0 16px #4ADE80',
              opacity: 0.45 + pulse * 0.55,
            }}
          />
          FUERZA GRAVITATORIA ACTIVA
        </span>
        <span style={{color: '#86EFAC'}}>9.8 m/s²</span>
      </div>

      {/* Gravitational field rings holding the room & Earth steady */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 6}}
      >
        <defs>
          <radialGradient id="g6-field-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="540" cy="1160" r="440" fill="url(#g6-field-glow)" opacity={0.4 + calmSettle * 0.4} />

        {/* Orbital gravitational field rings */}
        {[240, 340, 440].map((radius, index) => (
          <ellipse
            key={index}
            cx="540"
            cy="1260"
            rx={radius + Math.sin(frame / 28 + index) * 8}
            ry={radius * 0.34}
            fill="none"
            stroke="#4ADE80"
            strokeWidth="2.5"
            strokeDasharray="16 14"
            strokeDashoffset={frame * (index % 2 === 0 ? 0.8 : -0.8)}
            opacity={0.22 + groundedBeat * 0.35}
          />
        ))}

        {/* Solid ground restored */}
        <rect x="0" y="1595" width="1080" height="325" fill="#041219" />
        <line
          x1="0"
          y1="1595"
          x2="1080"
          y2="1595"
          stroke="#4ADE80"
          strokeOpacity={0.35 + groundedBeat * 0.4}
          strokeWidth="4"
        />

        {/* Gentle downward anchor arrows */}
        {[250, 540, 830].map((x, index) => {
          const y = 740 + ((frame * 1.8 + index * 110) % 280);
          return (
            <g key={index} opacity={0.28 + groundedBeat * 0.32}>
              <line x1={x} y1={y} x2={x} y2={y + 42} stroke="#86EFAC" strokeWidth="3" strokeLinecap="round" />
              <path
                d={`M ${x - 8} ${y + 32} L ${x} ${y + 44} L ${x + 8} ${y + 32}`}
                fill="none"
                stroke="#86EFAC"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>

      {/* Character standing firm and calm */}
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: charLandingY,
          width: 760,
          height: 999,
          zIndex: 10,
        }}
      >
        <Character
          idPrefix="g6-char"
          expression={groundedBeat > 0.3 ? 'recovered' : 'neutral'}
          darkCircles={0}
          xrayMode="none"
          gaze="center"
        />
      </div>

      <StatBadge
        text="9.8 m/s² · equilibrio"
        tone="green"
        top={1522}
        startAt={120}
        delay={0}
        fontSize={46}
      />
    </div>
  );
};
