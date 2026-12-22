import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01} from '../../../shared/anim';
import {UrbanWalker} from '../components/UrbanWalker';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.hook;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (0..516):
  // 0-184: "¿Qué pasaría si el Sol se apagara de repente?" -> Sun goes dark at ~77
  // 184-516: "Por ocho minutos, nadie en la Tierra notaríamos absolutamente nada." -> sunny park unaware while last photon travels
  const sunOff = clamp01((frame - 74) / 28);
  const photonProgress = clamp01((frame - 86) / 410);
  const photonY = interpolate(photonProgress, [0, 1], [670, 910], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const timerSeconds = Math.max(390, Math.round(480 - photonProgress * 90));
  const mm = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const ss = String(timerSeconds % 60).padStart(2, '0');
  const pulse = 0.5 + 0.5 * Math.sin(frame / 10);

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#050814'}}>
      <BackgroundScene variant="screen" sceneDuration={SCENE_DURATION} idPrefix="so1-bg" grain={0.14} />

      {/* Upper cosmic inset: Sun going dark while last photon travels toward Earth */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 536,
          height: 332,
          borderRadius: 28,
          background: 'radial-gradient(circle at 50% 38%, #0F172A 0%, #030712 85%)',
          border: `2px solid ${sunOff > 0.5 ? 'rgba(250, 204, 21, 0.45)' : 'rgba(253, 224, 71, 0.7)'}`,
          boxShadow: '0 22px 54px rgba(0, 0, 0, 0.55)',
          overflow: 'hidden',
          zIndex: 12,
        }}
      >
        <svg width="920" height="332" viewBox="0 0 920 332" style={{display: 'block'}}>
          <defs>
            <radialGradient id="so1-sun-live" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="so1-sun-dead" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="70%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#020617" />
            </radialGradient>
          </defs>

          {/* Sun corona (fades out at frame ~74) */}
          <circle
            cx="460"
            cy="128"
            r={138 + pulse * 14}
            fill="url(#so1-sun-live)"
            opacity={1 - sunOff}
          />
          <circle
            cx="460"
            cy="128"
            r={68 - sunOff * 16}
            fill={sunOff > 0.6 ? 'url(#so1-sun-dead)' : '#FDE047'}
            stroke={sunOff > 0.6 ? '#475569' : '#FEF9C3'}
            strokeWidth="3"
          />

          {/* Photon beam line down to Earth */}
          <line
            x1="460"
            y1="196"
            x2="460"
            y2="320"
            stroke="#FDE047"
            strokeWidth="3"
            strokeDasharray="8 8"
            opacity="0.35"
          />
          {sunOff > 0.1 && (
            <g transform={`translate(460 ${196 + (photonY - 670) * 0.5})`}>
              <circle r="16" fill="#FDE047" opacity="0.32" />
              <circle r="7" fill="#FEF9C3" />
            </g>
          )}
        </svg>

        <div
          style={{
            position: 'absolute',
            top: 18,
            left: 26,
            right: 26,
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: MONO_FONT,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 2,
            color: sunOff > 0.5 ? '#FDE047' : '#FEF08A',
          }}
        >
          <span>{sunOff > 0.5 ? 'SOL APAGADO · ÚLTIMA LUZ EN VIAJE' : 'SOL ACTIVO'}</span>
          <span>{mm}:{ss}</span>
        </div>
      </div>

      {/* Lower Earth window: bright sunny park unaware of what just happened */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 894,
          height: 604,
          borderRadius: 28,
          overflow: 'hidden',
          border: '2px solid rgba(125, 211, 252, 0.5)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
          zIndex: 10,
        }}
      >
        <svg width="920" height="604" viewBox="0 0 920 604" style={{position: 'absolute', inset: 0}}>
          <defs>
            <linearGradient id="so1-day-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="65%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </linearGradient>
            <linearGradient id="so1-park-hill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <rect width="920" height="604" fill="url(#so1-day-sky)" />
          {/* Apparent sun still shining in Earth's sky */}
          <circle cx="770" cy="108" r={56 + pulse * 6} fill="#FEF08A" opacity="0.45" />
          <circle cx="770" cy="108" r="34" fill="#FDE047" />
          {/* Soft clouds */}
          <g transform={`translate(${120 + Math.sin(frame / 60) * 14} 110)`} opacity="0.88">
            <ellipse cx="44" cy="24" rx="46" ry="22" fill="#FFFFFF" />
            <ellipse cx="88" cy="20" rx="38" ry="26" fill="#FFFFFF" />
            <ellipse cx="128" cy="26" rx="34" ry="18" fill="#FFFFFF" />
          </g>
          {/* Park hills and trees */}
          <path d="M 0 430 Q 260 355 560 405 T 920 385 L 920 604 L 0 604 Z" fill="url(#so1-park-hill)" />
          {[115, 225, 760].map((tx, index) => (
            <g key={index} transform={`translate(${tx} ${index === 2 ? 320 : 345})`}>
              <rect x="-8" y="34" width="16" height="58" rx="4" fill="#78350F" />
              <circle cx="0" cy="14" r="42" fill="#16A34A" />
              <circle cx="-18" cy="28" r="28" fill="#15803D" />
            </g>
          ))}
        </svg>

        {/* New urban protagonist standing peacefully in the park */}
        <div
          style={{
            position: 'absolute',
            left: 255,
            top: 120,
            width: 410,
            height: 540,
            zIndex: 4,
          }}
        >
          <UrbanWalker mood="sunny" idPrefix="so1-walker" />
        </div>

        <div
          style={{
            position: 'absolute',
            top: 18,
            left: 24,
            padding: '8px 16px',
            borderRadius: 12,
            background: 'rgba(15, 23, 42, 0.72)',
            fontFamily: MONO_FONT,
            fontSize: 19,
            fontWeight: 700,
            color: '#E0F2FE',
          }}
        >
          EN LA TIERRA · TODO NORMAL (18 °C)
        </div>
      </div>

      <StatBadge text="08:00 · retraso de la luz" tone="yellow" top={1522} delay={-12} fontSize={46} />
    </div>
  );
};
