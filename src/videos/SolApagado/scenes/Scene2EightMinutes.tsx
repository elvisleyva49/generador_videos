import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01, seeded} from '../../../shared/anim';
import {UrbanWalker} from '../components/UrbanWalker';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.eightMinutes;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const Scene2EightMinutes: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..602):
  // 0-195: "Al minuto ocho llega el último rayo de luz."
  // 195-345: "El cielo se vuelve negro al instante"
  // 345-602: "y la Tierra sale disparada en línea recta hacia el espacio."
  const lastRaySweep = clamp01(frame / 185);
  const blackout = clamp01((frame - 195) / 36);
  const orbitScene = clamp01((frame - 340) / 48);

  const earthEscape = clamp01((frame - 355) / 230);
  const earthX = interpolate(earthEscape, [0, 1], [540, 895], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const earthY = interpolate(earthEscape, [0, 1], [1165, 760], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulse = 0.5 + 0.5 * Math.sin(frame / 9);

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#04060e'}}>
      <BackgroundScene variant="screen" sceneDuration={SCENE_DURATION} idPrefix="so2-bg" grain={0.14} />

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
              background: orbitScene > 0.4 ? '#FB923C' : blackout > 0.4 ? '#F87171' : '#FACC15',
              opacity: 0.45 + pulse * 0.55,
            }}
          />
          {orbitScene > 0.4
            ? 'ÓRBITA ROTA · 107,000 KM/H'
            : blackout > 0.4
              ? 'OSCURIDAD TOTAL'
              : 'ÚLTIMO RAYO DE LUZ'}
        </span>
        <span style={{color: '#FDE047'}}>08:00</span>
      </div>

      {/* Stage 1 & 2: City skyline turning pitch black on Beat 2 */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 604,
          height: 890,
          borderRadius: 28,
          overflow: 'hidden',
          border: '2px solid rgba(148, 163, 184, 0.3)',
          opacity: 1 - orbitScene,
          zIndex: 10,
        }}
      >
        <svg width="920" height="890" viewBox="0 0 920 890" style={{position: 'absolute', inset: 0}}>
          {/* Sky transitioning from day blue to pitch black */}
          <rect
            width="920"
            height="890"
            fill={blackout > 0.5 ? '#03050C' : '#0EA5E9'}
            opacity={blackout > 0.5 ? 1 : 1 - blackout * 0.85}
          />
          {/* Stars appearing instantly in Beat 2 */}
          {blackout > 0.15 &&
            Array.from({length: 28}, (_, index) => (
              <circle
                key={index}
                cx={40 + seeded(index * 4.7) * 840}
                cy={40 + seeded(index * 6.3) * 480}
                r={1.5 + (index % 3)}
                fill="#FFFFFF"
                opacity={blackout * (0.4 + 0.45 * Math.sin(frame / 10 + index))}
              />
            ))}

          {/* Last photon wave sweeping off the skyline in Beat 1 */}
          <rect
            x={-260 + lastRaySweep * 1240}
            y="0"
            width="240"
            height="890"
            fill="rgba(253, 224, 71, 0.28)"
            opacity={1 - blackout}
          />

          {/* City skyline silhouette */}
          {[
            {x: 30, w: 110, h: 320},
            {x: 155, w: 130, h: 410},
            {x: 300, w: 96, h: 280},
            {x: 590, w: 118, h: 370},
            {x: 725, w: 145, h: 310},
          ].map((b, index) => (
            <g key={index} transform={`translate(${b.x} ${740 - b.h})`}>
              <rect width={b.w} height={b.h} rx="8" fill={blackout > 0.5 ? '#0B1120' : '#1E3A5F'} />
              {Array.from({length: 4}, (_, row) => (
                <rect
                  key={row}
                  x="18"
                  y={28 + row * 52}
                  width={b.w - 36}
                  height="16"
                  rx="4"
                  fill={blackout > 0.5 ? '#FACC15' : '#BAE6FD'}
                  opacity={blackout > 0.5 ? (row % 2 === 0 ? 0.72 : 0.15) : 0.45}
                />
              ))}
            </g>
          ))}

          {/* Ground & streetlamps turning on in darkness */}
          <rect x="0" y="740" width="920" height="150" fill="#090D16" />
          {[140, 770].map((lx, index) => (
            <g key={index} transform={`translate(${lx} 560)`}>
              <rect x="-5" y="0" width="10" height="180" fill="#334155" />
              <circle cx="0" cy="0" r="14" fill={blackout > 0.4 ? '#FDE047' : '#94A3B8'} />
              {blackout > 0.4 && (
                <polygon points="-8,12 8,12 84,180 -84,180" fill="#FDE047" opacity="0.16" />
              )}
            </g>
          ))}
        </svg>

        <div
          style={{
            position: 'absolute',
            left: 255,
            top: 325,
            width: 410,
            height: 540,
            filter: `brightness(${1 - blackout * 0.22})`,
          }}
        >
          <UrbanWalker mood={blackout > 0.4 ? 'shocked' : 'sunny'} idPrefix="so2-walker" />
        </div>
      </div>

      {/* Beat 3 ("y la Tierra sale disparada en línea recta hacia el espacio"): Orbital escape */}
      {orbitScene > 0.02 && (
        <div
          style={{
            position: 'absolute',
            left: 80,
            right: 80,
            top: 604,
            height: 890,
            borderRadius: 28,
            background: 'radial-gradient(circle at 42% 52%, #0B132B 0%, #02040A 85%)',
            border: '2px solid rgba(251, 146, 60, 0.45)',
            opacity: orbitScene,
            overflow: 'hidden',
            zIndex: 14,
          }}
        >
          <svg width="920" height="890" viewBox="0 0 920 890" style={{display: 'block'}}>
            {/* Stars */}
            {Array.from({length: 34}, (_, index) => (
              <circle
                key={index}
                cx={40 + seeded(index * 8.1) * 840}
                cy={40 + seeded(index * 3.9) * 810}
                r={1.5 + (index % 3)}
                fill="#FFFFFF"
                opacity="0.55"
              />
            ))}

            {/* Broken circular orbit */}
            <circle
              cx="320"
              cy="470"
              r="265"
              fill="none"
              stroke="#64748B"
              strokeWidth="3"
              strokeDasharray="12 14"
              opacity="0.5"
            />

            {/* Dead Sun at orbit center */}
            <circle cx="320" cy="470" r="64" fill="#1E293B" stroke="#475569" strokeWidth="4" />
            <text
              x="320"
              y="565"
              textAnchor="middle"
              fill="#94A3B8"
              fontFamily={MONO_FONT}
              fontSize="19"
              fontWeight="700"
            >
              SOL SIN GRAVEDAD/LUZ
            </text>

            {/* Straight-line tangent escape vector */}
            <line
              x1="540"
              y1="620"
              x2="860"
              y2="205"
              stroke="#FB923C"
              strokeWidth="5"
              strokeDasharray="14 10"
              opacity="0.85"
            />

            {/* Earth shooting off in a straight line */}
            <g transform={`translate(${earthX} ${earthY - 540})`}>
              <circle r="44" fill="#1D4ED8" stroke="#7DD3FC" strokeWidth="3" />
              <path d="M -22 -14 Q 0 -28 20 -8 Q 8 18 -18 14 Z" fill="#22C55E" opacity="0.75" />
              <text
                x="0"
                y="74"
                textAnchor="middle"
                fill="#FED7AA"
                fontFamily={MONO_FONT}
                fontSize="20"
                fontWeight="800"
              >
                TIERRA →
              </text>
            </g>
          </svg>
        </div>
      )}

      <StatBadge
        text={orbitScene > 0.4 ? '107,000 km/h · fuera de órbita' : '08:00 · cielo negro al instante'}
        tone="orange"
        top={1522}
        delay={-4}
        fontSize={44}
      />
    </div>
  );
};
