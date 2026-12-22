import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01, seeded} from '../../../shared/anim';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.firstWeek;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const Scene3FirstWeek: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..546):
  // 0-210: "En una semana, la temperatura cae bajo cero."
  // 210-378: "Sin luz solar, las plantas dejan de producir oxígeno"
  // 378-546: "y los bosques comienzan a apagarse."
  const coldDrop = clamp01(frame / 195);
  const photoOff = clamp01((frame - 205) / 45);
  const forestDim = clamp01((frame - 378) / 110);

  const tempC = Math.round(
    interpolate(frame, [0, 210, SCENE_DURATION], [16, -2, -12], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const o2Rate = Math.round(
    interpolate(frame, [190, 340], [100, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const pulse = 0.5 + 0.5 * Math.sin(frame / 10);

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#040914'}}>
      <BackgroundScene variant="brain" sceneDuration={SCENE_DURATION} idPrefix="so3-bg" grain={0.14} />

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
              background: forestDim > 0.3 ? '#64748B' : photoOff > 0.3 ? '#FACC15' : '#38BDF8',
              opacity: 0.45 + pulse * 0.55,
            }}
          />
          {forestDim > 0.3
            ? 'BOSQUES INACTIVOS'
            : photoOff > 0.3
              ? 'FOTOSÍNTESIS DETENIDA'
              : 'DESCENSO TÉRMICO'}
        </span>
        <span style={{color: '#FDE047'}}>DÍA 07</span>
      </div>

      {/* Forest landscape gradually freezing & losing oxygen */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 8}}
      >
        {/* Dark starry sky */}
        {Array.from({length: 18}, (_, index) => (
          <circle
            key={index}
            cx={90 + seeded(index * 4.2) * 900}
            cy={580 + seeded(index * 5.9) * 380}
            r={1.5 + (index % 2)}
            fill="#E0F2FE"
            opacity="0.45"
          />
        ))}

        {/* Forest trees turning from vibrant green to frosty slate-blue */}
        {[
          {x: 165, s: 0.9},
          {x: 345, s: 1.15},
          {x: 540, s: 1.32},
          {x: 735, s: 1.1},
          {x: 910, s: 0.88},
        ].map((tree, index) => {
          const foliageColor =
            forestDim > 0.55 ? '#334155' : photoOff > 0.4 ? '#0F766E' : '#16A34A';
          const highlightColor =
            forestDim > 0.55 ? '#64748B' : photoOff > 0.4 ? '#14B8A6' : '#22C55E';
          return (
            <g
              key={index}
              transform={`translate(${tree.x} 1380) scale(${tree.s})`}
              opacity={1 - forestDim * 0.25}
            >
              <rect x="-14" y="-95" width="28" height="125" rx="6" fill="#451A03" />
              <polygon points="0,-310 -95,-140 95,-140" fill={foliageColor} />
              <polygon points="0,-240 -110,-65 110,-65" fill={highlightColor} />
              {coldDrop > 0.45 && (
                <path
                  d="M -68 -140 L 0 -175 L 68 -140"
                  fill="none"
                  stroke="#E0F2FE"
                  strokeWidth="7"
                  strokeLinecap="round"
                  opacity={coldDrop * 0.75}
                />
              )}
            </g>
          );
        })}

        {/* Ground with accumulating frost */}
        <rect x="0" y="1380" width="1080" height="540" fill="#071320" />
        <rect
          x="0"
          y="1380"
          width="1080"
          height="24"
          fill="#BAE6FD"
          opacity={0.15 + coldDrop * 0.65}
        />

        {/* Rising oxygen bubbles disappearing on Beat 2 */}
        {Array.from({length: 10}, (_, index) => {
          const x = 160 + index * 82;
          const y = 1320 - ((frame * 2.2 + index * 70) % 360);
          return (
            <g key={index} opacity={(1 - photoOff) * 0.85}>
              <circle cx={x} cy={y} r="10" fill="none" stroke="#4ADE80" strokeWidth="2.5" />
              <text x={x - 7} y={y + 4} fill="#86EFAC" fontFamily={MONO_FONT} fontSize="11" fontWeight="800">
                O₂
              </text>
            </g>
          );
        })}
      </svg>

      {/* Temperature card (Beat 1) */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 636,
          width: 268,
          padding: '18px 22px',
          borderRadius: 22,
          background: 'rgba(18, 20, 26, 0.86)',
          border: `1.5px solid ${tempC <= 0 ? 'rgba(56, 189, 248, 0.6)' : 'rgba(250, 204, 21, 0.5)'}`,
          fontFamily: MONO_FONT,
          zIndex: 20,
        }}
      >
        <div style={{fontSize: 18, fontWeight: 700, letterSpacing: 2, color: '#BAE6FD'}}>
          TEMPERATURA
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: tempC <= 0 ? '#38BDF8' : '#FACC15',
            marginTop: 4,
          }}
        >
          {tempC} °C ↓
        </div>
      </div>

      {/* Photosynthesis shutdown card (Beat 2: 205+) */}
      <div
        style={{
          position: 'absolute',
          right: 80,
          top: 636,
          width: 320,
          padding: '18px 22px',
          borderRadius: 22,
          background: 'rgba(18, 20, 26, 0.88)',
          border: `1.5px solid ${photoOff > 0.4 ? 'rgba(248, 113, 113, 0.6)' : 'rgba(74, 222, 128, 0.5)'}`,
          opacity: 0.35 + photoOff * 0.65,
          scale: 0.94 + photoOff * 0.06,
          fontFamily: MONO_FONT,
          zIndex: 20,
        }}
      >
        <div style={{fontSize: 18, fontWeight: 700, letterSpacing: 2, color: '#E2E8F0'}}>
          PRODUCCIÓN O₂
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            color: o2Rate === 0 ? '#F87171' : '#4ADE80',
            marginTop: 4,
          }}
        >
          {o2Rate}% {photoOff > 0.4 ? '✗' : ''}
        </div>
      </div>

      <StatBadge text="Día 7 · -12 °C · sin fotosíntesis" tone="yellow" top={1522} delay={-4} fontSize={44} />
    </div>
  );
};
