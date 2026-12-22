import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01, seeded} from '../../../shared/anim';
import {UrbanWalker} from '../components/UrbanWalker';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.firstYear;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const Scene4FirstYear: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..582):
  // 0-252: "Al año siguiente, el planeta alcanza menos 70 grados."
  // 252-365: "Las ciudades quedan cubiertas de hielo"
  // 365-582: "y todo el océano se congela por encima."
  const tempVal = Math.round(
    interpolate(frame, [0, 220], [-12, -70], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const cityIce = clamp01((frame - 220) / 80);
  const oceanFreeze = clamp01((frame - 365) / 100);
  const pulse = 0.5 + 0.5 * Math.sin(frame / 9);

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#040a16'}}>
      <BackgroundScene variant="screen" sceneDuration={SCENE_DURATION} idPrefix="so4-bg" grain={0.15} />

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
              background: '#38BDF8',
              boxShadow: '0 0 16px #38BDF8',
              opacity: 0.45 + pulse * 0.55,
            }}
          />
          {oceanFreeze > 0.3
            ? 'OCÉANO CONGELADO EN SUPERFICIE'
            : cityIce > 0.3
              ? 'CIUDADES BAJO HIELO'
              : 'FRÍO EXTREMO GLOBAL'}
        </span>
        <span style={{color: '#7DD3FC'}}>AÑO 01</span>
      </div>

      {/* Frozen city skyline & freezing ocean foreground */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 6}}
      >
        {/* City skyline with growing cyan ice crust & icicles */}
        {[
          {x: 90, w: 112, h: 350},
          {x: 222, w: 128, h: 430},
          {x: 720, w: 124, h: 400},
          {x: 865, w: 116, h: 330},
        ].map((b, index) => (
          <g key={index} transform={`translate(${b.x} ${1280 - b.h})`}>
            <rect width={b.w} height={b.h} rx="8" fill="#0F172A" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="2.5" />
            {/* Ice cap + icicles */}
            <path
              d={`M -4 0 L ${b.w + 4} 0 L ${b.w + 4} ${22 + cityIce * 28} L ${b.w * 0.72} ${45 + cityIce * 42} L ${b.w * 0.48} ${18 + cityIce * 22} L ${b.w * 0.22} ${52 + cityIce * 48} L -4 ${24 + cityIce * 24} Z`}
              fill="#BAE6FD"
              opacity={0.25 + cityIce * 0.7}
            />
          </g>
        ))}

        {/* Blizzard wind streaks */}
        {Array.from({length: 16}, (_, index) => {
          const x = ((frame * 14 + seeded(index * 4.3) * 1100) % 1200) - 120;
          const y = 620 + seeded(index * 7.9) * 760;
          return (
            <line
              key={index}
              x1={x}
              y1={y}
              x2={x + 110}
              y2={y + 18}
              stroke="#E0F2FE"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.32"
            />
          );
        })}

        {/* Ocean foreground freezing into thick cracked ice crust (Beat 3: 365+) */}
        <defs>
          <clipPath id="so4-ice-clip">
            <rect x="0" y="1280" width={1080 * (0.2 + oceanFreeze * 0.8)} height="118" />
          </clipPath>
        </defs>
        <rect x="0" y="1280" width="1080" height="640" fill="#082F49" />
        <rect
          x="0"
          y="1280"
          width={1080 * (0.2 + oceanFreeze * 0.8)}
          height="118"
          fill="#7DD3FC"
          opacity={0.28 + oceanFreeze * 0.65}
        />
        {oceanFreeze > 0.15 && (
          <path
            d="M 80 1315 L 180 1352 L 260 1320 M 440 1295 L 510 1355 L 610 1330 M 760 1310 L 850 1368 L 960 1324"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            opacity={oceanFreeze * 0.7}
            clipPath="url(#so4-ice-clip)"
          />
        )}
      </svg>

      {/* Shivering urban protagonist */}
      <div
        style={{
          position: 'absolute',
          left: 335,
          top: 760,
          width: 410,
          height: 540,
          zIndex: 10,
        }}
      >
        <UrbanWalker mood="freezing" idPrefix="so4-walker" />
      </div>

      {/* -70 °C Telemetry card */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 630,
          width: 254,
          padding: '18px 22px',
          borderRadius: 22,
          background: 'rgba(18, 20, 26, 0.88)',
          border: '1.5px solid rgba(56, 189, 248, 0.65)',
          fontFamily: MONO_FONT,
          zIndex: 20,
        }}
      >
        <div style={{fontSize: 18, fontWeight: 700, letterSpacing: 2, color: '#BAE6FD'}}>
          SUPERFICIE
        </div>
        <div style={{fontSize: 50, fontWeight: 800, color: '#38BDF8', marginTop: 4}}>
          {tempVal} °C
        </div>
      </div>

      <StatBadge text="Año 1 · -70 °C · hielo global" tone="red" top={1522} delay={-4} fontSize={46} />
    </div>
  );
};
