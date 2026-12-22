import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {Character} from '../../../shared/Character';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01, seeded} from '../../../shared/anim';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.liftoff;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const Scene2LiftOff: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..572):
  // 0-269: "Segundo uno: todo lo que no esté atornillado sale flotando."
  // 269-572: "La Tierra sigue girando debajo de ti y el suelo se aleja rápido."
  const floatUp = interpolate(frame, [0, 269, SCENE_DURATION], [12, 128, 210], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rotationBeat = clamp01((frame - 269) / 45);
  const floorDrop = interpolate(frame, [269, SCENE_DURATION], [0, 175], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lateralDrift = interpolate(frame, [269, SCENE_DURATION], [0, -140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame / 10);

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#050814'}}>
      <BackgroundScene variant="brain" sceneDuration={SCENE_DURATION} idPrefix="g2-bg" grain={0.15} />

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
          color: '#BAE6FD',
          zIndex: 25,
        }}
      >
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 13,
              height: 13,
              borderRadius: '50%',
              background: rotationBeat > 0.4 ? '#FACC15' : '#38BDF8',
              boxShadow: `0 0 16px ${rotationBeat > 0.4 ? '#FACC15' : '#38BDF8'}`,
              opacity: 0.45 + pulse * 0.55,
            }}
          />
          {rotationBeat > 0.4 ? 'DERIVA LATERAL · 1,670 KM/H' : 'DESPEGUE DE OBJETOS'}
        </span>
        <span style={{color: '#FDE047'}}>00:01</span>
      </div>

      {/* Floating room + sliding Earth floor on Beat 2 */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 6}}
      >
        <defs>
          <linearGradient id="g2-earth-floor" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="50%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0B1220" />
          </linearGradient>
        </defs>

        {/* Upward lift vectors */}
        {Array.from({length: 8}, (_, index) => {
          const x = 130 + index * 116;
          const y = 1480 - ((frame * 3.4 + index * 170) % 780);
          return (
            <g key={index} opacity="0.4">
              <line x1={x} y1={y} x2={x} y2={y + 64} stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
              <path d={`M ${x - 9} ${y + 12} L ${x} ${y} L ${x + 9} ${y + 12}`} fill="none" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
            </g>
          );
        })}

        {/* Floating chair, lamp and books */}
        <g transform={`translate(148 ${1190 - floatUp * 0.85}) rotate(${-14 - frame * 0.08} 60 80)`}>
          <rect x="18" y="0" width="84" height="90" rx="14" fill="#334155" stroke="#64748B" strokeWidth="3" />
          <rect x="14" y="88" width="92" height="24" rx="10" fill="#475569" />
          <line x1="28" y1="112" x2="22" y2="162" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
          <line x1="92" y1="112" x2="98" y2="162" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
        </g>

        <g transform={`translate(835 ${1060 - floatUp * 0.95}) rotate(${18 + frame * 0.11} 45 45)`}>
          <rect x="0" y="0" width="92" height="24" rx="6" fill="#FACC15" />
          <rect x="14" y="34" width="76" height="22" rx="6" fill="#38BDF8" />
          <circle cx="48" cy="-34" r="22" fill="#EA580C" />
        </g>

        {/* Ground moving sideways & receding on Beat 2 */}
        <g transform={`translate(${lateralDrift * 0.45} ${floorDrop}) rotate(${rotationBeat * -5.5} 540 1560)`}>
          <rect x="-240" y="1480" width="1600" height="440" fill="url(#g2-earth-floor)" />
          <line x1="-240" y1="1480" x2="1360" y2="1480" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="4" />
          {Array.from({length: 14}, (_, index) => (
            <rect
              key={index}
              x={-160 + index * 120 - ((frame * 9 * rotationBeat) % 120)}
              y="1508"
              width="58"
              height="10"
              rx="5"
              fill="#38BDF8"
              opacity={0.18 + rotationBeat * 0.45}
            />
          ))}
        </g>

        {/* Beat 2 lateral Earth rotation arrows */}
        {rotationBeat > 0.02 && (
          <g opacity={rotationBeat}>
            {[0, 1, 2].map((index) => {
              const x = 920 - ((frame * 12 + index * 320) % 860);
              const y = 1350 + index * 46;
              return (
                <g key={index} opacity={0.7}>
                  <line x1={x} y1={y} x2={x + 135} y2={y} stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
                  <path
                    d={`M ${x + 20} ${y - 11} L ${x} ${y} L ${x + 20} ${y + 11}`}
                    fill="none"
                    stroke="#FEF08A"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}
            <g transform="translate(80 1245)">
              <rect width="340" height="62" rx="16" fill="rgba(18, 20, 26, 0.86)" stroke="rgba(250, 204, 21, 0.5)" strokeWidth="2" />
              <text x="22" y="39" fill="#FDE047" fontFamily={MONO_FONT} fontSize="22" fontWeight="800">
                ROTACIÓN → 1,670 km/h
              </text>
            </g>
          </g>
        )}

        {/* Weightless air particles */}
        {Array.from({length: 10}, (_, index) => (
          <circle
            key={index}
            cx={120 + seeded(index * 5.2) * 840}
            cy={660 + seeded(index * 9.1) * 760 - floatUp * 0.25}
            r={3 + (index % 3) * 1.5}
            fill="#BAE6FD"
            opacity="0.45"
          />
        ))}
      </svg>

      {/* Floating Character rotating in mid-air */}
      <div
        style={{
          position: 'absolute',
          left: 180 + lateralDrift * 0.25,
          top: 660 - floatUp * 0.55,
          width: 720,
          height: 947,
          rotate: `${-8 - rotationBeat * 10 + Math.sin(frame / 28) * 3}deg`,
          zIndex: 12,
        }}
      >
        <Character
          idPrefix="g2-char"
          expression="hallucinating"
          darkCircles={0.1}
          xrayMode="none"
          gaze="up"
        />
      </div>

      <StatBadge text="1,670 km/h · el suelo se aleja" tone="yellow" top={1522} delay={-4} fontSize={44} />
    </div>
  );
};
