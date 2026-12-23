import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {StatBadge} from '../../../shared/StatBadge';
import {CamilaArm, CamilaDefs, CamilaHand, CamilaHead, CamilaScope, CamilaTorso} from '../components/Camila';
import {SceneAtmosphere} from '../components/SceneAtmosphere';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.mathTrick;

export const Scene2MathTrick: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..604):
  // 0-210: "Al principio las matemáticas te hacen dudar," -> Warm library between tall book stacks, hand on forehead!
  // 210-325: "hasta que entiendes el truco:" -> lowers hand, picks up pencil & leans over open notebook!
  // 325-604: "romper cualquier caos gigante en piezas pequeñas que sí puedes resolver." -> splits chaos into 3 clean snapping puzzle pieces!
  const trickBeat = clamp01((frame - 210) / 36);
  const splitBeat = clamp01((frame - 325) / 55);
  const snapFit = clamp01((frame - 470) / 55);
  const pencilMove = trickBeat > 0.2 && snapFit < 0.9 ? Math.sin(frame * 0.45) * 14 : 0;
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CamilaScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#2A1D16'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
          <defs>
            <CamilaDefs />
            <linearGradient id="es2-lib-wall" x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#1E140F" />
              <stop offset="58%" stopColor="#3B281E" />
              <stop offset="100%" stopColor="#19100B" />
            </linearGradient>
            <linearGradient id="es2-oak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A8704B" />
              <stop offset="55%" stopColor="#7C4D32" />
              <stop offset="100%" stopColor="#4A2B1A" />
            </linearGradient>
            <radialGradient id="es2-green-lamp" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.62" />
              <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="es2-lamp-cone" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="es2-paper" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="65%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#FDE68A" />
            </linearGradient>
          </defs>

          <rect width="1080" height="1920" fill="url(#es2-lib-wall)" />

          {/* Wooden library bookshelves with warm spine highlights */}
          {[560, 790].map((sy, rowIdx) => (
            <g key={rowIdx} transform={`translate(70 ${sy})`}>
              <rect width="940" height="195" fill="#170E0A" rx="10" stroke="#FDBA74" strokeOpacity="0.1" strokeWidth="2" />
              <rect y="182" width="940" height="20" fill="url(#es2-oak)" rx="4" />
              {Array.from({length: 14}, (_, b) => {
                const colors = ['#B91C1C', '#1D4ED8', '#047857', '#D97706', '#4338CA'];
                const h = 115 + ((b * 17 + rowIdx * 23) % 48);
                return (
                  <g key={b}>
                    <rect
                      x={22 + b * 64}
                      y={182 - h}
                      width="48"
                      height={h}
                      rx="5"
                      fill={colors[(b + rowIdx) % colors.length]}
                      opacity="0.78"
                    />
                    <rect
                      x={26 + b * 64}
                      y={182 - h + 14}
                      width="40"
                      height="6"
                      rx="2"
                      fill="#FEF3C7"
                      opacity="0.28"
                    />
                  </g>
                );
              })}
            </g>
          ))}

          {/* Classic green banker's desk lamp + warm downward light cone */}
          <g transform="translate(835 940)">
            <ellipse cx="40" cy="180" rx="260" ry="230" fill="url(#es2-green-lamp)" />
            <polygon points="-25,70 115,70 215,305 -125,305" fill="url(#es2-lamp-cone)" />
            <path d="M -8 70 Q 45 12 98 70 Z" fill="#16A34A" stroke="#86EFAC" strokeOpacity="0.3" strokeWidth="2" />
            <rect x="40" y="70" width="12" height="220" fill="#D97706" />
            <ellipse cx="46" cy="295" rx="46" ry="12" fill="#92400E" />
          </g>

          {/* Tall stacks of math books on the left with cream page edges */}
          <g transform="translate(95 1030)">
            <rect x="0" y="160" width="165" height="44" rx="6" fill="#991B1B" />
            <rect x="12" y="166" width="145" height="8" rx="3" fill="#FEF3C7" opacity="0.45" />
            <rect x="10" y="116" width="150" height="44" rx="6" fill="#1E40AF" />
            <rect x="14" y="72" width="154" height="44" rx="6" fill="#065F46" />
            <rect x="20" y="28" width="140" height="44" rx="6" fill="#B45309" />
          </g>

          {/* Library oak table */}
          <rect x="0" y="1235" width="1080" height="685" fill="#130D09" />
          <rect x="50" y="1225" width="980" height="38" rx="10" fill="url(#es2-oak)" stroke="#FDE68A" strokeOpacity="0.2" strokeWidth="2" />

          {/* Camila seated at library table */}
          <g transform="translate(390 775)">
            <CamilaTorso />
            {trickBeat < 0.4 ? (
              <>
                <CamilaArm d="M 58 242 Q 40 340 88 450" />
                <CamilaArm d="M 242 242 Q 290 120 198 76" />
                <CamilaHand cx={195} cy={74} />
              </>
            ) : (
              <>
                <CamilaArm d="M 58 242 Q 45 365 95 452" />
                <CamilaArm d={`M 242 242 Q 275 355 ${210 + pencilMove} 448`} />
                <CamilaHand cx={210 + pencilMove} cy={450} />
                <line
                  x1={210 + pencilMove}
                  y1="450"
                  x2={236 + pencilMove}
                  y2="412"
                  stroke="#FACC15"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </>
            )}
            <CamilaHead
              mood={snapFit > 0.35 ? 'happy' : trickBeat < 0.4 ? 'tired' : 'curious'}
              gazeY={trickBeat > 0.3 ? 3 : -1}
              headTilt={trickBeat < 0.4 ? -5 : 4}
            />
          </g>

          {/* Open notebook with drop shadow, spine crease, and shaded puzzle pieces */}
          <g transform="translate(270 1265)">
            <ellipse cx="270" cy="222" rx="285" ry="18" fill="#000000" opacity="0.55" />
            <rect width="540" height="215" rx="14" fill="url(#es2-paper)" stroke="#B45309" strokeWidth="4" />
            <line x1="270" y1="8" x2="270" y2="207" stroke="#B45309" strokeWidth="4" opacity="0.4" />
            {[42, 74, 106, 138, 170].map((ly) => (
              <g key={ly} opacity="0.16">
                <line x1="24" y1={ly} x2="246" y2={ly} stroke="#92400E" strokeWidth="2" />
                <line x1="294" y1={ly} x2="516" y2={ly} stroke="#92400E" strokeWidth="2" />
              </g>
            ))}

            <path
              d="M 75 110 C 45 75 95 45 135 65 C 175 40 220 75 195 115 C 225 145 170 180 130 155 C 90 175 45 145 75 110 Z"
              fill="none"
              stroke="#EF4444"
              strokeWidth="5"
              opacity={1 - splitBeat * 0.65}
            />
            {splitBeat > 0.05 && (
              <g opacity={splitBeat}>
                {[
                  {x: 300, top: '#38BDF8', base: '#0369A1'},
                  {x: 378, top: '#FBBF24', base: '#B45309'},
                  {x: 456, top: '#4ADE80', base: '#15803D'},
                ].map((piece, idx) => (
                  <g
                    key={idx}
                    transform={`translate(${piece.x - (1 - snapFit) * (idx - 1) * 14} ${72 + Math.sin(idx * 2) * (1 - snapFit) * 26})`}
                  >
                    <rect y="5" width="64" height="64" rx="12" fill={piece.base} />
                    <rect width="64" height="60" rx="12" fill={piece.top} stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />
                  </g>
                ))}
              </g>
            )}
          </g>
        </svg>
      </div>

      <SceneAtmosphere
        idPrefix="es2-atm"
        glowColor="rgba(245, 158, 11, 0.22)"
        beamColor="rgba(253, 230, 138, 0.24)"
        particleColor="#FDE68A"
        vignette={0.6}
      />

      <StatBadge
        text={snapFit > 0.35 ? 'Caos → piezas simples' : 'El choque inicial'}
        tone={snapFit > 0.35 ? 'green' : 'yellow'}
        top={1522}
        delay={-4}
        fontSize={46}
      />
      </div>
    </CamilaScope>
  );
};
