import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {Character} from '../../../shared/Character';
import {StatBadge} from '../../../shared/StatBadge';
import {bell, clamp01, seeded, TAU} from '../../../shared/anim';
import {RECOVERY_BEATS, SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.recovery;

const CLOCK_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

const SLEEP_CENTER_X = 304;
const SLEEP_CENTER_Y = 1170;
// "Las ondas del sueño profundo limpian tu cerebro." starts at local frame 283.
const WAVE_START = RECOVERY_BEATS.sleepWaves;
const CLOCK_RESET = RECOVERY_BEATS.sleepWaves;

const CLEAN_PARTICLES = Array.from({length: 28}, (_, index) => ({
  x: 122 + seeded(index * 3.71 + 1) * 478,
  y: 820 + seeded(index * 5.33 + 2) * 268,
  size: 5 + seeded(index * 7.13 + 3) * 7.5,
  phase: seeded(index * 2.93 + 4) * TAU,
  violet: index % 3 === 0,
  cleanAt: WAVE_START + 24 + (index / 27) * 236,
}));

const STARS = Array.from({length: 8}, (_, index) => ({
  x: 104 + seeded(index * 4.7 + 2) * 140,
  y: 646 + seeded(index * 6.1 + 5) * 152,
  r: 1.8 + seeded(index * 2.3 + 1) * 1.8,
  phase: seeded(index * 5.3 + 3) * TAU,
}));

export const Scene6Recovery: React.FC = () => {
  const frame = useCurrentFrame();

  // "apagas la luz": the lamp fades out on local frames 132-164.
  const lightOff = interpolate(
    frame,
    [RECOVERY_BEATS.lampOffStart, RECOVERY_BEATS.lampOffEnd],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const lampPower = 1 - lightOff;
  const clockKick = frame >= CLOCK_RESET ? Math.exp(-(frame - CLOCK_RESET) / 6) : 0;
  const isClockReset = frame >= CLOCK_RESET;
  const waveTime = frame - WAVE_START;
  const sleepProgress = interpolate(frame, [WAVE_START, 580], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const darkCircles = interpolate(frame, [40, 560], [0.95, 0.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // "duermes." is spoken around local frame 200.
  const isRecovered = frame >= RECOVERY_BEATS.asleep;
  const pull = bell(frame, RECOVERY_BEATS.lampPull, 11);
  const breath = Math.sin(frame / 36) * 2.2;
  const pulse = 0.5 + 0.5 * Math.sin(frame / 14);
  const warmWash = 0.35 + Math.sin(frame / 16) * 0.03;

  const resetRing =
    frame >= RECOVERY_BEATS.lampOffStart && frame < RECOVERY_BEATS.lampOffEnd + 14
      ? (frame - RECOVERY_BEATS.lampOffStart) * 5
      : null;

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#02080f'}}>
      <BackgroundScene variant="sleep" sceneDuration={SCENE_DURATION} idPrefix="s6-bg" grain={0.14} />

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
          fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
          fontSize: 25,
          fontWeight: 700,
          letterSpacing: 2.5,
          color: 'rgba(209, 250, 229, 0.86)',
          textShadow: '0 0 18px rgba(52, 211, 153, 0.4)',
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
              opacity: 0.4 + pulse * 0.6,
            }}
          />
          RECUPERACIÓN
        </span>
        <span style={{color: isRecovered ? '#86EFAC' : 'rgba(253, 186, 116, 0.92)'}}>
          {isRecovered ? 'SUEÑO PROFUNDO' : 'APAGANDO LA LUZ'}
        </span>
      </div>

      {/* Bedroom: window, bed base, pillow, nightstand and lamp */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 4}}
      >
        <defs>
          <linearGradient id="s6-wall-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#061722" />
            <stop offset="50%" stopColor="#06131D" />
            <stop offset="100%" stopColor="#030910" />
          </linearGradient>
          <linearGradient id="s6-sky" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#06163D" />
            <stop offset="60%" stopColor="#0E2A5C" />
            <stop offset="100%" stopColor="#123C62" />
          </linearGradient>
          <linearGradient id="s6-mattress" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2C5368" />
            <stop offset="55%" stopColor="#1A364B" />
            <stop offset="100%" stopColor="#0E2233" />
          </linearGradient>
          <linearGradient id="s6-pillow" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#F0F9FF" />
            <stop offset="55%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#7DA8C4" />
          </linearGradient>
          <linearGradient id="s6-frame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#172B3C" />
            <stop offset="100%" stopColor="#0A141F" />
          </linearGradient>
          <linearGradient id="s6-nightstand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B3042" />
            <stop offset="100%" stopColor="#0B1622" />
          </linearGradient>
          <linearGradient id="s6-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#264657" />
            <stop offset="100%" stopColor="#112633" />
          </linearGradient>
          <radialGradient id="s6-lamp-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.82" />
            <stop offset="45%" stopColor="#FDBA74" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FDBA74" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s6-warm-cone" cx="20%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FDBA74" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s6-window-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A7F3D0" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#A7F3D0" stopOpacity="0" />
          </radialGradient>
          <filter id="s6-soft-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
          <filter id="s6-soft-blur-8" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        <rect width="1080" height="1920" fill="url(#s6-wall-floor)" />
        {/* Floor */}
        <rect x="0" y="1580" width="1080" height="340" fill="#03070E" opacity="0.86" />
        <line x1="0" y1="1580" x2="1080" y2="1580" stroke="#86EFAC" strokeOpacity="0.12" strokeWidth="3" />
        <ellipse cx="500" cy="1638" rx="430" ry="38" fill="#000000" opacity="0.55" filter="url(#s6-soft-blur)" />

        {/* Calm night window */}
        <g transform={`translate(78 606) rotate(${Math.sin(frame / 100) * 0.25} 100 130)`}>
          <rect x="-10" y="-10" width="236" height="292" rx="28" fill="#07121E" stroke="#A7F3D0" strokeOpacity="0.2" strokeWidth="3" />
          <rect x="8" y="8" width="200" height="256" rx="16" fill="url(#s6-sky)" />
          <circle cx="108" cy="100" r="108" fill="url(#s6-window-glow)" opacity={0.7 + Math.sin(frame / 28) * 0.1} />
          <circle cx="108" cy="100" r="38" fill="#D1FAE5" />
          <circle cx="122" cy="90" r="34" fill="#0E2A5C" />
          {STARS.map((star, index) => (
            <circle
              key={index}
              cx={star.x + Math.sin(frame / 33 + index) * 2}
              cy={star.y + Math.cos(frame / 29 + index) * 2}
              r={star.r}
              fill="#ECFDF5"
              opacity={0.38 + 0.44 * (0.5 + 0.5 * Math.sin(frame / 13 + star.phase))}
            />
          ))}
          <path d="M 8 150 L 208 150 M 108 8 L 108 264" stroke="#07121E" strokeWidth="10" />
          <rect x="8" y="8" width="200" height="256" rx="16" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="3" />
          {/* Sheer curtain breathing gently */}
          <path
            d={`M -16 -6 C 26 22 ${22 + Math.sin(frame / 58) * 8} 230 -10 286 Z`}
            fill="#1C4054"
            opacity="0.8"
          />
          <path
            d={`M 232 -6 C 196 26 ${200 + Math.cos(frame / 54) * 7} 234 236 286 Z`}
            fill="#1C4054"
            opacity="0.8"
          />
          <path
            d={`M 18 6 C 42 24 ${38 + Math.sin(frame / 50) * 6} 230 18 268`}
            fill="none"
            stroke="#86EFAC"
            strokeWidth="3"
            opacity="0.16"
          />
        </g>

        {/* Warm pool of lamp light that disappears when the lamp is switched off */}
        <ellipse
          cx="470"
          cy="1120"
          rx="520"
          ry="440"
          fill="url(#s6-warm-cone)"
          opacity={lampPower * 0.9}
          filter="url(#s6-soft-blur)"
        />

        {/* Nightstand */}
        <rect x="902" y="1130" width="146" height="332" rx="20" fill="url(#s6-nightstand)" stroke="#A7F3D0" strokeOpacity="0.15" strokeWidth="3" />
        <rect x="892" y="1112" width="166" height="28" rx="12" fill="#22405A" />
        <rect x="920" y="1194" width="110" height="96" rx="12" fill="#0C1B28" stroke="#86EFAC" strokeOpacity="0.14" strokeWidth="2.5" />
        <rect x="920" y="1308" width="110" height="96" rx="12" fill="#0C1B28" stroke="#86EFAC" strokeOpacity="0.14" strokeWidth="2.5" />
        <circle cx="975" cy="1242" r="7" fill="#86EFAC" opacity="0.55" />
        <circle cx="975" cy="1356" r="7" fill="#86EFAC" opacity="0.4" />

        {/* Lamp */}
        <ellipse
          cx="975"
          cy="900"
          rx="230"
          ry="220"
          fill="url(#s6-lamp-halo)"
          opacity={lampPower * (0.86 + Math.sin(frame / 19) * 0.06)}
          filter="url(#s6-soft-blur)"
        />
        <ellipse cx="975" cy="1114" rx="56" ry="12" fill="#0A141F" />
        <rect x="970" y="944" width="10" height="174" rx="5" fill="#3C566B" />
        <path d="M 914 944 L 1036 944 L 1012 848 L 938 848 Z" fill="url(#s6-shade)" stroke="#86EFAC" strokeOpacity="0.24" strokeWidth="3" />
        <ellipse cx="975" cy="946" rx="61" ry="12" fill="#FDE68A" opacity={0.25 + lampPower * 0.7} />
        <ellipse cx="975" cy="948" rx="42" ry="9" fill="#FFF7D6" opacity={lampPower * 0.9 + 0.06} filter="url(#s6-soft-blur-8)" />
        {/* Pull cord */}
        <line x1="1016" y1="944" x2="1016" y2={1000 + pull * 12} stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="1016" cy={1006 + pull * 12} r="8" fill="none" stroke="#FDE68A" strokeWidth="3.5" opacity={0.9 - lightOff * 0.5} />
        {/* Switch click pulse */}
        {resetRing !== null && (
          <circle
            cx="1016"
            cy="1006"
            r={resetRing}
            fill="none"
            stroke="#FDE68A"
            strokeWidth={5 - resetRing * 0.08}
            opacity={Math.max(0, 1 - resetRing / 170) * 0.75}
          />
        )}

        {/* Bed: headboard, mattress, pillow, frame */}
        <rect x="56" y="960" width="62" height="640" rx="28" fill="url(#s6-frame)" stroke="#A7F3D0" strokeOpacity="0.2" strokeWidth="3" />
        <rect x="72" y="990" width="30" height="570" rx="14" fill="#0E1B29" opacity="0.8" />
        <rect x="86" y="1000" width="818" height="446" rx="52" fill="url(#s6-mattress)" stroke="#A7F3D0" strokeOpacity="0.2" strokeWidth="3" />
        <rect x="66" y="1424" width="850" height="92" rx="24" fill="url(#s6-frame)" stroke="#A7F3D0" strokeOpacity="0.16" strokeWidth="3" />
        <rect x="104" y="1510" width="34" height="96" rx="10" fill="#09111B" />
        <rect x="838" y="1510" width="34" height="96" rx="10" fill="#09111B" />
        <ellipse cx="513" cy="1582" rx="200" ry="22" fill="#4ADE80" opacity={0.06 + sleepProgress * 0.08} filter="url(#s6-soft-blur)" />

        {/* Pillow */}
        <g transform={`rotate(${-5 + Math.sin(frame / 80) * 0.4} 312 1214)`}>
          <rect x="126" y="1062" width="344" height="318" rx="112" fill="#02070D" opacity="0.55" filter="url(#s6-soft-blur-8)" />
          <rect x="120" y="1046" width="338" height="318" rx="106" fill="url(#s6-pillow)" />
          <path d="M 168 1092 C 238 1056 352 1058 418 1098" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" opacity="0.38" />
          <path d="M 154 1300 C 222 1338 362 1338 432 1292" fill="none" stroke="#4B7B97" strokeWidth="8" strokeLinecap="round" opacity="0.45" />
          <path d="M 192 1128 C 248 1106 340 1106 398 1130" fill="none" stroke="#6EA3BF" strokeWidth="5" strokeLinecap="round" opacity="0.32" />
        </g>
      </svg>

      {/* Character lying down, rotated onto the pillow */}
      <div
        style={{
          position: 'absolute',
          left: 220,
          top: 881.5,
          width: 500,
          height: 657,
          rotate: `${-90 + Math.sin(frame / 76) * 0.35}deg`,
          translate: `${Math.sin(frame / 34) * 1.6}px 0px`,
          transformOrigin: '50% 50%',
          zIndex: 8,
          filter: `saturate(${0.86 + sleepProgress * 0.12}) brightness(${0.84 + lampPower * 0.16})`,
        }}
      >
        <Character
          idPrefix="s6-char"
          expression={isRecovered ? 'recovered' : 'tired'}
          darkCircles={darkCircles}
          xrayMode="none"
          gaze="center"
        />
      </div>

      {/* Blanket draped over the body */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 10}}
      >
        <defs>
          <linearGradient id="s6-blanket" x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#0F5E63" />
            <stop offset="42%" stopColor="#0C4A52" />
            <stop offset="100%" stopColor="#0B2E3A" />
          </linearGradient>
          <linearGradient id="s6-blanket-hem" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#0F766E" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="s6-blanket-fold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#86EFAC" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0F766E" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={`M 446 ${1006 + breath * 0.5} C 540 ${974 + breath} 770 ${980 - breath * 0.4} 890 1016 L 892 1438 C 820 ${1468 + breath} 736 1454 664 ${1474 - breath * 0.5} C 592 ${1492 + breath} 522 1462 444 1478 Z`}
          fill="url(#s6-blanket)"
          stroke="#5EEAD4"
          strokeOpacity="0.24"
          strokeWidth="3.5"
        />
        {/* Top hem */}
        <path
          d={`M 446 ${1006 + breath * 0.5} C 540 ${974 + breath} 770 ${980 - breath * 0.4} 890 1016 L 886 1074 C 766 ${1040 - breath * 0.4} 548 ${1036 + breath} 452 1068 Z`}
          fill="url(#s6-blanket-hem)"
        />
        {/* Soft folds */}
        <path
          d={`M 520 ${1088 + breath * 0.4} C 510 1190 540 ${1310 - breath} 522 ${1440 + breath}`}
          fill="none"
          stroke="url(#s6-blanket-fold)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d={`M 666 ${1080 - breath * 0.3} C 690 1180 658 ${1300 + breath} 688 ${1448 - breath}`}
          fill="none"
          stroke="url(#s6-blanket-fold)"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d={`M 790 ${1080 - breath * 0.4} C 804 1190 782 ${1310 + breath} 806 ${1428 - breath}`}
          fill="none"
          stroke="url(#s6-blanket-fold)"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.65"
        />
        {/* Tiny embroidered sleep symbol on the blanket */}
        <g transform="translate(748 1168)" opacity="0.75">
          <path
            d="M 14 -22 A 22 22 0 1 0 14 22 A 17 17 0 1 1 14 -22 Z"
            fill="#A7F3D0"
          />
          <circle cx="22" cy="-8" r="3" fill="#A7F3D0" />
        </g>
      </svg>

      {/* Body scan light with green deep-sleep waves and cleaning particles */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 12, pointerEvents: 'none'}}
      >
        <defs>
          <filter id="s6-glow-green" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="s6-particle-blur" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <clipPath id="s6-wave-clip">
            <rect x="0" y="520" width="1080" height="1300" />
          </clipPath>
        </defs>

        {/* Warm lamp wash over the whole frame, dimming to deep blue once off */}
        <rect
          width="1080"
          height="1920"
          fill="#FDBA74"
          opacity={lampPower * 0.045}
        />

        {/* Green waves of deep sleep cleaning the brain */}
        <g clipPath="url(#s6-wave-clip)">
          {waveTime > 0 &&
            [0, 1, 2, 3, 4, 5, 6].map((ring) => {
              const radius = 92 + ((waveTime * 1.9 + ring * 88) % 600);
              const life = clamp01(1 - (radius - 92) / 600);
              if (life <= 0.01) {
                return null;
              }
              return (
                <g key={ring} opacity={life * life * (0.24 + sleepProgress * 0.34)}>
                  <circle
                    cx={SLEEP_CENTER_X}
                    cy={SLEEP_CENTER_Y}
                    r={radius}
                    fill="none"
                    stroke={ring % 2 === 0 ? '#4ADE80' : '#34D399'}
                    strokeWidth={5 * life + 1.2}
                    opacity="0.85"
                    filter="url(#s6-glow-green)"
                  />
                  <circle
                    cx={SLEEP_CENTER_X}
                    cy={SLEEP_CENTER_Y}
                    r={radius + 11}
                    fill="none"
                    stroke="#A7F3D0"
                    strokeWidth="1.8"
                    strokeDasharray="18 24"
                    strokeDashoffset={-waveTime * 1.2}
                    opacity="0.34"
                  />
                </g>
              );
            })}
        </g>
        {/* Soft sleeping brain glow */}
        <circle
          cx={SLEEP_CENTER_X}
          cy={SLEEP_CENTER_Y}
          r={120 + Math.sin(frame / 23) * 8}
          fill="#34D399"
          opacity={0.07 + sleepProgress * 0.11}
          filter="url(#s6-soft-blur-8)"
        />

        {/* Stress particles being dissolved one by one by the green waves */}
        {CLEAN_PARTICLES.map((particle, index) => {
          const remaining = clamp01((particle.cleanAt + 26 - frame) / 26);
          if (remaining <= 0.01) {
            return null;
          }
          const px = particle.x + Math.sin(frame / 21 + particle.phase) * 14;
          const py = particle.y + Math.cos(frame / 17 + particle.phase) * 10;
          const color = particle.violet ? '#A78BFA' : '#94A3B8';
          const cleaning = frame >= particle.cleanAt;
          const cleanAge = frame - particle.cleanAt;
          return (
            <g key={index}>
              <g opacity={remaining * (0.62 + 0.25 * Math.sin(frame / 9 + particle.phase))}>
                <circle
                  cx={px}
                  cy={py}
                  r={particle.size * 2.2}
                  fill={color}
                  opacity="0.32"
                  filter="url(#s6-particle-blur)"
                />
                <circle cx={px} cy={py} r={particle.size * remaining} fill={color} />
                <circle
                  cx={px - particle.size * 0.3}
                  cy={py - particle.size * 0.3}
                  r={particle.size * 0.32 * remaining}
                  fill="#E2E8F0"
                  opacity="0.7"
                />
                {/* Faint tether to the sleeper's head */}
                {index % 4 === 0 && (
                  <path
                    d={`M ${px} ${py} Q ${(px + SLEEP_CENTER_X) / 2} ${Math.min(py, SLEEP_CENTER_Y) - 38} ${SLEEP_CENTER_X} ${SLEEP_CENTER_Y - 30}`}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeDasharray="7 10"
                    opacity={remaining * 0.22}
                  />
                )}
              </g>
              {cleaning && cleanAge < 30 && (
                <g opacity={(1 - cleanAge / 30) * 0.95}>
                  <circle
                    cx={px}
                    cy={py}
                    r={particle.size + cleanAge * 1.7}
                    fill="none"
                    stroke="#4ADE80"
                    strokeWidth="3.5"
                  />
                  <path
                    d={`M ${px - 6} ${py} L ${px - 1} ${py + 5} L ${px + 8} ${py - 6}`}
                    fill="none"
                    stroke="#D1FAE5"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* Warm light overlay (fades out as the lamp switches off) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 14,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 90% 46%, rgba(253, 186, 116, 0.34) 0%, rgba(251, 146, 60, 0.09) 36%, rgba(0, 0, 0, 0) 62%)',
          opacity: lampPower * warmWash * 2.4,
          mixBlendMode: 'screen',
        }}
      />

      {/* Wall clock: 72 H -> 00:00 */}
      <div
        style={{
          position: 'absolute',
          top: 588,
          left: 306,
          width: 468,
          height: 156,
          borderRadius: 28,
          background: 'linear-gradient(180deg, #0D1822 0%, #07101A 100%)',
          border: `2px solid ${isClockReset ? 'rgba(74, 222, 128, 0.55)' : 'rgba(248, 113, 113, 0.5)'}`,
          boxShadow: isClockReset
            ? `0 22px 54px rgba(0, 0, 0, 0.55), 0 0 ${30 + clockKick * 50}px rgba(74, 222, 128, ${0.22 + clockKick * 0.35}), inset 0 0 30px rgba(74, 222, 128, 0.08)`
            : '0 22px 54px rgba(0, 0, 0, 0.55), 0 0 34px rgba(239, 68, 68, 0.22), inset 0 0 30px rgba(239, 68, 68, 0.1)',
          zIndex: 26,
          overflow: 'hidden',
          rotate: `${Math.sin(frame / 48) * 0.35}deg`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 13,
            left: 26,
            right: 26,
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: CLOCK_FONT,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 3,
            color: isClockReset ? 'rgba(167, 243, 208, 0.7)' : 'rgba(254, 202, 202, 0.68)',
          }}
        >
          <span>RELOJ BIOLÓGICO</span>
          <span>{isClockReset ? 'SINCRONIZADO' : '72 H'}</span>
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: 18,
            fontFamily: CLOCK_FONT,
            fontSize: 108,
            fontWeight: 800,
            letterSpacing: -2,
            lineHeight: 1,
            color: isClockReset ? '#4ADE80' : '#F87171',
            textShadow: isClockReset
              ? '0 0 26px rgba(74, 222, 128, 0.65), 0 0 64px rgba(52, 211, 153, 0.28)'
              : '0 0 26px rgba(248, 113, 113, 0.6), 0 0 64px rgba(239, 68, 68, 0.25)',
            scale: 1 + clockKick * 0.14,
            translate: `0px ${Math.sin(frame / 19) * 1.2}px`,
            whiteSpace: 'nowrap',
          }}
        >
          {isClockReset ? '00:00' : '72 H'}
        </div>
      </div>

      <StatBadge text="Sueño profundo activado" tone="green" top={1522} startAt={WAVE_START} delay={0} fontSize={46} />
    </div>
  );
};
