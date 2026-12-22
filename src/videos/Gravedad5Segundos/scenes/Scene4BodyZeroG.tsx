import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {Character} from '../../../shared/Character';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01, seeded} from '../../../shared/anim';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.body;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const Scene4BodyZeroG: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..656):
  // 0-368: "Segundo cuatro: sin peso, tu sangre deja de bajar y sube directo hacia tu cabeza."
  // 368-443: "Tu corazón se desorienta"
  // 443-656: "y tu vista se nubla por la falta de oxígeno."
  const bloodUpBeat = clamp01((frame - 110) / 50);
  const heartErratic = clamp01((frame - 360) / 30);
  const tunnelVision = clamp01((frame - 443) / 95);

  const oxygen = Math.round(
    interpolate(frame, [0, 443, SCENE_DURATION], [98, 88, 62], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const bpm =
    heartErratic > 0.3
      ? Math.round(138 + Math.sin(frame * 0.72) * 24)
      : Math.round(92 + Math.sin(frame / 14) * 4);
  const pulse = 0.5 + 0.5 * Math.sin(frame * (0.28 + heartErratic * 0.35));

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#09050a'}}>
      <BackgroundScene variant="body" sceneDuration={SCENE_DURATION} idPrefix="g4-bg" grain={0.16} />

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
          color: '#FECACA',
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
              opacity: 0.45 + pulse * 0.55,
            }}
          />
          {tunnelVision > 0.3
            ? 'HIPOXIA · VISIÓN TÚNEL'
            : heartErratic > 0.3
              ? 'RITMO CARDÍACO ERRÁTICO'
              : 'FLUJO SANGUÍNEO INVERTIDO'}
        </span>
        <span style={{color: '#FCA5A5'}}>00:04</span>
      </div>

      {/* Weightless full-body X-ray character */}
      <div
        style={{
          position: 'absolute',
          left: 285,
          top: 590 + Math.sin(frame / 30) * 14,
          width: 510,
          height: 1020,
          rotate: `${-6 + Math.sin(frame / 36) * 3.5}deg`,
          zIndex: 8,
        }}
      >
        <Character
          idPrefix="g4-char"
          expression={tunnelVision > 0.35 ? 'zombie' : 'hallucinating'}
          darkCircles={0.6 + tunnelVision * 0.4}
          xrayMode="heart_body"
          gaze="up"
        />
      </div>

      {/* Upward blood flow arrows + cranial pressure + erratic heart reticle */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, zIndex: 14, pointerEvents: 'none'}}
      >
        {/* Upward blood-flow particles climbing from legs/torso to head */}
        {Array.from({length: 18}, (_, index) => {
          const lane = (index % 3) - 1;
          const x = 540 + lane * 34 + Math.sin(frame / 18 + index) * 8;
          const y = 1360 - ((frame * (3.2 + bloodUpBeat * 2.5) + index * 48) % 690);
          return (
            <g key={index} opacity={0.35 + bloodUpBeat * 0.6}>
              <circle cx={x} cy={y} r={5 + (index % 3)} fill="#F87171" />
              <line x1={x} y1={y} x2={x} y2={y + 22} stroke="#FCA5A5" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          );
        })}

        {/* Red pressure glow rising into the head on Beat 1 */}
        <circle
          cx="540"
          cy="715"
          r={92 + pulse * 16}
          fill="#EF4444"
          opacity={0.14 + bloodUpBeat * 0.22}
        />

        {/* Erratic heart rings on Beat 2 */}
        {heartErratic > 0.05 && (
          <g opacity={heartErratic}>
            {[0, 1, 2].map((ring) => {
              const r = 46 + ((frame * 4.5 + ring * 52) % 175);
              const life = 1 - (r - 46) / 175;
              return (
                <circle
                  key={ring}
                  cx="556"
                  cy="930"
                  r={r}
                  fill="none"
                  stroke={ring % 2 === 0 ? '#F87171' : '#FACC15'}
                  strokeWidth="4"
                  strokeDasharray="16 12"
                  opacity={life * 0.85}
                />
              );
            })}
          </g>
        )}

        {/* Oxygen sparks fading out on Beat 3 */}
        {Array.from({length: 8}, (_, index) => (
          <circle
            key={index}
            cx={340 + seeded(index * 8.1) * 400}
            cy={640 + seeded(index * 4.9) * 320}
            r="4"
            fill="#38BDF8"
            opacity={(1 - tunnelVision) * 0.65}
          />
        ))}
      </svg>

      {/* Telemetry cards */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 760,
          width: 230,
          padding: '18px 22px',
          borderRadius: 22,
          background: 'rgba(18, 20, 26, 0.86)',
          border: '1.5px solid rgba(248, 113, 113, 0.5)',
          fontFamily: MONO_FONT,
          zIndex: 20,
        }}
      >
        <div style={{fontSize: 18, fontWeight: 700, letterSpacing: 2, color: '#FECACA'}}>
          PULSO
        </div>
        <div style={{fontSize: 40, fontWeight: 800, color: '#F87171', marginTop: 4}}>
          {bpm} BPM
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          right: 80,
          top: 960,
          width: 220,
          padding: '18px 22px',
          borderRadius: 22,
          background: 'rgba(18, 20, 26, 0.86)',
          border: `1.5px solid ${tunnelVision > 0.3 ? 'rgba(248, 113, 113, 0.65)' : 'rgba(56, 189, 248, 0.45)'}`,
          fontFamily: MONO_FONT,
          zIndex: 20,
        }}
      >
        <div style={{fontSize: 18, fontWeight: 700, letterSpacing: 2, color: '#BAE6FD'}}>
          OXÍGENO O₂
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            color: tunnelVision > 0.3 ? '#F87171' : '#38BDF8',
            marginTop: 4,
          }}
        >
          {oxygen}% ↓
        </div>
      </div>

      {/* Beat 3 ("y tu vista se nubla por la falta de oxígeno"): closing tunnel vision */}
      {tunnelVision > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 44%, rgba(0,0,0,0) 24%, rgba(4,4,10,0.78) 62%, rgba(0,0,0,0.96) 100%)',
            opacity: tunnelVision * 0.92,
            pointerEvents: 'none',
            zIndex: 24,
          }}
        />
      )}

      <StatBadge text="00:04 · falta de oxígeno" tone="red" top={1522} delay={-4} fontSize={46} />
    </div>
  );
};
