import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../components/BackgroundScene';
import {Character} from '../components/Character';
import {StatBadge} from '../components/StatBadge';
import {SCENE_DURATIONS} from '../lib/timeline';

const SCENE_DURATION = SCENE_DURATIONS.first24;

const BRAIN_X = 540;
const BRAIN_Y = 813;

const NEURONS = [
  {angle: 158, radius: 372, size: 11, phase: 0.4},
  {angle: 192, radius: 318, size: 8, phase: 1.8},
  {angle: 222, radius: 348, size: 12, phase: 3.1},
  {angle: 250, radius: 292, size: 9, phase: 4.6},
  {angle: 288, radius: 318, size: 10, phase: 5.2},
  {angle: 318, radius: 272, size: 8, phase: 2.4},
  {angle: 348, radius: 344, size: 12, phase: 0.9},
  {angle: 20, radius: 308, size: 9, phase: 3.8},
  {angle: 46, radius: 356, size: 10, phase: 1.2},
  {angle: 122, radius: 296, size: 8, phase: 5.9},
];

const WAVE_SAMPLES = Array.from({length: 27}, (_, index) => 160 + index * 30);

export const Scene2First24: React.FC = () => {
  const frame = useCurrentFrame();

  const darkCircles = interpolate(frame, [0, SCENE_DURATION], [0.34, 0.64], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const brainPower = interpolate(frame, [0, SCENE_DURATION], [1, 0.7], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // The fog rolls in with the line "y aparece la niebla mental" (local frames ~480-545).
  const fogOpacity = interpolate(
    frame,
    [0, 140, 430, 545, SCENE_DURATION],
    [0.06, 0.14, 0.34, 0.9, 0.96],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const fogScale = interpolate(frame, [0, SCENE_DURATION], [0.82, 1.12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanY = 650 + ((frame * 2.25) % 350);
  const ringRotation = frame * 0.22;
  const ringRotationBack = -frame * 0.45;
  const cortisolLevel = Math.round(
    interpolate(frame, [0, SCENE_DURATION], [100, 168], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
  );
  const pulse = 0.5 + 0.5 * Math.sin(frame / 18);

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#050712'}}>
      <BackgroundScene variant="brain" sceneDuration={SCENE_DURATION} idPrefix="s2-bg" grain={0.15} />

      {/* Holographic face scan */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 548,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
          fontSize: 25,
          fontWeight: 700,
          letterSpacing: 2.6,
          color: 'rgba(207, 250, 254, 0.82)',
          textShadow: '0 0 18px rgba(34, 211, 238, 0.4)',
          zIndex: 20,
        }}
      >
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 13,
              height: 13,
              borderRadius: '50%',
              background: '#22D3EE',
              boxShadow: '0 0 16px #22D3EE',
              opacity: 0.45 + pulse * 0.55,
            }}
          />
          ESCANEO NEURAL
        </span>
        <span style={{color: 'rgba(165, 243, 252, 0.78)'}}>FASE 24 H</span>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 606,
          width: 760,
          height: 999,
          rotate: `${Math.sin(frame / 62) * 0.55}deg`,
          zIndex: 5,
        }}
      >
        <Character
          idPrefix="s2-char"
          expression="tired"
          darkCircles={darkCircles}
          xrayMode="brain"
          brainPower={brainPower}
          gaze="center"
        />
      </div>

      {/* Full-frame effects: neuron network, cortisol waves, fog and HUD */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 10}}
      >
        <defs>
          <filter id="s2-glow-yellow" x="-40%" y="-80%" width="180%" height="260%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="s2-glow-cyan" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="9" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="s2-fog-blur" x="-40%" y="-60%" width="180%" height="220%">
            <feGaussianBlur stdDeviation="28" />
          </filter>
          <filter id="s2-wisp-blur" x="-30%" y="-60%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <radialGradient id="s2-fog-puff" cx="50%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0.82" />
            <stop offset="52%" stopColor="#94A3B8" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#64748B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="s2-scan-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
            <stop offset="50%" stopColor="#A5F3FC" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="s2-cortisol-tag" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
          </linearGradient>
          <clipPath id="s2-wave-clip">
            <rect x="120" y="520" width="840" height="1000" />
          </clipPath>
        </defs>

        {/* Rotating holographic scanner rings */}
        <g opacity={0.8}>
          <ellipse
            cx={BRAIN_X}
            cy={BRAIN_Y + 24}
            rx="248"
            ry="228"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="2.5"
            strokeDasharray="18 22"
            opacity="0.48"
            transform={`rotate(${ringRotation} ${BRAIN_X} ${BRAIN_Y})`}
          />
          <ellipse
            cx={BRAIN_X}
            cy={BRAIN_Y + 24}
            rx="284"
            ry="260"
            fill="none"
            stroke="#818CF8"
            strokeWidth="3"
            strokeDasharray="130 640"
            strokeLinecap="round"
            opacity="0.7"
            transform={`rotate(${ringRotationBack} ${BRAIN_X} ${BRAIN_Y})`}
          />
          {/* HUD corner brackets around the head */}
          <g fill="none" stroke="#67E8F9" strokeWidth="4" strokeLinecap="round" opacity="0.65">
            <path d="M 300 690 L 300 640 L 350 640" />
            <path d="M 780 690 L 780 640 L 730 640" />
            <path d="M 300 1010 L 300 1060 L 350 1060" />
            <path d="M 780 1010 L 780 1060 L 730 1060" />
          </g>
          {Array.from({length: 9}, (_, index) => {
            const side = index < 5 ? -1 : 1;
            const offset = 30 + (index % 5) * 36;
            const x = side === -1 ? 278 - (index % 5) * 6 : 802 + (index % 5) * 6;
            return (
              <line
                key={index}
                x1={x}
                y1={760 + offset}
                x2={x + side * 16}
                y2={760 + offset}
                stroke="#67E8F9"
                strokeWidth="3"
                opacity={0.3 + 0.4 * (0.5 + 0.5 * Math.sin(frame / 9 + index))}
              />
            );
          })}
        </g>

        {/* Scan line sweeping across the brain */}
        <rect x="292" y={scanY} width="496" height="2.5" fill="url(#s2-scan-line)" opacity="0.9" />
        <rect x="292" y={scanY - 34} width="496" height="34" fill="#22D3EE" opacity="0.055" />

        {/* Slow pulsing neuron network around the brain */}
        <g>
          {NEURONS.map((neuron, index) => {
            const rad = (neuron.angle * Math.PI) / 180;
            const drift = Math.sin(frame / 46 + neuron.phase) * 8;
            const nx = BRAIN_X + Math.cos(rad) * (neuron.radius + drift);
            const ny = BRAIN_Y + Math.sin(rad) * (neuron.radius * 0.72 + drift * 0.6);
            const dx = nx - BRAIN_X;
            const dy = ny - BRAIN_Y;
            const dist = Math.hypot(dx, dy);
            const sx = BRAIN_X + (dx / dist) * 128;
            const sy = BRAIN_Y + (dy / dist) * 110;
            const blink = Math.pow(0.5 + 0.5 * Math.sin(frame / 20 + neuron.phase), 3);
            const opacity = 0.25 + blink * 0.75;
            return (
              <g key={index}>
                <line
                  x1={sx}
                  y1={sy}
                  x2={nx}
                  y2={ny}
                  stroke="#67E8F9"
                  strokeWidth="2.2"
                  strokeDasharray="7 11"
                  strokeDashoffset={-frame * 0.7 - index * 12}
                  opacity={0.22 + blink * 0.32}
                />
                <circle
                  cx={nx}
                  cy={ny}
                  r={neuron.size * (1.5 + blink * 0.9)}
                  fill="#22D3EE"
                  opacity={0.14 + blink * 0.24}
                  filter="url(#s2-glow-cyan)"
                />
                <circle cx={nx} cy={ny} r={neuron.size * 0.62} fill="#ECFEFF" opacity={opacity} />
                <circle
                  cx={nx}
                  cy={ny}
                  r={neuron.size + ((frame * 0.35 + index * 17) % 34)}
                  fill="none"
                  stroke="#A5F3FC"
                  strokeWidth="2"
                  opacity={(1 - ((frame * 0.35 + index * 17) % 34) / 34) * 0.5}
                />
              </g>
            );
          })}
        </g>

        {/* Yellow cortisol waves climbing from the body into the brain */}
        <g clipPath="url(#s2-wave-clip)">
          {Array.from({length: 6}, (_, index) => {
            const yBase = 1510 - ((frame * 2.05 + index * 152) % 860);
            const phase = frame * 0.085 + index * 1.3;
            const path = WAVE_SAMPLES.map((x, sampleIndex) => {
              const y = yBase + Math.sin(x * 0.028 + phase) * 22 + Math.sin(x * 0.013 - phase * 0.6) * 12;
              return `${sampleIndex === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`;
            }).join(' ');
            const fade = Math.min(1, Math.max(0, (yBase - 540) / 170)) * Math.min(1, Math.max(0, (1520 - yBase) / 140));
            const moleculeX = 190 + ((frame * 2.5 + index * 173) % 680);
            const moleculeY =
              yBase + Math.sin(moleculeX * 0.028 + phase) * 22 + Math.sin(moleculeX * 0.013 - phase * 0.6) * 12;
            return (
              <g key={index} opacity={fade}>
                <path
                  d={path}
                  fill="none"
                  stroke="#FACC15"
                  strokeWidth="6"
                  strokeLinecap="round"
                  opacity="0.8"
                  filter="url(#s2-glow-yellow)"
                />
                <g transform={`translate(${moleculeX} ${moleculeY - 16})`}>
                  <circle r="16" fill="#FEF08A" opacity="0.24" filter="url(#s2-glow-yellow)" />
                  <circle r="8" fill="#FDE047" stroke="#FEF9C3" strokeWidth="2" />
                  <line x1="-5" y1="0" x2="5" y2="0" stroke="#713F12" strokeWidth="2.6" strokeLinecap="round" />
                  <line x1="0" y1="-5" x2="0" y2="5" stroke="#713F12" strokeWidth="2.6" strokeLinecap="round" />
                </g>
              </g>
            );
          })}
        </g>

        {/* Mental fog cloud: drifts in and thickens across the chapter */}
        <g
          opacity={fogOpacity}
          transform={`translate(540 1010) scale(${fogScale}) translate(-540 -1010)`}
        >
          {[
            {cx: 326, cy: 1000, rx: 168, ry: 92, phase: 0.2},
            {cx: 458, cy: 932, rx: 162, ry: 108, phase: 1.7},
            {cx: 610, cy: 906, rx: 176, ry: 112, phase: 2.8},
            {cx: 752, cy: 984, rx: 170, ry: 96, phase: 4.1},
            {cx: 432, cy: 1040, rx: 192, ry: 88, phase: 5.0},
            {cx: 642, cy: 1034, rx: 204, ry: 94, phase: 3.4},
            {cx: 540, cy: 1072, rx: 230, ry: 80, phase: 0.9},
          ].map((puff, index) => (
            <ellipse
              key={index}
              cx={puff.cx + Math.sin(frame / 72 + puff.phase) * 32}
              cy={puff.cy + Math.cos(frame / 86 + puff.phase) * 18}
              rx={puff.rx}
              ry={puff.ry}
              fill="url(#s2-fog-puff)"
              filter="url(#s2-fog-blur)"
            />
          ))}
          {[0, 1, 2, 3].map((index) => {
            const wispY = 950 + index * 34 + Math.sin(frame / 40 + index) * 10;
            const wispX = 300 + ((frame * (0.7 + index * 0.18) + index * 130) % 360);
            return (
              <path
                key={index}
                d={`M ${wispX} ${wispY} C ${wispX + 80} ${wispY - 26} ${wispX + 150} ${wispY + 24} ${wispX + 240} ${wispY - 8}`}
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="20"
                strokeLinecap="round"
                opacity={0.24}
                filter="url(#s2-wisp-blur)"
              />
            );
          })}
        </g>

        {/* Cortisol data tag */}
        <g transform="translate(80 1348)">
          <rect x="0" y="0" width="292" height="78" rx="18" fill="rgba(18, 20, 26, 0.82)" stroke="rgba(250, 204, 21, 0.45)" strokeWidth="2" />
          <rect x="0" y="0" width="292" height="78" rx="18" fill="url(#s2-cortisol-tag)" />
          <circle cx="34" cy="39" r="9" fill="#FACC15" opacity={0.5 + pulse * 0.5} />
          <circle cx="34" cy="39" r={15 + pulse * 6} fill="none" stroke="#FACC15" strokeWidth="2" opacity={0.6 - pulse * 0.4} />
          <text x="58" y="34" fill="#FEF9C3" fontFamily="Inter, system-ui, sans-serif" fontSize="19" fontWeight="700" letterSpacing="2.2">
            CORTISOL
          </text>
          <text x="58" y="63" fill="#FACC15" fontFamily="Inter, system-ui, sans-serif" fontSize="29" fontWeight="800">
            {cortisolLevel}% ↑
          </text>
        </g>
      </svg>

      <StatBadge text="24 h · igual a estar ebrio" tone="yellow" top={1522} delay={-4} fontSize={46} />
    </div>
  );
};
