import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01} from '../../../shared/anim';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.deepLife;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const Scene5DeepLife: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..574):
  // 0-219: "Pero bajo kilómetros de hielo, el agua líquida resiste."
  // 219-574: "Cerca de volcanes submarinos, la vida seguiría intacta lejos del frío exterior."
  const diveDown = interpolate(frame, [0, 160], [-55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ventsActive = clamp01((frame - 205) / 55);
  const pulse = 0.5 + 0.5 * Math.sin(frame / 10);

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#020b14'}}>
      <BackgroundScene variant="sleep" sceneDuration={SCENE_DURATION} idPrefix="so5-bg" grain={0.14} />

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
          color: '#A7F3D0',
          zIndex: 25,
        }}
      >
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 13,
              height: 13,
              borderRadius: '50%',
              background: ventsActive > 0.3 ? '#FB923C' : '#38BDF8',
              boxShadow: '0 0 16px #34D399',
              opacity: 0.45 + pulse * 0.55,
            }}
          />
          {ventsActive > 0.3 ? 'VOLCANES SUBMARINOS · REFUGIO' : 'BAJO 3 KM DE HIELO'}
        </span>
        <span style={{color: '#6EE7B7'}}>-4,000 m</span>
      </div>

      {/* Deep-ocean cross-section: thick ice ceiling above warm hydrothermal vents */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, translate: `0px ${diveDown}px`, zIndex: 8}}
      >
        <defs>
          <linearGradient id="so5-ice-cap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <radialGradient id="so5-vent-glow" cx="50%" cy="65%" r="55%">
            <stop offset="0%" stopColor="#FB923C" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Frozen ice ceiling (-70 °C) */}
        <path
          d="M 0 600 L 1080 600 L 1080 735 Q 840 770 620 735 Q 340 785 0 742 Z"
          fill="url(#so5-ice-cap)"
          opacity="0.88"
        />
        <text x="96" y="676" fill="#082F49" fontFamily={MONO_FONT} fontSize="22" fontWeight="800">
          CAPA DE HIELO (-70 °C)
        </text>

        {/* Warm hydrothermal vents on Beat 2 (205+) */}
        <g opacity={0.25 + ventsActive * 0.75}>
          <circle cx="340" cy="1280" r={220 + pulse * 18} fill="url(#so5-vent-glow)" />
          <circle cx="740" cy="1310" r={200 + pulse * 16} fill="url(#so5-vent-glow)" />

          {/* Seabed rocks & chimneys */}
          <path d="M 0 1440 Q 260 1380 540 1425 T 1080 1410 L 1080 1920 L 0 1920 Z" fill="#07131C" />
          <polygon points="295,1425 322,1265 358,1265 388,1425" fill="#1E293B" stroke="#FB923C" strokeOpacity="0.55" strokeWidth="3" />
          <polygon points="698,1425 724,1290 756,1290 782,1425" fill="#1E293B" stroke="#FB923C" strokeOpacity="0.55" strokeWidth="3" />

          {/* Mineral heat plumes & rising bubbles */}
          {Array.from({length: 14}, (_, index) => {
            const ventX = index % 2 === 0 ? 340 : 740;
            const rise = (frame * 2.8 + index * 48) % 340;
            const x = ventX + Math.sin(frame / 16 + index) * 26;
            const y = 1265 - rise;
            const alpha = Math.max(0, 1 - rise / 340);
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r={7 + (index % 3) * 4}
                fill={index % 3 === 0 ? '#FDBA74' : '#34D399'}
                opacity={alpha * 0.75 * ventsActive}
              />
            );
          })}

          {/* Bioluminescent fish thriving around the warm vents */}
          {[
            {x: 210, y: 1080, dir: 1, color: '#34D399'},
            {x: 520, y: 1140, dir: -1, color: '#22D3EE'},
            {x: 840, y: 1050, dir: -1, color: '#A7F3D0'},
          ].map((fish, index) => {
            const fx = fish.x + Math.sin(frame / 28 + index * 2) * 42;
            const fy = fish.y + Math.cos(frame / 22 + index) * 16;
            return (
              <g
                key={index}
                transform={`translate(${fx} ${fy}) scale(${fish.dir} 1)`}
                opacity={ventsActive}
              >
                <ellipse rx="24" ry="11" fill={fish.color} opacity="0.88" />
                <polygon points="-22,0 -36,-10 -36,10" fill={fish.color} opacity="0.75" />
                <circle cx="12" cy="-2" r="3" fill="#042F2E" />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Water temp card */}
      <div
        style={{
          position: 'absolute',
          right: 80,
          top: 820,
          width: 274,
          padding: '18px 22px',
          borderRadius: 22,
          background: 'rgba(18, 20, 26, 0.86)',
          border: '1.5px solid rgba(52, 211, 153, 0.5)',
          fontFamily: MONO_FONT,
          zIndex: 20,
        }}
      >
        <div style={{fontSize: 18, fontWeight: 700, letterSpacing: 2, color: '#A7F3D0'}}>
          AGUA PROFUNDA
        </div>
        <div style={{fontSize: 44, fontWeight: 800, color: '#4ADE80', marginTop: 4}}>
          +4 °C OK
        </div>
      </div>

      <StatBadge text="-4,000 m · vida hidrotermal" tone="green" top={1522} delay={-4} fontSize={44} />
    </div>
  );
};
