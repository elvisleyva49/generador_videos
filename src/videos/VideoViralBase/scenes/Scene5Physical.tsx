import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {Character} from '../../../shared/Character';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01, seeded, TAU} from '../../../shared/anim';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.physical;

const HEART_X = 554;
const HEART_Y = 922;

const STRESS_PARTICLES = Array.from({length: 58}, (_, index) => ({
  angle: seeded(index * 3.17 + 1) * TAU,
  rx: 205 + seeded(index * 5.71 + 2) * 250,
  ry: 250 + seeded(index * 7.33 + 3) * 390,
  speed: (0.018 + seeded(index * 9.11 + 4) * 0.045) * (index % 2 === 0 ? 1 : -1),
  size: 3.5 + seeded(index * 2.67 + 5) * 6.5,
  phase: seeded(index * 4.49 + 6) * TAU,
  hot: index % 4 === 0,
  threshold: seeded(index * 8.23 + 7),
}));

const EKG_X = Array.from({length: 185}, (_, index) => 80 + index * 5);

export const Scene5Physical: React.FC = () => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [0, SCENE_DURATION], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Beats synced to narration (scene starts at global 2924):
  // 0-154: "Pero el peligro no es solo mental." -> pan down from head to body
  // 154-280: "Tu corazón late acelerado" -> heart reticle + pulse card activate
  // 280-516: "y el cortisol inunda cada rincón de tu sangre." -> systemic particles & stress card surge
  // 516-668: "El cuerpo cobra caro." -> systemic overload alert
  const heartBeatOn = clamp01((frame - 140) / 36);
  const cortisolFlood = clamp01((frame - 280) / 60);
  const overloadBeat = clamp01((frame - 516) / 32);
  const bpm = Math.round(
    interpolate(frame, [0, 154, 420, SCENE_DURATION], [104, 114, 152, 164], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) + Math.sin(frame / 15) * 2,
  );
  const stressLevel = Math.round(
    interpolate(frame, [0, 280, 516, SCENE_DURATION], [58, 64, 92, 98], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const pulse = 0.5 + 0.5 * Math.sin(frame * (0.34 + progress * 0.14));
  const beatKick = Math.pow(pulse, 4);
  const appear = interpolate(frame, [260, SCENE_DURATION], [0.1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const activeParticles = appear * STRESS_PARTICLES.length;
  const focusShiftY = interpolate(frame, [0, 154], [32, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ringSpeed = 1.9 + progress * 2.4;
  const ecgSpeed = 0.03 + progress * 0.022;
  const ecgPath = EKG_X.map((x, index) => {
    const phase = (((x - 80) / 168 - frame * ecgSpeed) % 1 + 1) % 1;
    const gauss = (center: number, width: number) =>
      Math.exp(-Math.pow((phase - center) / width, 2));
    const spike = -gauss(0.22, 0.022) * 34 + gauss(0.29, 0.02) * 19 - gauss(0.42, 0.065) * 8;
    const y = 604 + spike * (0.88 + progress * 0.3);
    return `${index === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`;
  }).join(' ');

  const scanY = 648 + ((frame * 3.1) % 920);
  const cameraScale = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.035], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#08060c'}}>
      <BackgroundScene variant="body" sceneDuration={SCENE_DURATION} idPrefix="s5-bg" grain={0.17} />

      {/* Telemetry header */}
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
          letterSpacing: 2.5,
          color: 'rgba(254, 202, 202, 0.86)',
          textShadow: '0 0 18px rgba(248, 113, 113, 0.45)',
          zIndex: 25,
        }}
      >
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 13,
              height: 13,
              borderRadius: '50%',
              background: '#F87171',
              boxShadow: '0 0 16px #F87171',
              opacity: 0.4 + pulse * 0.6,
            }}
          />
          {overloadBeat > 0.5 ? 'SOBRECARGA SISTÉMICA' : 'ESCANEO CORPORAL TOTAL'}
        </span>
        <span style={{color: overloadBeat > 0.5 ? '#F87171' : '#FCA5A5'}}>
          {overloadBeat > 0.5 ? 'ALERTA FÍSICA' : 'FASE 72 H'}
        </span>
      </div>

      {/* Pulsing red heartbeat wash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 51% 48%, rgba(239, 68, 68, 0) 32%, rgba(185, 28, 28, 0.22) 70%, rgba(127, 29, 29, 0.55) 100%)',
          opacity: 0.35 + beatKick * 0.5 + progress * 0.15,
          zIndex: 4,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          scale: cameraScale,
          translate: `0px ${focusShiftY}px`,
          zIndex: 6,
        }}
      >
        {/* Full-body x-ray character */}
        <div
          style={{
            position: 'absolute',
            left: 285,
            top: 590,
            width: 510,
            height: 1020,
            translate: `0px ${Math.sin(frame / 38) * 3}px`,
          }}
        >
          <Character
            idPrefix="s5-char"
            expression="tired"
            darkCircles={1}
            xrayMode="heart_body"
            gaze="center"
          />
        </div>

        {/* Scan overlays, ECG, pulse waves and stress particles */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{position: 'absolute', inset: 0, zIndex: 10}}
        >
          <defs>
            <filter id="s5-glow-red" x="-40%" y="-160%" width="180%" height="420%">
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="s5-particle-glow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <linearGradient id="s5-scan-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F87171" stopOpacity="0" />
              <stop offset="50%" stopColor="#FCA5A5" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#F87171" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="s5-body-bracket" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FCA5A5" />
              <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
          </defs>

          {/* ECG strip under the header */}
          <path
            d={ecgPath}
            fill="none"
            stroke="#F87171"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.95"
            filter="url(#s5-glow-red)"
          />
          <circle cx="998" cy="604" r="5.5" fill="#FECACA" opacity={0.4 + pulse * 0.6} />

          {/* Holographic body brackets */}
          <g fill="none" stroke="url(#s5-body-bracket)" strokeWidth="4.5" strokeLinecap="round" opacity="0.62">
            <path d="M 286 716 L 286 648 L 346 648" />
            <path d="M 794 716 L 794 648 L 734 648" />
            <path d="M 286 1548 L 286 1610 L 346 1610" />
            <path d="M 794 1548 L 794 1610 L 734 1610" />
          </g>
          {/* Measurement ticks along both sides */}
          {Array.from({length: 17}, (_, index) => {
            const y = 700 + index * 52;
            return (
              <g key={index} opacity={0.26 + 0.2 * (0.5 + 0.5 * Math.sin(frame / 8 + index))}>
                <line x1="252" y1={y} x2="272" y2={y} stroke="#FCA5A5" strokeWidth="3" />
                <line x1="808" y1={y} x2="828" y2={y} stroke="#FCA5A5" strokeWidth="3" />
              </g>
            );
          })}
          {/* Moving body scan line */}
          <rect x="280" y={scanY} width="520" height="2.5" fill="url(#s5-scan-grad)" opacity="0.8" />
          <rect x="280" y={scanY - 42} width="520" height="42" fill="#F87171" opacity="0.045" />

          {/* Red pulse waves radiating from the heart (intensify at Beat 2: 154+) */}
          {[0, 1, 2, 3, 4, 5].map((ring) => {
            const radius = 70 + ((frame * ringSpeed + ring * 68) % 390);
            const life = 1 - (radius - 70) / 390;
            return (
              <g key={ring} opacity={Math.max(0, life) * (0.28 + heartBeatOn * 0.6)}>
                <circle
                  cx={HEART_X}
                  cy={HEART_Y}
                  r={radius}
                  fill="none"
                  stroke={ring % 2 === 0 ? '#F87171' : '#FB923C'}
                  strokeWidth={7 * life + 2}
                  opacity="0.75"
                  filter="url(#s5-glow-red)"
                />
                <circle
                  cx={HEART_X}
                  cy={HEART_Y}
                  r={radius + 10}
                  fill="none"
                  stroke="#FECACA"
                  strokeWidth="2"
                  strokeDasharray="16 22"
                  strokeDashoffset={frame * 1.6}
                  opacity="0.5"
                />
              </g>
            );
          })}

          {/* Heart target reticle */}
          <g
            transform={`rotate(${frame * 0.8} ${HEART_X} ${HEART_Y})`}
            opacity={0.3 + heartBeatOn * 0.6}
          >
            <circle
              cx={HEART_X}
              cy={HEART_Y}
              r={88 + beatKick * 7}
              fill="none"
              stroke="#FCA5A5"
              strokeWidth="2.5"
              strokeDasharray="22 14"
            />
            <path
              d={`M ${HEART_X - 118} ${HEART_Y} L ${HEART_X - 96} ${HEART_Y} M ${HEART_X + 96} ${HEART_Y} L ${HEART_X + 118} ${HEART_Y} M ${HEART_X} ${HEART_Y - 118} L ${HEART_X} ${HEART_Y - 96} M ${HEART_X} ${HEART_Y + 96} L ${HEART_X} ${HEART_Y + 118}`}
              stroke="#FECACA"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
          <circle
            cx={HEART_X}
            cy={HEART_Y}
            r={140 + beatKick * 26}
            fill="#EF4444"
            opacity={0.12 + beatKick * 0.16}
            filter="url(#s5-particle-glow)"
          />

          {/* Stress particles accumulating around the body */}
          {STRESS_PARTICLES.map((particle, index) => {
            const visible = clamp01(activeParticles - index);
            if (visible <= 0) {
              return null;
            }
            const angle = particle.angle + frame * particle.speed;
            const drift = Math.sin(frame / 34 + particle.phase) * 16;
            const x = 540 + Math.cos(angle) * (particle.rx + drift);
            const y = 1060 + Math.sin(angle) * (particle.ry + drift * 0.8);
            const twinkle = 0.5 + 0.5 * Math.sin(frame / 7 + particle.phase);
            const color = particle.hot ? '#FB923C' : '#F87171';
            return (
              <g key={index} opacity={visible * (0.45 + twinkle * 0.55)}>
                <circle
                  cx={x}
                  cy={y}
                  r={particle.size * 2.7}
                  fill={color}
                  opacity="0.35"
                  filter="url(#s5-particle-glow)"
                />
                <circle cx={x} cy={y} r={particle.size} fill={color} />
                <circle
                  cx={x - particle.size * 0.3}
                  cy={y - particle.size * 0.3}
                  r={particle.size * 0.35}
                  fill="#FFF7ED"
                  opacity="0.8"
                />
                {particle.hot && index % 5 === 0 && (
                  <path
                    d={`M ${x - 5} ${y} L ${x + 5} ${y} M ${x} ${y - 5} L ${x} ${y + 5}`}
                    stroke="#FED7AA"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Pulse telemetry card (pops on Beat 2: "Tu corazón late acelerado") */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 1010,
          width: 230,
          padding: '18px 22px 20px',
          borderRadius: 22,
          background: 'rgba(18, 20, 26, 0.86)',
          border: `1.5px solid rgba(248, 113, 113, ${0.48 + overloadBeat * 0.4})`,
          boxShadow: '0 18px 44px rgba(0, 0, 0, 0.45), 0 0 28px rgba(239, 68, 68, 0.16)',
          fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
          zIndex: 22,
          opacity: 0.35 + heartBeatOn * 0.65,
          scale: 0.92 + heartBeatOn * 0.08,
          translate: `0px ${Math.sin(frame / 28) * 4}px`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 9, fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: 'rgba(254, 202, 202, 0.78)'}}>
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: '50%',
              background: '#F87171',
              scale: 0.8 + beatKick * 0.5,
              boxShadow: '0 0 14px #F87171',
            }}
          />
          PULSO
        </div>
        <div
          style={{
            marginTop: 6,
            fontSize: 42,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: -1,
            color: '#F87171',
            textShadow: '0 0 20px rgba(248, 113, 113, 0.35)',
            whiteSpace: 'nowrap',
            scale: 1 + beatKick * 0.035,
            transformOrigin: '0% 50%',
          }}
        >
          {bpm} BPM
        </div>
        <div style={{marginTop: 12, height: 7, borderRadius: 4, background: 'rgba(255,255,255,0.1)', overflow: 'hidden'}}>
          <div
            style={{
              width: `${clamp01(0.26 + progress * 0.7 + beatKick * 0.04) * 100}%`,
              height: '100%',
              borderRadius: 4,
              background: 'linear-gradient(90deg, #FB923C, #F87171)',
            }}
          />
        </div>
      </div>

      {/* Stress telemetry card (surges on Beat 3: "el cortisol inunda cada rincón de tu sangre") */}
      <div
        style={{
          position: 'absolute',
          right: 80,
          top: 720,
          width: 212,
          padding: '18px 22px 20px',
          borderRadius: 22,
          background: 'rgba(18, 20, 26, 0.86)',
          border: `1.5px solid rgba(251, 146, 60, ${0.45 + overloadBeat * 0.4})`,
          boxShadow: '0 18px 44px rgba(0, 0, 0, 0.45), 0 0 28px rgba(251, 146, 60, 0.14)',
          fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
          zIndex: 22,
          opacity: 0.35 + cortisolFlood * 0.65,
          scale: 0.92 + cortisolFlood * 0.08,
          translate: `0px ${Math.cos(frame / 31) * 4}px`,
        }}
      >
        <div style={{fontSize: 19, fontWeight: 700, letterSpacing: 2.4, color: 'rgba(254, 215, 170, 0.78)'}}>
          ESTRÉS
        </div>
        <div
          style={{
            marginTop: 6,
            fontSize: 44,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: -1,
            color: '#FB923C',
            textShadow: '0 0 20px rgba(251, 146, 60, 0.35)',
          }}
        >
          {stressLevel}%
        </div>
        <div style={{marginTop: 12, height: 7, borderRadius: 4, background: 'rgba(255,255,255,0.1)', overflow: 'hidden'}}>
          <div
            style={{
              width: `${stressLevel}%`,
              height: '100%',
              borderRadius: 4,
              background: 'linear-gradient(90deg, #FACC15, #FB923C, #F87171)',
            }}
          />
        </div>
      </div>

      <StatBadge text="+45 % cortisol en sangre" tone="red" top={1522} delay={-4} fontSize={46} />
    </div>
  );
};
