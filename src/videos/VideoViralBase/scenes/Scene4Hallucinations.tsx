import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {Character} from '../../../shared/Character';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01, seeded} from '../../../shared/anim';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.hallucinations;

const PANE_TOP = 594;
const PANE_W = 446;
const PANE_H = 822;
const CHAR_LEFT = 43;
const CHAR_TOP = 226;
const CHAR_W = 360;
const CHAR_H = 473;

const STARS = Array.from({length: 7}, (_, index) => ({
  x: 24 + seeded(index * 4.3 + 1) * 116,
  y: 24 + seeded(index * 7.1 + 2) * 120,
  r: 1.6 + seeded(index * 2.7 + 3) * 1.8,
  phase: seeded(index * 5.9 + 4) * 6.28,
}));

const RoomArt: React.FC<{
  readonly weird: boolean;
  readonly frame: number;
  readonly prefix: string;
}> = ({weird, frame, prefix}) => {
  const wobble = Math.sin(frame / 27);
  const wobble2 = Math.cos(frame / 34);

  return (
    <svg
      width={PANE_W}
      height={PANE_H}
      viewBox={`0 0 ${PANE_W} ${PANE_H}`}
      style={{position: 'absolute', inset: 0, display: 'block'}}
    >
      <defs>
        <linearGradient id={`${prefix}-wall`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={weird ? '#200A32' : '#0A2038'} />
          <stop offset="48%" stopColor={weird ? '#37123F' : '#0F3450'} />
          <stop offset="100%" stopColor={weird ? '#100719' : '#061423'} />
        </linearGradient>
        <linearGradient id={`${prefix}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={weird ? '#2A0D33' : '#103049'} />
          <stop offset="100%" stopColor={weird ? '#08040F' : '#06121F'} />
        </linearGradient>
        <linearGradient id={`${prefix}-sky`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={weird ? '#3B0A4A' : '#081B4B'} />
          <stop offset="55%" stopColor={weird ? '#7E1D5C' : '#17357D'} />
          <stop offset="100%" stopColor={weird ? '#D9467A' : '#3E4C9A'} />
        </linearGradient>
        <radialGradient id={`${prefix}-window-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={weird ? '#F0ABFC' : '#BAE6FD'} stopOpacity="0.5" />
          <stop offset="100%" stopColor={weird ? '#F0ABFC' : '#BAE6FD'} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${prefix}-beam`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={weird ? '#F0ABFC' : '#7DD3FC'} stopOpacity="0.26" />
          <stop offset="100%" stopColor={weird ? '#F0ABFC' : '#7DD3FC'} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${prefix}-rug`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={weird ? '#C026D3' : '#22D3EE'} stopOpacity="0.25" />
          <stop offset="100%" stopColor={weird ? '#C026D3' : '#22D3EE'} stopOpacity="0" />
        </radialGradient>
        <filter id={`${prefix}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <filter id={`${prefix}-blur-soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* Wall and floor */}
      <rect width={PANE_W} height={PANE_H} fill={`url(#${prefix}-wall)`} />
      {[0, 1, 2, 3, 4].map((index) => {
        const x = 44 + index * 90;
        return (
          <path
            key={index}
            d={
              weird
                ? `M ${x} 0 C ${x + 18 * wobble} 180 ${x - 22 * wobble2} 320 ${x + 10 * wobble} 470 C ${x - 14 * wobble} 580 ${x + 14} 660 ${x} 822`
                : `M ${x} 0 L ${x} 646`
            }
            fill="none"
            stroke={weird ? '#F0ABFC' : '#BAE6FD'}
            strokeWidth={weird ? 2 : 2.5}
            opacity={weird ? 0.1 : 0.07}
          />
        );
      })}
      {weird ? (
        <>
          <polygon points={`0,652 446,606 446,822 0,822`} fill={`url(#${prefix}-floor)`} />
          <path
            d={`M 0 652 C 130 ${632 + wobble * 8} 300 628 446 606`}
            fill="none"
            stroke="#F0ABFC"
            strokeOpacity="0.24"
            strokeWidth="3"
          />
        </>
      ) : (
        <>
          <rect x="0" y="646" width={PANE_W} height="176" fill={`url(#${prefix}-floor)`} />
          <line x1="0" y1="646" x2="446" y2="646" stroke="#BAE6FD" strokeOpacity="0.26" strokeWidth="3" />
          <line x1="0" y1="660" x2="446" y2="660" stroke="#000000" strokeOpacity="0.2" strokeWidth="4" />
        </>
      )}

      {/* Window */}
      <g
        transform={
          weird
            ? `translate(${18 + wobble * 5} ${62 + wobble2 * 4}) rotate(${4 + wobble * 3.4} 72 96)`
            : `translate(22 60) rotate(${Math.sin(frame / 95) * 0.2} 72 96)`
        }
      >
        <circle cx="72" cy="96" r="112" fill={`url(#${prefix}-window-glow)`} opacity={0.7 + wobble * 0.12} />
        <rect
          x="-8"
          y="-8"
          width="160"
          height="208"
          rx="18"
          fill={weird ? '#17091F' : '#0A1422'}
          stroke={weird ? '#F0ABFC' : '#BAE6FD'}
          strokeOpacity="0.34"
          strokeWidth="3"
        />
        <rect x="6" y="6" width="132" height="180" rx="10" fill={`url(#${prefix}-sky)`} />
        {STARS.map((star, index) => (
          <circle
            key={index}
            cx={star.x + (weird ? Math.sin(frame / 20 + index) * 10 : 0)}
            cy={star.y + (weird ? Math.cos(frame / 16 + index) * 8 : 0)}
            r={star.r}
            fill={weird ? '#FBCFE8' : '#FFFFFF'}
            opacity={0.4 + 0.5 * (0.5 + 0.5 * Math.sin(frame / 11 + star.phase))}
          />
        ))}
        {/* Moon: clean crescent in reality, bloodshot eye in the hallucination */}
        {weird ? (
          <g transform={`translate(${88 + wobble * 5} 64) rotate(${Math.sin(frame / 18) * 10})`}>
            <ellipse rx="30" ry="25" fill="#FCA5A5" />
            <ellipse cx="-7" cy="-2" rx="8" ry="9" fill="#450A0A" />
            <circle cx="4" cy="-2" r="4.5" fill="#FEE2E2" />
            <circle cx="4.5" cy="-2" r={2 + Math.sin(frame / 8) * 0.4} fill="#1E0710" />
            <path d="M -20 12 Q 0 22 20 10" fill="none" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <circle cx="88" cy="66" r="27" fill="#FEF3C7" />
            <circle cx="99" cy="58" r="24" fill="#17357D" />
            <circle cx="88" cy="66" r="44" fill="#FEF3C7" opacity="0.1" />
          </g>
        )}
        {/* Window bars */}
        <path
          d={
            weird
              ? `M 6 104 C 44 ${94 + wobble * 10} 104 ${112 - wobble * 10} 138 100 M ${70 + wobble * 6} 6 C 64 56 80 134 ${68 + wobble * 5} 186`
              : 'M 6 101 L 138 101 M 72 6 L 72 186'
          }
          fill="none"
          stroke={weird ? '#2A0E36' : '#0A1422'}
          strokeWidth="8"
        />
        <path
          d="M -6 0 C 22 22 18 160 -6 196 Z"
          fill={weird ? '#5B165C' : '#17324F'}
          opacity="0.88"
        />
        <path
          d="M 150 0 C 128 24 132 158 152 196 Z"
          fill={weird ? '#5B165C' : '#17324F'}
          opacity="0.88"
        />
        {/* Something looking in through the distorted window */}
        {weird && (
          <g opacity={0.82}>
            {[0, 1].map((eye) => {
              const blink = 1 - Math.pow(0.5 + 0.5 * Math.sin(frame / 9 + 0.6), 14);
              return (
                <g key={eye} transform={`translate(${48 + eye * 30} 140)`}>
                  <ellipse rx="11" ry={6 * blink + 0.6} fill="#FEF08A" />
                  <circle cx={Math.sin(frame / 17) * 2} r={3 * blink} fill="#450A0A" />
                </g>
              );
            })}
          </g>
        )}
      </g>

      {/* Volumetric beam from the window */}
      <polygon
        points={weird ? '40,270 190,250 430,822 90,822' : '30,255 166,255 340,822 42,822'}
        fill={`url(#${prefix}-beam)`}
        opacity={weird ? 0.55 + wobble * 0.18 : 0.62 + wobble2 * 0.08}
      />

      {/* Framed picture: tidy mountains vs. watching eye */}
      <g
        transform={
          weird
            ? `translate(${306 + wobble2 * 5} 84) rotate(${7 + Math.sin(frame / 22) * 4} 52 58)`
            : 'translate(312 86) rotate(-0.4 50 58)'
        }
      >
        <rect
          x="-8"
          y="-8"
          width="108"
          height="124"
          rx="8"
          fill={weird ? '#220A2C' : '#0A1626'}
          stroke={weird ? '#F0ABFC' : '#BAE6FD'}
          strokeOpacity="0.45"
          strokeWidth="3"
        />
        <rect x="2" y="2" width="88" height="102" rx="4" fill={weird ? '#4A1259' : '#123C5A'} />
        {weird ? (
          <>
            <path d="M 2 82 C 22 58 36 68 44 82 C 56 52 72 60 90 82 L 90 104 L 2 104 Z" fill="#1B0724" />
            <ellipse cx="46" cy="48" rx="29" ry={19 + wobble * 3} fill="#FDF4FF" />
            <circle cx={46 + Math.sin(frame * 0.27) * 8} cy="48" r="12" fill="#DB2777" />
            <circle cx={46 + Math.sin(frame * 0.27) * 8} cy="48" r="5" fill="#1B0724" />
            <path d="M 22 92 C 34 100 54 100 70 90" fill="none" stroke="#F0ABFC" strokeWidth="4" strokeLinecap="round" />
            <path d="M 12 112 C 12 146 20 154 28 132" fill="none" stroke="#F0ABFC" strokeWidth="4" opacity="0.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="64" cy="28" r="12" fill="#FDE68A" />
            <path d="M 2 88 L 28 52 L 46 76 L 62 58 L 90 88 L 90 104 L 2 104 Z" fill="#1D5C77" />
            <path d="M 2 92 L 30 72 L 50 90 L 68 74 L 90 92 L 90 104 L 2 104 Z" fill="#0F3A54" />
          </>
        )}
      </g>

      {/* Shelf, books and plant */}
      <g
        transform={
          weird
            ? `translate(0 ${Math.sin(frame / 24) * 7}) rotate(${-5 + wobble * 2.5} 365 378)`
            : 'translate(0 0) rotate(0 365 378)'
        }
      >
        <rect x="302" y="374" width="126" height="15" rx="7" fill={weird ? '#3B0F47' : '#15344D'} stroke={weird ? '#F0ABFC' : '#BAE6FD'} strokeOpacity="0.36" strokeWidth="2" />
        {[0, 1, 2, 3].map((index) => {
          const heights = [72, 56, 86, 48];
          const colors = weird ? ['#F472B6', '#FDE047', '#C084FC', '#FB7185'] : ['#38BDF8', '#FACC15', '#34D399', '#FB923C'];
          const floatY = weird ? Math.sin(frame / 19 + index * 1.7) * 16 - 8 : 0;
          const tilt = weird ? Math.sin(frame / 23 + index * 1.3) * 18 : 0;
          const x = 314 + index * 26;
          return (
            <rect
              key={index}
              x={x}
              y={359 - heights[index] + floatY}
              width="21"
              height={heights[index]}
              rx="4"
              fill={colors[index]}
              transform={`rotate(${tilt} ${x + 10} ${360 - heights[index] / 2 + floatY})`}
              opacity={weird ? 0.86 : 0.95}
            />
          );
        })}
        {/* Plant pot */}
        <g transform={`translate(${weird ? 384 + wobble * 8 : 390} ${weird ? 318 + wobble2 * 8 : 320})`}>
          <path d="M 2 22 L 36 22 L 31 54 L 7 54 Z" fill={weird ? '#7E22CE' : '#B45309'} />
          <path
            d={`M 19 22 C ${weird ? 2 + wobble * 16 : 6} 0 ${weird ? 4 - wobble * 10 : 8} -16 19 -32`}
            fill="none"
            stroke={weird ? '#E879F9' : '#34D399'}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d={`M 19 22 C ${weird ? 36 + wobble2 * 14 : 32} 2 ${weird ? 38 + wobble * 8 : 30} -10 25 -24`}
            fill="none"
            stroke={weird ? '#A855F7' : '#10B981'}
            strokeWidth="6"
            strokeLinecap="round"
          />
          {weird && (
            <path
              d={`M 37 38 C 58 ${30 + wobble * 18} 48 ${58 + wobble2 * 14} 64 ${64 + wobble * 10}`}
              fill="none"
              stroke="#E879F9"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.7"
            />
          )}
        </g>
      </g>

      {/* Floor shadow under the character */}
      <ellipse cx="223" cy="752" rx="176" ry="42" fill={`url(#${prefix}-rug)`} />
      <ellipse cx="223" cy="744" rx="124" ry="20" fill="#000000" opacity="0.38" filter={`url(#${prefix}-blur-soft)`} />

      {/* Distortion-only details: static, scan bars, creeping cracks */}
      {weird && (
        <g>
          {Array.from({length: 16}, (_, index) => (
            <rect
              key={index}
              x={seeded(index * 3.7 + 8) * 360}
              y={(seeded(index * 9.3 + 1) * 840 + frame * (1.2 + (index % 3) * 0.7)) % 822}
              width={40 + seeded(index * 2.9) * 140}
              height={2 + (index % 3)}
              fill={index % 2 === 0 ? '#F0ABFC' : '#67E8F9'}
              opacity={0.16 + 0.12 * Math.sin(frame / 5 + index)}
            />
          ))}
          <path
            d={`M 446 130 C 400 ${146 + wobble * 14} 380 ${190 + wobble2 * 10} 428 230`}
            fill="none"
            stroke="#F0ABFC"
            strokeWidth="4"
            opacity="0.3"
            strokeDasharray="10 8"
          />
        </g>
      )}
    </svg>
  );
};

const HallucinationOverlay: React.FC<{
  readonly frame: number;
  readonly shadowsOpacity: number;
  readonly soundsOpacity: number;
}> = ({frame, shadowsOpacity, soundsOpacity}) => {
  const handBob = Math.sin(frame / 24);
  const handBob2 = Math.cos(frame / 29);
  const shadowRun = ((frame * 1.6) % 520) - 60;
  const blinkA = 1 - Math.pow(0.5 + 0.5 * Math.sin(frame / 10 + 0.4), 12);
  const blinkB = 1 - Math.pow(0.5 + 0.5 * Math.sin(frame / 12 + 2.4), 12);

  return (
    <svg
      width={PANE_W}
      height={PANE_H}
      viewBox={`0 0 ${PANE_W} ${PANE_H}`}
      style={{position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none'}}
    >
      <defs>
        <filter id="s4-shadow-blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
        <filter id="s4-eye-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="s4-shadow-hand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2A073A" />
          <stop offset="100%" stopColor="#09020F" />
        </linearGradient>
      </defs>

      {/* Creeping shadow blob across the floor */}
      <g transform={`translate(${shadowRun} 0)`} opacity={0.72 * shadowsOpacity}>
        <path
          d={`M -40 790 C 10 ${742 + Math.sin(frame / 14) * 12} 70 760 96 790 C 132 764 176 ${772 + Math.cos(frame / 16) * 10} 206 804 L 206 840 L -40 840 Z`}
          fill="#0A0212"
          filter="url(#s4-shadow-blur)"
        />
        <circle cx="48" cy="770" r="5" fill="#FDE047" opacity={0.6 + blinkA * 0.4} />
        <circle cx="74" cy="774" r="5" fill="#FDE047" opacity={0.6 + blinkA * 0.4} />
      </g>

      {/* Hand reaching from the right edge */}
      <g
        transform={`translate(${362 + handBob * 20 + (1 - shadowsOpacity) * 90} ${560 + handBob2 * 16}) rotate(${-8 + handBob * 9})`}
        opacity={0.92 * shadowsOpacity}
      >
        <path
          d="M 120 380 C 88 268 54 186 18 118"
          fill="none"
          stroke="url(#s4-shadow-hand)"
          strokeWidth="62"
          strokeLinecap="round"
          filter="url(#s4-shadow-blur)"
        />
        <path
          d="M 18 118 C -6 78 -26 44 -22 10"
          fill="none"
          stroke="url(#s4-shadow-hand)"
          strokeWidth="22"
          strokeLinecap="round"
          filter="url(#s4-shadow-blur)"
        />
        <path
          d={`M 18 118 C 6 68 ${-2 + handBob * 8} 22 -4 -8`}
          fill="none"
          stroke="url(#s4-shadow-hand)"
          strokeWidth="22"
          strokeLinecap="round"
          filter="url(#s4-shadow-blur)"
        />
        <path
          d={`M 24 120 C 26 70 ${36 + handBob * 10} 26 40 -2`}
          fill="none"
          stroke="url(#s4-shadow-hand)"
          strokeWidth="21"
          strokeLinecap="round"
          filter="url(#s4-shadow-blur)"
        />
        <path
          d={`M 34 126 C 54 88 ${68 + handBob2 * 8} 54 76 24`}
          fill="none"
          stroke="url(#s4-shadow-hand)"
          strokeWidth="19"
          strokeLinecap="round"
          filter="url(#s4-shadow-blur)"
        />
        {/* Magenta rim light on the knuckles */}
        <path
          d="M 36 130 C 46 110 58 96 70 86"
          fill="none"
          stroke="#E879F9"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.38"
        />
      </g>

      {/* Smaller hand reaching from the left */}
      <g
        transform={`translate(${86 + handBob2 * 18 - (1 - shadowsOpacity) * 90} ${646 + handBob * 18}) rotate(${9 + handBob2 * 10})`}
        opacity={0.82 * shadowsOpacity}
      >
        <path
          d="M -70 260 C -48 176 -18 116 8 78"
          fill="none"
          stroke="url(#s4-shadow-hand)"
          strokeWidth="48"
          strokeLinecap="round"
          filter="url(#s4-shadow-blur)"
        />
        <path
          d={`M 8 78 C 0 42 ${10 + handBob * 8} 14 14 -8`}
          fill="none"
          stroke="url(#s4-shadow-hand)"
          strokeWidth="18"
          strokeLinecap="round"
          filter="url(#s4-shadow-blur)"
        />
        <path
          d={`M 12 80 C 20 42 ${32 + handBob2 * 8} 18 38 -2`}
          fill="none"
          stroke="url(#s4-shadow-hand)"
          strokeWidth="17"
          strokeLinecap="round"
          filter="url(#s4-shadow-blur)"
        />
        <path
          d="M 16 84 C 38 56 52 36 60 12"
          fill="none"
          stroke="url(#s4-shadow-hand)"
          strokeWidth="16"
          strokeLinecap="round"
          filter="url(#s4-shadow-blur)"
        />
        <path d="M 14 86 C 28 76 40 76 48 84" fill="none" stroke="#F0ABFC" strokeWidth="3.5" strokeLinecap="round" opacity="0.35" />
      </g>

      {/* Floating pairs of watching eyes */}
      <g transform={`translate(${300 + Math.sin(frame / 31) * 16} ${482 + Math.cos(frame / 25) * 12})`}>
        {[0, 1].map((eye) => (
          <g key={eye} transform={`translate(${eye * 36} 0)`}>
            <ellipse rx="16" ry={10 * blinkB + 0.8} fill="#FDF4FF" filter="url(#s4-eye-glow)" opacity="0.92" />
            <circle cx={Math.sin(frame * 0.2) * 5} r={6 * blinkB} fill="#BE185D" />
            <circle cx={Math.sin(frame * 0.2) * 5} r={2.6 * blinkB} fill="#1E0710" />
          </g>
        ))}
      </g>
      <g transform={`translate(${26 + Math.cos(frame / 27) * 8} ${408 + Math.sin(frame / 23) * 10})`}>
        {[0, 1].map((eye) => (
          <g key={eye} transform={`translate(${eye * 30} 0)`}>
            <ellipse rx="13" ry={8 * blinkA + 0.8} fill="#FEF08A" filter="url(#s4-eye-glow)" opacity="0.88" />
            <circle cx={Math.cos(frame * 0.22) * 4} r={5 * blinkA} fill="#7E22CE" />
            <circle cx={Math.cos(frame * 0.22) * 4} r={2 * blinkA} fill="#1E0710" />
          </g>
        ))}
      </g>

      {/* Phantom audio waves ("oyes ruidos que no están", local 411+) */}
      {soundsOpacity > 0.01 && (
        <g opacity={soundsOpacity}>
          {[0, 1, 2].map((arc) => {
            const r = 34 + ((frame * 2.2 + arc * 42) % 130);
            const alpha = Math.max(0, 1 - (r - 34) / 130);
            return (
              <g key={arc} opacity={alpha * 0.85}>
                <path
                  d={`M ${20} ${310 - r * 0.7} Q ${20 + r * 0.85} 310 ${20} ${310 + r * 0.7}`}
                  fill="none"
                  stroke="#67E8F9"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${PANE_W - 20} ${310 - r * 0.7} Q ${PANE_W - 20 - r * 0.85} 310 ${PANE_W - 20} ${310 + r * 0.7}`}
                  fill="none"
                  stroke="#F0ABFC"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
          <g transform="translate(132 184)">
            <rect width="182" height="32" rx="10" fill="rgba(24, 6, 36, 0.88)" stroke="#67E8F9" strokeWidth="1.5" />
            <text
              x="91"
              y="21"
              textAnchor="middle"
              fill="#A5F3FC"
              fontFamily='"JetBrains Mono", Consolas, monospace'
              fontSize="14"
              fontWeight="700"
              letterSpacing="1"
            >
              RUIDO FANTASMA
            </text>
          </g>
        </g>
      )}

      {/* Shadow tendrils curling from the top corners */}
      {[0, 1, 2].map((index) => {
        const sway = Math.sin(frame / (20 + index * 4) + index * 1.6) * 22;
        return (
          <path
            key={index}
            d={`M ${-20 + index * 26} -10 C ${18 + index * 20} ${52 + sway} ${-8 + index * 28} ${112 + sway} ${20 + index * 24} ${168 + sway * 0.6}`}
            fill="none"
            stroke="#180423"
            strokeWidth={14 - index * 2}
            strokeLinecap="round"
            opacity="0.85"
            filter="url(#s4-shadow-blur)"
          />
        );
      })}

      {/* Glitch bars */}
      {[0, 1, 2, 3].map((index) => {
        const y = 80 + ((seeded(index * 5.1 + 2) * 680 + frame * (1.2 + index * 0.4)) % 690);
        return (
          <rect
            key={index}
            x={seeded(index * 7.3 + 1) * 140}
            y={y}
            width={150 + seeded(index * 2.3) * 180}
            height={5 + index * 2}
            fill={index % 2 === 0 ? '#F0ABFC' : '#67E8F9'}
            opacity={0.2 + 0.18 * Math.sin(frame / 6 + index * 1.3)}
          />
        );
      })}
    </svg>
  );
};

const PaneLabel: React.FC<{
  readonly label: string;
  readonly sub: string;
  readonly weird?: boolean;
  readonly frame: number;
}> = ({label, sub, weird = false, frame}) => {
  const accent = weird ? '#F0ABFC' : '#7DD3FC';
  const pulse = 0.5 + 0.5 * Math.sin(frame / 9 + (weird ? 1.4 : 0));
  const glitchX = weird ? Math.sin(frame * 0.37) * 2.2 : 0;

  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: 22,
          left: 20,
          right: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 7,
          fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 16px 11px',
            borderRadius: 16,
            background: weird ? 'rgba(45, 10, 52, 0.86)' : 'rgba(8, 32, 52, 0.86)',
            border: `1.5px solid ${accent}66`,
            boxShadow: weird
              ? '0 8px 24px rgba(0,0,0,0.38), 0 0 20px rgba(232,121,249,0.25)'
              : '0 8px 24px rgba(0,0,0,0.38), 0 0 20px rgba(125,211,252,0.2)',
            fontSize: 25,
            fontWeight: 800,
            letterSpacing: 2.2,
            color: weird ? '#FDF4FF' : '#E0F2FE',
            textShadow: weird
              ? '3px 0 0 rgba(239,68,68,0.65), -3px 0 0 rgba(34,211,238,0.65)'
              : '0 0 14px rgba(125,211,252,0.4)',
            translate: `${glitchX}px 0px`,
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: '50%',
              background: accent,
              boxShadow: `0 0 14px ${accent}`,
              opacity: 0.45 + pulse * 0.55,
            }}
          />
          {label}
        </span>
        <span
          style={{
            fontFamily: '"JetBrains Mono", Consolas, monospace',
            fontSize: 21,
            fontWeight: 700,
            color: accent,
            opacity: 0.82,
            letterSpacing: 1.5,
          }}
        >
          {weird ? '??%' : 'OK'}
        </span>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 20,
          right: 20,
          bottom: 20,
          textAlign: 'center',
          zIndex: 7,
          fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 2.6,
          color: weird ? 'rgba(253, 244, 255, 0.72)' : 'rgba(224, 242, 254, 0.72)',
          textShadow: weird
            ? '2px 0 0 rgba(239,68,68,0.6), -2px 0 0 rgba(34,211,238,0.55)'
            : '0 2px 10px rgba(0,0,0,0.6)',
          translate: `${weird ? Math.cos(frame * 0.31) * 2 : 0}px 0px`,
        }}
      >
        {sub}
      </div>
    </>
  );
};

export const Scene4Hallucinations: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = interpolate(frame, [0, SCENE_DURATION], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Beats synced to narration (scene starts at global 2147):
  // 0-301: "A las 72 horas, la realidad empieza a romperse en tu cabeza."
  // 301-411: "Ves sombras que se mueven,"
  // 411-545: "oyes ruidos que no están."
  // 545-777: "Tu cerebro confunde lo real con lo imaginado."
  const breakBeat = clamp01((frame - 90) / 180);
  const shadowsBeat = clamp01((frame - 295) / 36);
  const soundsBeat = clamp01((frame - 411) / 32);
  const confusionBeat = clamp01((frame - 545) / 40);
  const intensity = 0.25 + breakBeat * 0.75;
  const enter = spring({frame, fps, config: {damping: 18, stiffness: 210, mass: 0.7}});

  const turbulenceSeed = Math.floor(frame / 4) % 9;
  const warpBurst = Math.pow(0.5 + 0.5 * Math.sin(frame * 0.17 + 0.6), 2);
  const warpScale = 1 + intensity * (10 + warpBurst * 20);
  const warpSkew = Math.sin(frame / 25) * (0.4 + intensity * 2.2);
  const warpRotate = Math.sin(frame / 37 + 0.8) * (0.3 + intensity * 1.1);
  const warpScaleCss = 1.01 + breakBeat * 0.025 + Math.sin(frame / 19) * 0.008;

  const rightCharX = Math.sin(frame * 0.21) * 7;
  const rightCharY = Math.cos(frame * 0.13) * 5;
  const rightCharRotate = Math.sin(frame * 0.17) * 2.1 + Math.sin(frame / 21) * 1.2;

  const vsBob = Math.sin(frame / 26) * 9;
  const vsPulse = 1 + Math.sin(frame / 11) * 0.04;

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#06060c'}}>
      <BackgroundScene variant="split" sceneDuration={SCENE_DURATION} idPrefix="s4-bg" grain={0.16} />

      {/* Hidden SVG filter that drives the hallucination warp on the right pane */}
      <svg width="0" height="0" style={{position: 'absolute'}}>
        <defs>
          <filter id="s4-warp" x="-15%" y="-10%" width="130%" height="120%" colorInterpolationFilters="sRGB">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.011 0.023"
              numOctaves="1"
              seed={turbulenceSeed}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={warpScale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="warped"
            />
          </filter>
        </defs>
      </svg>

      {/* Comparison header */}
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
          letterSpacing: 2.6,
          color: 'rgba(245, 208, 254, 0.82)',
          textShadow: '0 0 18px rgba(232, 121, 249, 0.35)',
          zIndex: 25,
        }}
      >
        <span>MISMA HABITACIÓN · DOS REALIDADES</span>
        <span
          style={{
            padding: '8px 16px 9px',
            borderRadius: 14,
            border: '1.5px solid rgba(248, 113, 113, 0.55)',
            background: 'rgba(30, 12, 18, 0.72)',
            color: '#FCA5A5',
            fontSize: 23,
            letterSpacing: 2,
          }}
        >
          72 H
        </span>
      </div>

      {/* LEFT: orderly reality */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: PANE_TOP,
          width: PANE_W,
          height: PANE_H,
          borderRadius: 28,
          overflow: 'hidden',
          border: '2px solid rgba(125, 211, 252, 0.42)',
          boxShadow: '0 28px 64px rgba(0, 0, 0, 0.5), 0 0 46px rgba(34, 211, 238, 0.14)',
          translate: `${-(1 - enter) * 28}px 0px`,
          zIndex: 10,
        }}
      >
        <RoomArt weird={false} frame={frame} prefix="s4-left" />
        <div
          style={{
            position: 'absolute',
            left: CHAR_LEFT,
            top: CHAR_TOP + Math.sin(frame / 48) * 2.5,
            width: CHAR_W,
            height: CHAR_H,
            rotate: `${Math.sin(frame / 74) * 0.7}deg`,
            filter: 'saturate(0.88) brightness(0.98)',
            zIndex: 4,
          }}
        >
          <Character
            idPrefix="s4-left-char"
            expression="tired"
            darkCircles={0.9}
            xrayMode="none"
            gaze="center"
          />
        </div>
        <PaneLabel label="REALIDAD" sub="ENTORNO ORDENADO" frame={frame} />
      </div>

      {/* RIGHT: the same room, broken by 72 hours without sleep */}
      <div
        style={{
          position: 'absolute',
          left: 554,
          top: PANE_TOP,
          width: PANE_W,
          height: PANE_H,
          borderRadius: 28,
          overflow: 'hidden',
          border: '2px solid rgba(232, 121, 249, 0.55)',
          boxShadow: '0 28px 64px rgba(0, 0, 0, 0.55), 0 0 52px rgba(232, 121, 249, 0.2)',
          translate: `${(1 - enter) * 28}px 0px`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `scale(${warpScaleCss}) skew(${warpSkew}deg, 0deg) rotate(${warpRotate}deg)`,
            filter: `url(#s4-warp) saturate(${1.12 + progress * 0.18}) contrast(1.05)`,
            transformOrigin: '50% 50%',
          }}
        >
          <RoomArt weird frame={frame} prefix="s4-right" />

          {/* Ghost after-images of the character (enter on "Ves sombras que se mueven") */}
          <div
            style={{
              position: 'absolute',
              left: CHAR_LEFT + 20 + Math.sin(frame / 17) * 14,
              top: CHAR_TOP + 8 + Math.cos(frame / 15) * 10,
              width: CHAR_W,
              height: CHAR_H,
              opacity: 0.28 * shadowsBeat,
              filter: 'blur(5px) hue-rotate(55deg)',
              rotate: `${6 + Math.sin(frame / 19) * 5}deg`,
              zIndex: 3,
            }}
          >
            <Character
              idPrefix="s4-ghost-a"
              expression="hallucinating"
              darkCircles={1}
              xrayMode="none"
            />
          </div>
          <div
            style={{
              position: 'absolute',
              left: CHAR_LEFT - 22 + Math.cos(frame / 14) * 12,
              top: CHAR_TOP - 4 + Math.sin(frame / 18) * 9,
              width: CHAR_W,
              height: CHAR_H,
              opacity: 0.24 * shadowsBeat,
              filter: 'blur(7px) hue-rotate(-40deg)',
              rotate: `${-7 + Math.cos(frame / 16) * 5}deg`,
              zIndex: 3,
            }}
          >
            <Character
              idPrefix="s4-ghost-b"
              expression="hallucinating"
              darkCircles={1}
              xrayMode="none"
            />
          </div>

          <div
            style={{
              position: 'absolute',
              left: CHAR_LEFT + rightCharX,
              top: CHAR_TOP + rightCharY,
              width: CHAR_W,
              height: CHAR_H,
              rotate: `${rightCharRotate}deg`,
              zIndex: 4,
            }}
          >
            <Character
              idPrefix="s4-right-char"
              expression="hallucinating"
              darkCircles={1}
              xrayMode="none"
            />
          </div>
        </div>

        <HallucinationOverlay
          frame={frame}
          shadowsOpacity={shadowsBeat}
          soundsOpacity={soundsBeat}
        />
        <PaneLabel
          label={confusionBeat > 0.5 && Math.floor(frame / 22) % 2 === 0 ? '¿REALIDAD?' : 'ALUCINACIÓN'}
          sub={
            confusionBeat > 0.5
              ? 'CONFUSIÓN PERCEPTIVA'
              : soundsBeat > 0.5
                ? 'RUIDOS INEXISTENTES'
                : shadowsBeat > 0.5
                  ? 'SOMBRAS EN MOVIMIENTO'
                  : 'DISTORSIÓN INICIAL'
          }
          weird
          frame={frame}
        />
      </div>

      {/* Split-screen divider and VS marker */}
      <div
        style={{
          position: 'absolute',
          left: 539,
          top: PANE_TOP + 8,
          width: 3,
          height: PANE_H - 16,
          borderRadius: 2,
          background:
            'linear-gradient(180deg, rgba(125,211,252,0.9) 0%, rgba(232,121,249,0.9) 50%, rgba(248,113,113,0.9) 100%)',
          boxShadow: '0 0 18px rgba(232, 121, 249, 0.5)',
          opacity: 0.85,
          zIndex: 20,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 540,
          top: PANE_TOP + PANE_H / 2 - 36 + vsBob,
          width: 72,
          height: 72,
          translate: '-50% 0',
          borderRadius: '50%',
          background: '#0B0A16',
          border: '2.5px solid rgba(232, 121, 249, 0.85)',
          boxShadow:
            '0 0 0 5px rgba(11,10,22,0.9), 0 0 30px rgba(232, 121, 249, 0.42), -6px 0 0 -2px rgba(34,211,238,0.35), 6px 0 0 -2px rgba(248,113,113,0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
          fontSize: 25,
          fontWeight: 900,
          letterSpacing: 0.5,
          color: '#FDF4FF',
          zIndex: 22,
          scale: vsPulse,
        }}
      >
        VS
      </div>

      <StatBadge text="72 h · alucinaciones activas" tone="red" top={1522} delay={-4} fontSize={46} />
    </div>
  );
};
