import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {Character} from '../../../shared/Character';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01, seeded} from '../../../shared/anim';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.atmosphere;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const Scene3Atmosphere: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..658):
  // 0-384: "Segundo dos y tres: la atmósfera ya no queda pegada al planeta. El aire escapa hacia el espacio,"
  // 384-480: "tus oídos estallan por la presión"
  // 480-658: "y los océanos se elevan."
  const atmosphereEscape = clamp01(frame / 360);
  const earBeat = clamp01((frame - 374) / 28);
  const earEndFade = 1 - clamp01((frame - 500) / 30);
  const earModal = earBeat * earEndFade;
  const oceanLift = clamp01((frame - 472) / 90);

  const pressureKpa = Math.round(
    interpolate(frame, [0, 384, SCENE_DURATION], [101, 34, 12], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const pulse = 0.5 + 0.5 * Math.sin(frame / 8);

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#040814'}}>
      <BackgroundScene variant="brain" sceneDuration={SCENE_DURATION} idPrefix="g3-bg" grain={0.14} />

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
          color: '#E0F2FE',
          zIndex: 25,
        }}
      >
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 13,
              height: 13,
              borderRadius: '50%',
              background: oceanLift > 0.3 ? '#38BDF8' : earModal > 0.3 ? '#F87171' : '#FB923C',
              boxShadow: '0 0 16px #38BDF8',
              opacity: 0.45 + pulse * 0.55,
            }}
          />
          {oceanLift > 0.3
            ? 'OCÉANOS ELEVÁNDOSE'
            : earModal > 0.3
              ? 'COLAPSO DE PRESIÓN EN OÍDOS'
              : 'PÉRDIDA DE ATMÓSFERA'}
        </span>
        <span style={{color: '#FDBA74'}}>
          {frame < 384 ? '00:02' : '00:03'}
        </span>
      </div>

      {/* Curved Earth horizon + escaping atmosphere + rising oceans */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 6}}
      >
        <defs>
          <radialGradient id="g3-planet" cx="50%" cy="15%" r="75%">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="55%" stopColor="#0F2952" />
            <stop offset="100%" stopColor="#040B1C" />
          </radialGradient>
          <linearGradient id="g3-atmo" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="g3-ocean-plume" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.15" />
          </linearGradient>
          <filter id="g3-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <clipPath id="g3-planet-clip">
            <circle cx="540" cy="2120" r="880" />
          </clipPath>
        </defs>

        {/* Stars in upper space */}
        {Array.from({length: 22}, (_, index) => (
          <circle
            key={index}
            cx={70 + seeded(index * 4.3) * 940}
            cy={580 + seeded(index * 6.7) * 560}
            r={1.5 + (index % 3)}
            fill="#E0F2FE"
            opacity={0.35 + 0.45 * Math.sin(frame / 14 + index)}
          />
        ))}

        {/* Escaping blue atmospheric shell detaching upward */}
        <path
          d={`M -60 ${1290 - atmosphereEscape * 240} Q 540 ${1060 - atmosphereEscape * 280} 1140 ${1290 - atmosphereEscape * 240} L 1140 ${1450 - atmosphereEscape * 180} Q 540 ${1240 - atmosphereEscape * 190} -60 ${1450 - atmosphereEscape * 180} Z`}
          fill="url(#g3-atmo)"
          opacity={0.82 - atmosphereEscape * 0.25}
          filter="url(#g3-blur)"
        />

        {/* Air molecules / stream arrows flying up into space */}
        {Array.from({length: 14}, (_, index) => {
          const x = 110 + index * 66;
          const speed = 2.6 + (index % 4) * 0.9;
          const y = 1320 - ((frame * speed + index * 95) % 680);
          return (
            <g key={index} opacity={0.35 + atmosphereEscape * 0.45}>
              <line x1={x} y1={y} x2={x} y2={y + 46} stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />
              <circle cx={x} cy={y} r="4.5" fill="#E0F2FE" />
            </g>
          );
        })}

        {/* Beat 3 ("y los océanos se elevan"): organic ocean wave columns lifting off Earth */}
        {oceanLift > 0.02 && (
          <g opacity={oceanLift}>
            {[
              {x: 195, w: 180, h: 255, phase: 0},
              {x: 540, w: 230, h: 320, phase: 1.4},
              {x: 880, w: 185, h: 265, phase: 2.8},
            ].map((plume, index) => {
              const liftH = plume.h * oceanLift + Math.sin(frame / 14 + plume.phase) * 14;
              const baseY = 1325;
              const topY = baseY - liftH;
              const crestShift = Math.sin(frame / 18 + plume.phase) * 18;
              return (
                <g key={index}>
                  <path
                    d={`M ${plume.x - plume.w * 0.55} ${baseY} C ${plume.x - plume.w * 0.35} ${baseY - liftH * 0.5} ${plume.x - plume.w * 0.25} ${topY} ${plume.x + crestShift} ${topY} C ${plume.x + plume.w * 0.28} ${topY} ${plume.x + plume.w * 0.35} ${baseY - liftH * 0.5} ${plume.x + plume.w * 0.55} ${baseY} Z`}
                    fill="url(#g3-ocean-plume)"
                  />
                  <circle
                    cx={plume.x + crestShift}
                    cy={topY - 22}
                    r={13 + (index % 2) * 5}
                    fill="#BAE6FD"
                    opacity="0.78"
                  />
                  <circle
                    cx={plume.x - 24 + crestShift * 0.6}
                    cy={topY + 14}
                    r="8"
                    fill="#E0F2FE"
                    opacity="0.55"
                  />
                </g>
              );
            })}
          </g>
        )}

        {/* Curved Earth */}
        <circle cx="540" cy="2120" r="880" fill="url(#g3-planet)" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="5" />
        <g clipPath="url(#g3-planet-clip)">
          <path
            d="M 160 1330 C 260 1280 390 1310 510 1285 C 660 1255 810 1295 930 1345 C 880 1460 720 1520 530 1505 C 340 1490 210 1440 160 1330 Z"
            fill="#10B981"
            opacity="0.28"
          />
        </g>
      </svg>

      {/* Pressure card */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 636,
          width: 266,
          padding: '18px 22px',
          borderRadius: 22,
          background: 'rgba(18, 20, 26, 0.86)',
          border: '1.5px solid rgba(251, 146, 60, 0.5)',
          fontFamily: MONO_FONT,
          zIndex: 20,
        }}
      >
        <div style={{fontSize: 18, fontWeight: 700, letterSpacing: 2, color: '#FED7AA'}}>
          PRESIÓN AIRE
        </div>
        <div style={{fontSize: 44, fontWeight: 800, color: '#FB923C', marginTop: 4}}>
          {pressureKpa} kPa ↓
        </div>
      </div>

      {/* Beat 2 ("tus oídos estallan por la presión"): ear pressure zoom callout */}
      {earModal > 0.02 && (
        <div
          style={{
            position: 'absolute',
            right: 80,
            top: 636,
            width: 390,
            height: 410,
            borderRadius: 28,
            background: 'rgba(12, 16, 30, 0.92)',
            border: '2px solid rgba(248, 113, 113, 0.65)',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(239, 68, 68, 0.25)',
            opacity: earModal,
            scale: 0.9 + earModal * 0.1,
            overflow: 'hidden',
            zIndex: 22,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 35,
              top: 50,
              width: 320,
              height: 390,
            }}
          >
            <Character
              idPrefix="g3-ear-char"
              expression="hallucinating"
              darkCircles={0.35}
              xrayMode="none"
              gaze="center"
            />
          </div>
          {/* Shockwave rings at both ears */}
          <svg width="390" height="410" viewBox="0 0 390 410" style={{position: 'absolute', inset: 0}}>
            {[0, 1, 2].map((ring) => {
              const r = 14 + ((frame * 2.1 + ring * 20) % 58);
              const life = 1 - (r - 14) / 58;
              return (
                <g key={ring} opacity={life}>
                  <circle cx="98" cy="182" r={r} fill="none" stroke="#F87171" strokeWidth="3.5" />
                  <circle cx="292" cy="182" r={r} fill="none" stroke="#F87171" strokeWidth="3.5" />
                </g>
              );
            })}
            <rect x="65" y="18" width="260" height="34" rx="10" fill="rgba(127, 29, 29, 0.85)" />
            <text
              x="195"
              y="40"
              textAnchor="middle"
              fill="#FECACA"
              fontFamily={MONO_FONT}
              fontSize="17"
              fontWeight="800"
            >
              OÍDOS · CAÍDA BRUSCA
            </text>
          </svg>
        </div>
      )}

      <StatBadge
        text={oceanLift > 0.35 ? '00:03 · océanos sin peso' : '00:02 · aire escapando'}
        tone="orange"
        top={1522}
        delay={-4}
        fontSize={46}
      />
    </div>
  );
};
