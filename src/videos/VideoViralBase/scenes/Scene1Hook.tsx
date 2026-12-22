import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {Character} from '../../../shared/Character';
import {StatBadge} from '../../../shared/StatBadge';
import {bell, clamp01, seeded} from '../../../shared/anim';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.hook;

const CLOCK_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

const CLOCK_CHANGES = [0, 112, 211];
const CLOCK_VALUES = ['24 H', '48 H', '72 H'] as const;

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const clockIndex = frame >= CLOCK_CHANGES[2] ? 2 : frame >= CLOCK_CHANGES[1] ? 1 : 0;
  const clockText = CLOCK_VALUES[clockIndex];
  const sinceChange = frame - CLOCK_CHANGES[clockIndex];
  const changeKick = Math.exp(-sinceChange / 5.5);
  const recentChange = bell(frame, CLOCK_CHANGES[1], 26) + bell(frame, CLOCK_CHANGES[2], 34);

  // The whole room starts shaking harder as the sleep debt grows.
  const shake = interpolate(frame, [0, 90, 260, SCENE_DURATION], [4, 6, 12, 21], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shakeX = Math.sin(frame * 2.35) * shake + Math.sin(frame * 5.1 + 0.7) * shake * 0.35;
  const shakeY = Math.cos(frame * 2.8 + 0.4) * shake * 0.55 + Math.sin(frame * 6.3) * shake * 0.25;
  const clockJitterX = Math.sin(frame * 3.7) * (1.2 + recentChange * 6);
  const clockJitterY = Math.cos(frame * 4.1) * (0.8 + recentChange * 4);

  const darkCircles = interpolate(frame, [0, 50, SCENE_DURATION - 20], [0.08, 0.16, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const redPulse = 0.5 + 0.5 * Math.sin(frame / 7.5);
  const clockGlow = 0.55 + redPulse * 0.3 + recentChange * 0.4;
  const cameraScale = interpolate(frame, [0, 40, SCENE_DURATION], [1.035, 1, 1.025], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Beat 2 ("Tu cuerpo empieza a cobrar la factura." at local frame 310): escalate warning state.
  const billingBeat = clamp01((frame - 310) / 28);

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#05050c'}}>
      <BackgroundScene variant="room" sceneDuration={SCENE_DURATION} idPrefix="s1-bg" grain={0.17} />

      {/* Virtual camera shake */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          translate: `${shakeX}px ${shakeY}px`,
          scale: cameraScale,
        }}
      >
        {/* Bedroom set */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{position: 'absolute', inset: 0}}
        >
          <defs>
            <linearGradient id="s1-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#20121f" />
              <stop offset="100%" stopColor="#08060e" />
            </linearGradient>
            <linearGradient id="s1-sky" x1="0" y1="0" x2="0.6" y2="1">
              <stop offset="0%" stopColor="#0B1B4A" />
              <stop offset="55%" stopColor="#1B2A6B" />
              <stop offset="100%" stopColor="#3A1D58" />
            </linearGradient>
            <radialGradient id="s1-moon-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="s1-moonbeam" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#BFDBFE" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#BFDBFE" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="s1-lamp-glow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="s1-clock-panel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B0A10" />
              <stop offset="55%" stopColor="#11070B" />
              <stop offset="100%" stopColor="#070407" />
            </linearGradient>
            <pattern id="s1-scanlines" width="8" height="8" patternUnits="userSpaceOnUse">
              <rect width="8" height="3" fill="#000000" opacity="0.28" />
            </pattern>
            <filter id="s1-red-glow" x="-50%" y="-80%" width="200%" height="260%">
              <feGaussianBlur stdDeviation="16" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="s1-soft" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="24" />
            </filter>
          </defs>

          {/* Back wall panels and floor */}
          {Array.from({length: 9}, (_, index) => (
            <line
              key={index}
              x1={60 + index * 120}
              y1="500"
              x2={60 + index * 120}
              y2="1635"
              stroke="#FFFFFF"
              strokeOpacity="0.04"
              strokeWidth="3"
            />
          ))}
          <rect x="0" y="1625" width="1080" height="295" fill="url(#s1-floor)" />
          <line x1="0" y1="1625" x2="1080" y2="1625" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="3" />
          <ellipse cx="540" cy="1690" rx="430" ry="86" fill="#000000" opacity="0.45" />
          <ellipse cx="540" cy="1680" rx="370" ry="62" fill="#7C3AED" opacity="0.12" filter="url(#s1-soft)" />

          {/* Window with a sleepless moon */}
          <g transform={`translate(56 602) rotate(${-0.6 + Math.sin(frame / 90) * 0.3} 100 140)`}>
            <rect x="-10" y="-10" width="220" height="292" rx="28" fill="#0D0B16" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="3" />
            <rect x="10" y="10" width="180" height="252" rx="18" fill="url(#s1-sky)" />
            <circle cx="104" cy="94" r={88 + Math.sin(frame / 24) * 4} fill="url(#s1-moon-glow)" />
            <circle cx="104" cy="94" r="43" fill="#FEF3C7" />
            <circle cx="118" cy="84" r="38" fill="#1B2A6B" />
            <circle cx="60" cy="52" r="3.5" fill="#FFFFFF" opacity={0.45 + 0.35 * Math.sin(frame / 11)} />
            <circle cx="152" cy="58" r="2.8" fill="#FFFFFF" opacity={0.4 + 0.4 * Math.sin(frame / 14 + 2)} />
            <circle cx="148" cy="160" r="3.2" fill="#FFFFFF" opacity={0.5 + 0.4 * Math.sin(frame / 9 + 4)} />
            <circle cx="54" cy="176" r="2.4" fill="#FFFFFF" opacity={0.35 + 0.3 * Math.sin(frame / 13 + 1)} />
            <path d="M 10 148 L 190 148 M 100 10 L 100 262" stroke="#0D0B16" strokeWidth="10" />
            <rect x="10" y="10" width="180" height="252" rx="18" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="3" />
            <path d="M -6 -4 C 30 22 26 244 -4 288 Z" fill="#2D1630" opacity="0.85" />
            <path d="M 204 -4 C 172 24 178 242 208 288 Z" fill="#2D1630" opacity="0.85" />
          </g>
          {/* Moonbeam falling toward the bed */}
          <polygon
            points="90,900 300,880 760,1640 260,1640"
            fill="url(#s1-moonbeam)"
            opacity={0.65 + Math.sin(frame / 34) * 0.12}
          />

          {/* Right shelf with books and plant */}
          <g transform={`translate(868 640) rotate(${Math.sin(frame / 110) * 0.4})`}>
            <rect x="0" y="240" width="158" height="18" rx="9" fill="#23131F" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="2" />
            <rect x="20" y="158" width="24" height="82" rx="5" fill="#F87171" />
            <rect x="48" y="184" width="22" height="56" rx="5" fill="#FACC15" />
            <rect x="74" y="146" width="28" height="94" rx="5" fill="#60A5FA" />
            <rect x="106" y="194" width="30" height="46" rx="5" fill="#FB923C" transform="rotate(-8 121 217)" />
            {/* Plant */}
            <rect x="42" y="102" width="42" height="46" rx="10" fill="#7C2D12" />
            <path
              d={`M 63 104 C 44 78 ${48 + Math.sin(frame / 50) * 4} 56 60 42 C 68 66 74 80 68 104 Z`}
              fill="#34D399"
            />
            <path
              d={`M 66 104 C 86 82 ${84 + Math.cos(frame / 46) * 5} 62 84 52 C 82 74 76 90 68 104 Z`}
              fill="#10B981"
            />
            <path d="M 64 104 C 62 78 68 64 70 48" fill="none" stroke="#A7F3D0" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          </g>

          {/* Floor lamp on the right */}
          <g>
            <ellipse cx="916" cy="990" rx="150" ry="170" fill="url(#s1-lamp-glow)" opacity={0.5 + Math.sin(frame / 21) * 0.08} filter="url(#s1-soft)" />
            <path d="M 880 1050 L 952 1050 L 936 928 L 896 928 Z" fill="#FDE68A" opacity="0.92" />
            <path d="M 890 928 L 942 928 L 930 900 L 902 900 Z" fill="#B45309" />
            <rect x="911" y="1050" width="10" height="570" rx="5" fill="#3B2A3D" />
            <ellipse cx="916" cy="1624" rx="62" ry="14" fill="#1F1728" />
            <ellipse cx="916" cy="1054" rx="36" ry="8" fill="#FFF7D6" opacity="0.75" />
          </g>

          {/* Pulsing red emergency light behind the clock */}
          <ellipse
            cx="540"
            cy="648"
            rx={480 + redPulse * 40}
            ry={300 + redPulse * 26}
            fill="#EF4444"
            opacity={0.13 + redPulse * 0.1 + recentChange * 0.12}
            filter="url(#s1-soft)"
          />
        </svg>

        {/* Digital wall clock: 24 H -> 48 H -> 72 H */}
        <div
          style={{
            position: 'absolute',
            top: 548,
            left: 190,
            width: 700,
            height: 196,
            translate: `${clockJitterX}px ${clockJitterY}px`,
            rotate: `${Math.sin(frame * 1.9) * (0.4 + recentChange * 1.3)}deg`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 30,
              background: 'linear-gradient(180deg, #1B0A10 0%, #11070B 55%, #070407 100%)',
              border: `2.5px solid rgba(248, 113, 113, ${0.45 + recentChange * 0.5})`,
              boxShadow: `0 28px 70px rgba(0, 0, 0, 0.6), 0 0 ${50 + clockGlow * 60}px rgba(239, 68, 68, ${clockGlow}), inset 0 0 40px rgba(239, 68, 68, 0.22)`,
              overflow: 'hidden',
            }}
          >
            <svg width="100%" height="100%" viewBox="0 0 700 196" style={{position: 'absolute', inset: 0}}>
              <defs>
                <pattern id="s1-panel-scan" width="8" height="8" patternUnits="userSpaceOnUse">
                  <rect width="8" height="3" fill="#000000" opacity="0.3" />
                </pattern>
              </defs>
              <rect width="700" height="196" fill="url(#s1-panel-scan)" opacity="0.65" />
              {/* Corner brackets */}
              <path d="M 20 42 L 20 20 L 42 20 M 658 20 L 680 20 L 680 42 M 20 154 L 20 176 L 42 176 M 658 176 L 680 176 L 680 154" fill="none" stroke="#F87171" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
            </svg>
            <div
              style={{
                position: 'absolute',
                top: 22,
                left: 42,
                fontFamily: CLOCK_FONT,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 4,
                color: billingBeat > 0.5 ? '#FCA5A5' : 'rgba(254, 202, 202, 0.68)',
              }}
            >
              {billingBeat > 0.5 ? 'ALERTA · DÉFICIT CRÍTICO' : 'TIEMPO SIN DORMIR'}
            </div>
            <div
              style={{
                position: 'absolute',
                top: 19,
                right: 44,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: CLOCK_FONT,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 3,
                color: '#FCA5A5',
              }}
            >
              <span
                style={{
                  width: 13,
                  height: 13,
                  borderRadius: '50%',
                  background: '#F87171',
                  opacity: 0.4 + redPulse * 0.6,
                  boxShadow: '0 0 14px #EF4444',
                }}
              />
              REC
            </div>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                paddingTop: 12,
                fontFamily: CLOCK_FONT,
                fontSize: 152,
                fontWeight: 800,
                letterSpacing: -4,
                lineHeight: 1,
                color: clockIndex === 2 ? '#FF5A5A' : '#FF4747',
                textShadow: `0 0 ${26 + changeKick * 40}px rgba(239, 68, 68, 0.9), 0 0 80px rgba(239, 68, 68, 0.5), 4px 0 0 rgba(255, 255, 255, 0.08)`,
                scale: 1 + changeKick * 0.14,
                translate: `0px ${Math.sin(frame * 1.4) * 1.5}px`,
                whiteSpace: 'nowrap',
              }}
            >
              {clockText}
            </div>
            {/* Moving glitch strip */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: (frame * 5.3) % 210 - 20,
                height: 5,
                background: 'rgba(255,255,255,0.16)',
                opacity: 0.4 + recentChange * 0.6,
              }}
            />
          </div>
        </div>

        {/* Tired test subject in his bedroom */}
        <div
          style={{
            position: 'absolute',
            left: 160,
            top: 700,
            width: 760,
            height: 999,
            rotate: `${Math.sin(frame / 42) * 0.7 + Math.sin(frame * 3.1) * shake * 0.025}deg`,
          }}
        >
          <Character
            idPrefix="s1-char"
            expression={frame >= 380 ? 'zombie' : frame >= 100 ? 'tired' : 'neutral'}
            darkCircles={darkCircles}
            xrayMode="none"
            gaze="up"
          />
        </div>

        {/* Stress speed lines creeping in from the frame edges */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{position: 'absolute', inset: 0, opacity: interpolate(frame, [0, SCENE_DURATION], [0.15, 0.55], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}
        >
          {Array.from({length: 16}, (_, index) => {
            const side = index % 2 === 0 ? -1 : 1;
            const y = 580 + seeded(index * 3.1) * 1050;
            const length = 40 + seeded(index * 8.7 + 2) * 110;
            const speed = 0.02 + seeded(index * 1.9 + 3) * 0.03;
            const drift = ((frame * speed + seeded(index * 5.3)) % 1) * length;
            const x = side === -1 ? 34 + drift : 1046 - drift;
            return (
              <line
                key={index}
                x1={x}
                y1={y}
                x2={x - side * length}
                y2={y}
                stroke="#FCA5A5"
                strokeWidth={2 + (index % 3)}
                opacity={0.35}
              />
            );
          })}
        </svg>
      </div>

      {/* Red escalation vignette on "Tu cuerpo empieza a cobrar la factura" */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(239, 68, 68, 0) 42%, rgba(185, 28, 28, 0.42) 100%)',
          opacity: billingBeat * (0.45 + redPulse * 0.45),
          pointerEvents: 'none',
          zIndex: 40,
        }}
      />

      {/* Floating red badge, already on screen at frame 0 */}
      <StatBadge text="0 horas de sueño" tone="red" top={1528} delay={-14} fontSize={50} />
    </div>
  );
};
