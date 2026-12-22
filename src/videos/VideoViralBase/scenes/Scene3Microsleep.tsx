import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {Character} from '../../../shared/Character';
import {StatBadge} from '../../../shared/StatBadge';
import {bell, clamp01} from '../../../shared/anim';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.microsleep;

type MicroSleep = {
  readonly start: number;
  readonly end: number;
};

/**
 * Synced to the narration (scene starts at 21.600 s):
 *  - "Llegan los micro-sueños: tres segundos..." → local 307-419
 *  - "que tu cerebro se apaga." → local 474-598
 *  - "recuerdos que ni recuerdas." → local 696-851 (after "Parpadeas y pierdes")
 */
const MICRO_SLEEPS: readonly MicroSleep[] = [
  {start: 315, end: 465},
  {start: 490, end: 588},
  {start: 696, end: 824},
];

const HEAD_X = 396;
const HEAD_Y = 842;

const EEG_X = Array.from({length: 59}, (_, index) => 80 + index * 16);

export const Scene3Microsleep: React.FC = () => {
  const frame = useCurrentFrame();

  let isMicro = false;
  let droop = 0;
  let activeMicro: MicroSleep = MICRO_SLEEPS[0];
  for (const micro of MICRO_SLEEPS) {
    if (frame >= micro.start && frame < micro.end) {
      isMicro = true;
      activeMicro = micro;
    }
    if (frame >= micro.start && frame <= micro.end + 6) {
      const down = interpolate(frame, [micro.start, micro.start + 7], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const up = interpolate(frame, [micro.end, micro.end + 6], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      droop = Math.max(droop, Math.min(down, up));
    }
  }

  const microRemaining = isMicro ? Math.max(1, Math.ceil((activeMicro.end - frame) / 60)) : 0;
  const screenBrightness = 1 - 0.74 * droop;
  const brainPower = 1 - 0.86 * droop;
  const darkCircles = interpolate(frame, [0, SCENE_DURATION], [0.72, 0.95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const awakeTremor = isMicro ? 0 : Math.sin(frame * 0.83) * 0.3;
  const charX = -26 * droop;
  const charY = 20 * droop;
  const charRotate = 5.2 * droop + Math.sin(frame / 48) * 0.5 + awakeTremor;

  const eegAmp = isMicro ? 1.1 + (1 - droop) * 2.2 : 15 + Math.sin(frame / 8) * 3.5;
  const eegPath = EEG_X.map((x, index) => {
    const primary = Math.sin(x * 0.056 + frame * 0.27) * eegAmp * 0.64;
    const secondary = Math.sin(x * 0.127 - frame * 0.36) * eegAmp * 0.36;
    const y = 602 + primary + secondary;
    return `${index === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`;
  }).join(' ');

  const screenFlicker = isMicro ? 0.86 + Math.sin(frame * 1.7) * 0.05 : 0.96 + Math.sin(frame / 5) * 0.04;
  const pulse = 0.5 + 0.5 * Math.sin(frame / 9);
  // Beat 1 warning ("desconectarse sin avisar"): signal turns unstable before micro-sleeps.
  const unstableSignal = frame >= 160 && frame < 315;
  // Beat 3 ("Parpadeas y pierdes recuerdos que ni recuerdas"): explicit blink + dissolving memory fragments.
  const blinkFlash = bell(frame, 608, 12);
  const memoryLossProgress = clamp01((frame - 660) / 170);

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#06060f'}}>
      <BackgroundScene variant="screen" sceneDuration={SCENE_DURATION} idPrefix="s3-bg" grain={0.16} />

      {/* Blue monitor glow spilling across the scene */}
      <div
        style={{
          position: 'absolute',
          left: 360,
          top: 720,
          width: 760,
          height: 760,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(96, 165, 250, 0.34) 0%, rgba(59, 130, 246, 0.1) 46%, rgba(0, 0, 0, 0) 72%)',
          opacity: 0.45 + (1 - droop) * 0.45 + pulse * 0.06,
          scale: 0.95 + (1 - droop) * 0.06,
          zIndex: 3,
        }}
      />

      {/* Header telemetry */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          top: 544,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
          fontSize: 25,
          fontWeight: 700,
          letterSpacing: 2.6,
          color: isMicro ? 'rgba(147, 197, 253, 0.82)' : 'rgba(219, 234, 254, 0.86)',
          textShadow: '0 0 18px rgba(96, 165, 250, 0.45)',
          zIndex: 24,
        }}
      >
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 13,
              height: 13,
              borderRadius: '50%',
              background: isMicro ? '#1D4ED8' : '#60A5FA',
              boxShadow: isMicro ? '0 0 10px #1E3A8A' : '0 0 16px #60A5FA',
              opacity: 0.45 + pulse * 0.55,
            }}
          />
          ACTIVIDAD CEREBRAL
        </span>
        <span style={{color: isMicro ? '#93C5FD' : unstableSignal ? '#FBBF24' : 'rgba(191, 219, 254, 0.75)'}}>
          {isMicro ? 'APAGÓN NEURAL · 3 S' : memoryLossProgress > 0.15 ? 'PÉRDIDA DE MEMORIA' : unstableSignal ? 'SEÑAL INESTABLE' : 'FASE 48 H'}
        </span>
      </div>

      {/* Character fighting to stay awake */}
      <div
        style={{
          position: 'absolute',
          left: 36,
          top: 646,
          width: 720,
          height: 947,
          translate: `${charX}px ${charY}px`,
          rotate: `${charRotate}deg`,
          transformOrigin: '50% 82%',
          filter: `brightness(${0.82 + (1 - droop) * 0.18})`,
          zIndex: 5,
        }}
      >
        <Character
          idPrefix="s3-char"
          expression={isMicro ? 'zombie' : 'tired'}
          darkCircles={darkCircles}
          xrayMode="brain"
          brainPower={brainPower}
          gaze="screen"
        />
      </div>

      {/* Desk, keyboard and a hopeful mug of coffee */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 12}}
      >
        <defs>
          <linearGradient id="s3-desk-top" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1C1326" />
            <stop offset="48%" stopColor="#2A1D38" />
            <stop offset="100%" stopColor="#15101F" />
          </linearGradient>
          <linearGradient id="s3-desk-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#160F21" />
            <stop offset="100%" stopColor="#09070F" />
          </linearGradient>
          <linearGradient id="s3-screen-spill" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Monitor stand */}
        <rect x="794" y="1204" width="36" height="148" rx="10" fill="#0B1020" />
        <rect x="801" y="1210" width="8" height="130" rx="4" fill="#1E293B" opacity="0.8" />
        <ellipse cx="812" cy="1352" rx="108" ry="20" fill="#0A0F1E" />
        <ellipse cx="812" cy="1347" rx="98" ry="15" fill="#151D35" stroke="#2B3A5E" strokeWidth="2" />

        {/* Tabletop */}
        <polygon points="452,1368 1080,1348 1080,1512 438,1518" fill="url(#s3-desk-top)" />
        <polygon points="452,1368 1080,1348 1080,1358 451,1379" fill="#FFFFFF" opacity="0.08" />
        <polygon points="438,1518 1080,1512 1080,1920 420,1920" fill="url(#s3-desk-front)" />
        <line x1="436" y1="1518" x2="1080" y2="1512" stroke="#60A5FA" strokeOpacity="0.18" strokeWidth="3" />

        {/* Blue light from the screen falling on the desk */}
        <polygon
          points="606,1000 1010,1000 1080,1510 476,1512"
          fill="url(#s3-screen-spill)"
          opacity={0.12 + (1 - droop) * 0.28}
        />

        {/* Keyboard */}
        <g>
          <polygon points="608,1398 1014,1382 988,1468 580,1482" fill="#0D1427" stroke="#334155" strokeWidth="3" />
          {[0, 1, 2, 3].map((row) => {
            const t = (row + 1) / 5;
            const yL = 1398 + (1482 - 1398) * t;
            const yR = 1382 + (1468 - 1382) * t;
            return (
              <line
                key={`row-${row}`}
                x1={608 + (580 - 608) * t}
                y1={yL}
                x2={1014 + (988 - 1014) * t}
                y2={yR}
                stroke="#334155"
                strokeWidth="2.5"
                opacity="0.75"
              />
            );
          })}
          {Array.from({length: 11}, (_, column) => {
            const t = (column + 0.5) / 11;
            return (
              <line
                key={`col-${column}`}
                x1={608 + (1014 - 608) * t}
                y1={1398 + (1382 - 1398) * t}
                x2={580 + (988 - 580) * t}
                y2={1482 + (1468 - 1482) * t}
                stroke="#334155"
                strokeWidth="2"
                opacity="0.55"
              />
            );
          })}
          {/* Backlight under the keys */}
          <polygon
            points="618,1406 1002,1391 996,1406 612,1421"
            fill="#60A5FA"
            opacity={0.12 + (1 - droop) * 0.2}
          />
        </g>

        {/* Coffee mug */}
        <g transform="translate(552 1338)">
          <path
            d={`M 40 22 C 78 18 ${78 + Math.sin(frame / 22) * 4} 62 42 60`}
            fill="none"
            stroke="#FB923C"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <rect x="0" y="0" width="44" height="58" rx="11" fill="#EA580C" />
          <rect x="4" y="4" width="12" height="46" rx="6" fill="#FDBA74" opacity="0.5" />
          <ellipse cx="22" cy="4" rx="22" ry="8" fill="#431407" />
          <ellipse cx="22" cy="4" rx="17" ry="5" fill="#78350F" />
          {[0, 1, 2].map((index) => {
            const rise = (frame * 1.1 + index * 32) % 58;
            return (
              <path
                key={index}
                d={`M ${14 + index * 8} ${-6 - rise} C ${4 + index * 8} ${-18 - rise} ${26 + index * 8} ${-28 - rise} ${16 + index * 8} ${-42 - rise}`}
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="5"
                strokeLinecap="round"
                opacity={(1 - rise / 58) * 0.48}
              />
            );
          })}
        </g>
      </svg>

      {/* The screen he is desperately trying to read */}
      <div
        style={{
          position: 'absolute',
          left: 606,
          top: 862,
          width: 404,
          height: 348,
          borderRadius: 26,
          background: '#070B17',
          border: '3px solid #283658',
          boxShadow: `0 26px 62px rgba(0, 0, 0, 0.65), 0 0 ${70 * screenBrightness}px rgba(96, 165, 250, ${0.48 * screenBrightness}), inset 0 0 0 10px #0B1020`,
          rotate: `${1.1 + Math.sin(frame / 52) * 0.35}deg`,
          zIndex: 15,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 14,
            borderRadius: 14,
            overflow: 'hidden',
            filter: `brightness(${screenBrightness * screenFlicker}) saturate(${0.55 + (1 - droop) * 0.45})`,
          }}
        >
          <svg width="100%" height="100%" viewBox="0 0 370 314" preserveAspectRatio="none" style={{display: 'block'}}>
            <defs>
              <linearGradient id="s3-screen-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0E2B58" />
                <stop offset="52%" stopColor="#112552" />
                <stop offset="100%" stopColor="#1E1B4B" />
              </linearGradient>
              <pattern id="s3-screen-scan" width="6" height="6" patternUnits="userSpaceOnUse">
                <rect width="6" height="2" fill="#000000" opacity="0.22" />
              </pattern>
            </defs>
            <rect width="370" height="314" fill="url(#s3-screen-bg)" />
            {/* Browser-style title bar */}
            <rect width="370" height="38" fill="#08152F" opacity="0.92" />
            <circle cx="20" cy="19" r="5" fill="#F87171" />
            <circle cx="38" cy="19" r="5" fill="#FACC15" />
            <circle cx="56" cy="19" r="5" fill="#4ADE80" />
            <text x="76" y="24" fill="#93C5FD" fontFamily="Inter, system-ui, sans-serif" fontSize="13" fontWeight="600">
              informe_final.doc
            </text>
            {/* Document */}
            <rect x="18" y="54" width="334" height="242" rx="12" fill="#07162F" opacity="0.64" />
            <rect x="34" y="72" width="148" height="14" rx="4" fill="#60A5FA" opacity="0.9" />
            <rect x="194" y="72" width="46" height="14" rx="4" fill="#FACC15" opacity="0.72" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((line) => {
              const widths = [250, 286, 214, 272, 180, 254, 232, 142, 196];
              const x = 34;
              const y = 104 + line * 18;
              const highlighted = line === 3;
              return (
                <g key={line}>
                  {highlighted && (
                    <rect
                      x="28"
                      y={y - 4 + Math.sin(frame / 18) * 1.2}
                      width={widths[line] + 20}
                      height="16"
                      rx="4"
                      fill="#2563EB"
                      opacity={0.3 + pulse * 0.14}
                    />
                  )}
                  <rect
                    x={x}
                    y={y}
                    width={widths[line]}
                    height="8"
                    rx="4"
                    fill={highlighted ? '#DBEAFE' : '#93C5FD'}
                    opacity={highlighted ? 0.95 : 0.42 + (line % 3) * 0.08}
                  />
                </g>
              );
            })}
            {/* Live cursor */}
            <rect
              x={250 + ((frame * 1.3) % 56)}
              y="235"
              width="3"
              height="15"
              fill="#FFFFFF"
              opacity={Math.floor(frame / 16) % 2 === 0 ? 1 : 0.12}
            />
            {/* Mini chart */}
            <g transform="translate(34 258)">
              {[18, 28, 22, 38, 46, 58, 66].map((height, index) => (
                <rect
                  key={index}
                  x={index * 20}
                  y={62 - height}
                  width="11"
                  height={height}
                  rx="3"
                  fill={index === 5 ? '#FBBF24' : '#38BDF8'}
                  opacity={0.55 + 0.32 * (0.5 + 0.5 * Math.sin(frame / 11 + index))}
                />
              ))}
            </g>
            <rect width="370" height="314" fill="url(#s3-screen-scan)" opacity="0.7" />
          </svg>
        </div>

        {/* Micro-sleep screen takeover */}
        <div
          style={{
            position: 'absolute',
            inset: 14,
            borderRadius: 14,
            background: 'radial-gradient(circle at 50% 44%, rgba(30, 58, 138, 0.92) 0%, rgba(2, 8, 30, 0.97) 72%)',
            opacity: Math.min(1, droop * 1.25),
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              fontSize: 19,
              fontWeight: 800,
              letterSpacing: 4,
              color: '#93C5FD',
              translate: `${Math.sin(frame * 1.9) * 5}px 0px`,
              opacity: 0.85,
            }}
          >
            DESCONEXIÓN
          </div>
          <div
            style={{
              fontSize: 43,
              fontWeight: 900,
              letterSpacing: -1.2,
              color: '#DBEAFE',
              textShadow: '0 0 26px rgba(59, 130, 246, 0.9)',
              translate: `${Math.sin(frame * 2.3) * 3}px 0px`,
            }}
          >
            MICRO-SUEÑO
          </div>
          <div
            style={{
              fontFamily: '"JetBrains Mono", Consolas, monospace',
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1,
              color: '#60A5FA',
              textShadow: '0 0 28px rgba(37, 99, 235, 0.8)',
            }}
          >
            00:0{microRemaining}
          </div>
          {/* Interference bars */}
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 30 + index * 90 + Math.sin(frame * 0.9 + index) * 18,
                height: 4 + index * 2,
                background: 'rgba(147, 197, 253, 0.32)',
                translate: `${Math.sin(frame * 1.4 + index * 2) * 24}px 0px`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Brain activity trace + blue shutdown waves */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 18, pointerEvents: 'none'}}
      >
        <defs>
          <filter id="s3-glow-blue" x="-30%" y="-200%" width="160%" height="500%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="s3-wave-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        {/* EEG line: energetic while awake, almost flat and dark blue during micro-sleep */}
        <path
          d={eegPath}
          fill="none"
          stroke={isMicro ? '#1D4ED8' : '#60A5FA'}
          strokeWidth={isMicro ? 4 : 5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={isMicro ? 0.72 : 0.9}
          filter="url(#s3-glow-blue)"
        />
        <circle
          cx={912 + Math.sin(frame / 14) * 3}
          cy="602"
          r="6"
          fill={isMicro ? '#1E3A8A' : '#DBEAFE'}
          opacity={0.6 + pulse * 0.4}
        />

        {/* Dark blue power-down glow over the brain */}
        <circle
          cx={HEAD_X}
          cy={HEAD_Y}
          r={162 + Math.sin(frame / 12) * 8}
          fill="#0B1F5E"
          opacity={0.44 * droop}
          filter="url(#s3-wave-blur)"
        />

        {/* Expanding shutdown waves from the brain */}
        {MICRO_SLEEPS.map((micro, microIndex) => {
          if (frame < micro.start || frame > micro.end + 40) {
            return null;
          }
          const t = frame - micro.start;
          return (
            <g key={microIndex} opacity={Math.min(1, droop * 1.25)}>
              {[0, 1, 2, 3, 4].map((ring) => {
                const radius = 128 + ((t * 2.7 + ring * 82) % 420);
                const life = 1 - (radius - 128) / 420;
                return (
                  <g key={ring} opacity={Math.max(0, life)}>
                    <circle
                      cx={HEAD_X}
                      cy={HEAD_Y}
                      r={radius}
                      fill="none"
                      stroke="#1D4ED8"
                      strokeWidth="11"
                      opacity="0.55"
                      filter="url(#s3-glow-blue)"
                    />
                    <circle
                      cx={HEAD_X}
                      cy={HEAD_Y}
                      r={radius}
                      fill="none"
                      stroke="#93C5FD"
                      strokeWidth="2.2"
                      opacity="0.42"
                      strokeDasharray="34 18"
                      strokeDashoffset={-frame * 1.2}
                    />
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Beat 3 ("Parpadeas y pierdes recuerdos que ni recuerdas"): fading memory blocks */}
        {memoryLossProgress > 0 &&
          [
            {dx: -165, dy: -135, label: 'MEMORIA -1', delay: 0},
            {dx: -95, dy: -205, label: 'DATO PERDIDO', delay: 0.2},
            {dx: 85, dy: -185, label: 'RECUERDO', delay: 0.38},
            {dx: 145, dy: -110, label: '00:03 BORRADO', delay: 0.56},
          ].map((frag, index) => {
            const localT = clamp01((memoryLossProgress - frag.delay) / 0.42);
            const fadeOut = localT * (1 - clamp01((localT - 0.55) / 0.45));
            const driftY = -localT * 68;
            return (
              <g
                key={index}
                transform={`translate(${HEAD_X + frag.dx} ${HEAD_Y + frag.dy + driftY})`}
                opacity={fadeOut * 0.92}
              >
                <rect
                  x="-72"
                  y="-18"
                  width="144"
                  height="34"
                  rx="10"
                  fill="rgba(15, 23, 42, 0.85)"
                  stroke="#93C5FD"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
                <text
                  x="0"
                  y="5"
                  textAnchor="middle"
                  fill="#BFDBFE"
                  fontFamily='"JetBrains Mono", Consolas, monospace'
                  fontSize="14"
                  fontWeight="700"
                >
                  {frag.label}
                </text>
              </g>
            );
          })}
      </svg>

      {/* Rapid eyelid blink overlay on "Parpadeas" */}
      {blinkFlash > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: '#020617',
            opacity: blinkFlash * 0.72,
            pointerEvents: 'none',
            zIndex: 28,
          }}
        />
      )}

      <StatBadge text="48 h · fallos de memoria" tone="orange" top={1522} delay={-4} fontSize={46} />
    </div>
  );
};
