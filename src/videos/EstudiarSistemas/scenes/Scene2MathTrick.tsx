import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {CamilaHead, CamilaTorso} from '../components/Camila';
import {StatBadge} from '../../../shared/StatBadge';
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
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#2A1D16'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
          <defs>
            <linearGradient id="es2-lib-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2B1E17" />
              <stop offset="65%" stopColor="#3D2B21" />
              <stop offset="100%" stopColor="#1E140F" />
            </linearGradient>
            <radialGradient id="es2-green-lamp" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1080" height="1920" fill="url(#es2-lib-wall)" />

          {/* Wooden library bookshelves behind */}
          {[560, 790].map((sy, rowIdx) => (
            <g key={rowIdx} transform={`translate(70 ${sy})`}>
              <rect width="940" height="195" fill="#1F1510" rx="8" />
              <rect y="185" width="940" height="18" fill="#6B3F25" rx="4" />
              {Array.from({length: 14}, (_, b) => {
                const colors = ['#B91C1C', '#1D4ED8', '#047857', '#D97706', '#4338CA'];
                const h = 115 + ((b * 17 + rowIdx * 23) % 48);
                return (
                  <rect
                    key={b}
                    x={22 + b * 64}
                    y={185 - h}
                    width="48"
                    height={h}
                    rx="5"
                    fill={colors[(b + rowIdx) % colors.length]}
                    opacity="0.72"
                  />
                );
              })}
            </g>
          ))}

          {/* Classic green banker's desk lamp */}
          <g transform="translate(835 940)">
            <ellipse cx="40" cy="180" rx="220" ry="200" fill="url(#es2-green-lamp)" />
            <path d="M -5 70 Q 45 15 95 70 Z" fill="#15803D" />
            <rect x="40" y="70" width="12" height="220" fill="#D97706" />
            <ellipse cx="46" cy="295" rx="44" ry="12" fill="#B45309" />
          </g>

          {/* Tall stacks of math books on the left of the library table */}
          <g transform="translate(95 1030)">
            <rect x="0" y="160" width="165" height="44" rx="6" fill="#991B1B" />
            <rect x="10" y="116" width="150" height="44" rx="6" fill="#1E40AF" />
            <rect x="4" y="72" width="158" height="44" rx="6" fill="#065F46" />
            <rect x="16" y="28" width="142" height="44" rx="6" fill="#B45309" />
          </g>

          {/* Library oak table */}
          <rect x="0" y="1235" width="1080" height="685" fill="#19120D" />
          <rect x="50" y="1225" width="980" height="36" rx="10" fill="#8B5A3C" />

          {/* Camila seated at library table: Beat 1 rubbing forehead -> Beat 2/3 organizing pieces with pencil! */}
          <g transform="translate(390 775)">
            <CamilaTorso />
            {trickBeat < 0.4 ? (
              /* Beat 1: Hand resting on forehead doubting over math */
              <>
                <path d="M 58 242 Q 40 340 88 450" fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
                <path d="M 242 242 Q 290 120 198 76" fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
                <circle cx="195" cy="74" r="18" fill="#F0BA92" />
              </>
            ) : (
              /* Beat 2 & 3: Both hands leaning down drawing/arranging pieces in notebook */
              <>
                <path d="M 58 242 Q 45 365 95 452" fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
                <path d={`M 242 242 Q 275 355 ${210 + pencilMove} 448`} fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
                <circle cx={210 + pencilMove} cy="450" r="18" fill="#F0BA92" />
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

          {/* Open notebook & visual problem pieces floating cleanly above the desk */}
          <g transform="translate(270 1265)">
            <rect width="540" height="215" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="4" />
            <line x1="270" y1="8" x2="270" y2="207" stroke="#D97706" strokeWidth="3" opacity="0.45" />

            {/* Chaos knot on left page turning into 3 clean snapping puzzle blocks on right */}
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
                  {x: 300, color: '#0284C7'},
                  {x: 378, color: '#D97706'},
                  {x: 456, color: '#16A34A'},
                ].map((piece, idx) => (
                  <rect
                    key={idx}
                    x={piece.x - (1 - snapFit) * (idx - 1) * 14}
                    y={72 + Math.sin(idx * 2) * (1 - snapFit) * 26}
                    width="64"
                    height="64"
                    rx="12"
                    fill={piece.color}
                  />
                ))}
              </g>
            )}
          </g>
        </svg>
      </div>

      <StatBadge
        text={snapFit > 0.35 ? 'Caos → piezas simples' : 'El choque inicial'}
        tone={snapFit > 0.35 ? 'green' : 'yellow'}
        top={1522}
        delay={-4}
        fontSize={46}
      />
    </div>
  );
};
