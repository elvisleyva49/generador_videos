import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {StatBadge} from '../../../shared/StatBadge';
import {CamilaArm, CamilaDefs, CamilaHand, CamilaHead, CamilaScope, CamilaTorso} from '../components/Camila';
import {SceneAtmosphere} from '../components/SceneAtmosphere';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.close;

export const Scene6Close: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..388):
  // 0-140: "Así que ya sabes: no solo aprendes a usar aplicaciones," -> Camila looks at phone, then lowers & puts it away!
  // 140-388: "te vuelves quien las imagina y las hace reales." -> steps forward on sunrise overlook extending arm toward living city!
  const stepForward = clamp01((frame - 120) / 42);
  const armSweep = clamp01((frame - 155) / 48);
  const pulse = 0.5 + 0.5 * Math.sin(frame / 14);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CamilaScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0E2433'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
          <defs>
            <CamilaDefs />
            <linearGradient id="es6-dawn" x1="0" y1="0" x2="0.15" y2="1">
              <stop offset="0%" stopColor="#081B33" />
              <stop offset="46%" stopColor="#0E5A68" />
              <stop offset="80%" stopColor="#F59E0B" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.65" />
            </linearGradient>
            <radialGradient id="es6-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.88" />
              <stop offset="42%" stopColor="#FDE047" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="es6-tower" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16344B" />
              <stop offset="100%" stopColor="#07131F" />
            </linearGradient>
          </defs>

          <rect width="1080" height="1920" fill="url(#es6-dawn)" />
          <circle cx="540" cy={960 - stepForward * 75} r={240 + pulse * 14} fill="url(#es6-sun)" />
          <circle cx="540" cy={960 - stepForward * 75} r="64" fill="#FEF08A" opacity="0.92" />

          {/* Shaded modern city towers illuminated as Camila points across them */}
          {[
            {x: 55, w: 120, h: 420},
            {x: 195, w: 105, h: 520},
            {x: 320, w: 92, h: 360},
            {x: 675, w: 98, h: 390},
            {x: 790, w: 112, h: 490},
            {x: 920, w: 115, h: 405},
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.x} ${1390 - b.h})`}>
              <rect width={b.w} height={b.h} rx="8" fill="url(#es6-tower)" stroke="#7DD3FC" strokeOpacity="0.16" strokeWidth="2" />
              {[0, 1, 2, 3, 4].map((row) => (
                <rect
                  key={row}
                  x="16"
                  y={28 + row * 56}
                  width={b.w - 32}
                  height="16"
                  rx="4"
                  fill="#FDE68A"
                  opacity={0.24 + stepForward * 0.58}
                />
              ))}
            </g>
          ))}

          {/* Living light arcs connecting the city */}
          <g opacity={0.28 + stepForward * 0.65}>
            <path
              d="M 115 970 Q 320 820 540 880 T 975 985"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="4.5"
              strokeDasharray="10 10"
              strokeDashoffset={-frame * 1.4}
            />
          </g>

          <rect x="0" y="1390" width="1080" height="530" fill="#07111A" />
          <ellipse cx="540" cy="1410" rx="220" ry="28" fill="#000000" opacity="0.52" />
          <line x1="0" y1="1335" x2="1080" y2="1335" stroke="#64748B" strokeWidth="10" />
          {[140, 340, 740, 940].map((rx, idx) => (
            <line key={idx} x1={rx} y1="1335" x2={rx} y2="1390" stroke="#475569" strokeWidth="8" />
          ))}

          {/* Camila: starts looking at phone -> pockets phone & gestures out across the city */}
          <g transform={`translate(390 ${835 - stepForward * 24})`}>
            <CamilaTorso />
            <CamilaArm d={`M 58 242 Q 30 335 ${122 - stepForward * 68} ${335 + stepForward * 105}`} />
            {stepForward < 0.7 && (
              <rect
                x={104 - stepForward * 68}
                y={285 + stepForward * 105}
                width="44"
                height="70"
                rx="8"
                fill="#0F172A"
                stroke="#38BDF8"
                strokeWidth="3"
                opacity={1 - stepForward}
              />
            )}

            <CamilaArm
              d={`M 242 242 Q ${300 + armSweep * 65} ${295 - armSweep * 95} ${280 + armSweep * 155} ${325 - armSweep * 165}`}
            />
            <CamilaHand cx={280 + armSweep * 155} cy={325 - armSweep * 165} r={19} />

            <CamilaHead
              mood={stepForward > 0.35 ? 'happy' : 'curious'}
              gazeX={stepForward > 0.35 ? 2 : -1}
              headTilt={(1 - stepForward) * 7}
            />
          </g>
        </svg>
      </div>

      <SceneAtmosphere
        idPrefix="es6-atm"
        glowColor="rgba(253, 224, 71, 0.24)"
        beamColor="rgba(254, 240, 138, 0.32)"
        particleColor="#FEF3C7"
        vignette={0.46}
      />

      <StatBadge
        text="Las imaginas y las creas"
        tone="green"
        top={1522}
        startAt={120}
        delay={0}
        fontSize={46}
      />
      </div>
    </CamilaScope>
  );
};
