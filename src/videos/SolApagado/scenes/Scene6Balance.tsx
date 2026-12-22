import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01} from '../../../shared/anim';
import {UrbanWalker} from '../components/UrbanWalker';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.balance;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const Scene6Balance: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..431):
  // 0-126: "Cada mañana que sientes su calor,"
  // 126-431: "esa estrella sostiene la luz, el aire y cada latido vivo sobre la Tierra."
  const sunrise = clamp01(frame / 95);
  const pillarsBeat = clamp01((frame - 120) / 45);
  const sunY = interpolate(sunrise, [0, 1], [820, 690], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame / 14);

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#05111a'}}>
      <BackgroundScene variant="sleep" sceneDuration={SCENE_DURATION} idPrefix="so6-bg" grain={0.14} />

      {/* Warm golden sun glow blooming */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 38%, rgba(251, 191, 36, 0.34) 0%, rgba(245, 158, 11, 0.1) 42%, rgba(0, 0, 0, 0) 70%)',
          opacity: sunrise,
          pointerEvents: 'none',
          zIndex: 4,
        }}
      />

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
          letterSpacing: 2.2,
          color: '#FEF3C7',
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
          SOL ACTIVO · ENERGÍA VITAL
        </span>
        <span style={{color: '#FDE047'}}>+15 °C</span>
      </div>

      {/* Golden Sun + three life-sustaining orbital badges */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 7}}
      >
        <defs>
          <radialGradient id="so6-sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF9C3" />
            <stop offset="55%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="540" cy={sunY} r={190 + pulse * 14} fill="url(#so6-sun)" opacity={0.6 + sunrise * 0.35} />
        <circle cx="540" cy={sunY} r="74" fill="#FDE047" />

        {/* Green hills restored */}
        <path d="M 0 1370 Q 300 1285 600 1345 T 1080 1320 L 1080 1920 L 0 1920 Z" fill="#0F4C3A" />
      </svg>

      {/* Beat 2 pills: LUZ, AIRE, VIDA */}
      {pillarsBeat > 0.05 && (
        <div
          style={{
            position: 'absolute',
            left: 80,
            right: 80,
            top: 840,
            display: 'flex',
            justifyContent: 'space-between',
            opacity: pillarsBeat,
            scale: 0.92 + pillarsBeat * 0.08,
            zIndex: 20,
          }}
        >
          {[
            {label: 'LUZ SOLAR', color: '#FDE047'},
            {label: 'OXÍGENO', color: '#38BDF8'},
            {label: 'VIDA ACTIVA', color: '#4ADE80'},
          ].map((item, index) => (
            <div
              key={index}
              style={{
                padding: '14px 22px',
                borderRadius: 18,
                background: 'rgba(18, 20, 26, 0.86)',
                border: `1.5px solid ${item.color}66`,
                fontFamily: MONO_FONT,
                fontSize: 22,
                fontWeight: 800,
                color: item.color,
                boxShadow: `0 12px 30px rgba(0,0,0,0.4), 0 0 24px ${item.color}22`,
              }}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}

      {/* Urban protagonist enjoying the warm sunlight */}
      <div
        style={{
          position: 'absolute',
          left: 315,
          top: 930,
          width: 450,
          height: 590,
          zIndex: 10,
        }}
      >
        <UrbanWalker mood="warm" idPrefix="so6-walker" />
      </div>

      <StatBadge
        text="150M km · sostén de vida"
        tone="green"
        top={1522}
        startAt={90}
        delay={0}
        fontSize={46}
      />
    </div>
  );
};
