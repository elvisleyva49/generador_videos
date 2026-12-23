import {createContext, useContext, useId, type ReactNode} from 'react';

export type MateoMood = 'normal' | 'tickle' | 'holding' | 'pain' | 'relieved' | 'happy';

type HeadProps = {
  readonly mood: MateoMood;
  readonly puffed?: number;
  readonly redEye?: number;
  readonly gazeX?: number;
  readonly gazeY?: number;
  readonly headTilt?: number;
};

const MateoPrefixContext = createContext<string>('mateo');

/** Instance-scoped gradient ID provider so multi-scene renders never collide. */
export const MateoScope: React.FC<{readonly children: ReactNode}> = ({children}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <MateoPrefixContext.Provider value={`mt-${uid}`}>
      {children}
    </MateoPrefixContext.Provider>
  );
};

export const useMateoPrefix = (): string => useContext(MateoPrefixContext);

export const MateoDefs: React.FC = () => {
  const p = useMateoPrefix();
  return (
    <>
      <linearGradient id={`${p}-skin`} x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor="#FFE2C8" />
        <stop offset="44%" stopColor="#F3BA90" />
        <stop offset="78%" stopColor="#D89167" />
        <stop offset="100%" stopColor="#B56E4F" />
      </linearGradient>
      <radialGradient id={`${p}-hand`} cx="35%" cy="32%" r="70%">
        <stop offset="0%" stopColor="#FFE2C8" />
        <stop offset="55%" stopColor="#EAAC82" />
        <stop offset="100%" stopColor="#BA7253" />
      </radialGradient>
      <linearGradient id={`${p}-neck`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#94533C" />
        <stop offset="48%" stopColor="#CE8660" />
        <stop offset="100%" stopColor="#E9A77F" />
      </linearGradient>
      <linearGradient id={`${p}-hair`} x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor="#3B241A" />
        <stop offset="50%" stopColor="#22130E" />
        <stop offset="100%" stopColor="#0F0806" />
      </linearGradient>
      <linearGradient id={`${p}-hair-hi`} x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor="#6D4532" stopOpacity="0" />
        <stop offset="50%" stopColor="#855640" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#6D4532" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${p}-sweater`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#3B82F6" />
        <stop offset="52%" stopColor="#1D4ED8" />
        <stop offset="100%" stopColor="#1E3A8A" />
      </linearGradient>
      <linearGradient id={`${p}-sleeve`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="65%" stopColor="#1E40AF" />
        <stop offset="100%" stopColor="#172554" />
      </linearGradient>
      <linearGradient id={`${p}-pants`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="65%" stopColor="#1E293B" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
      <linearGradient id={`${p}-shoe`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="100%" stopColor="#1E293B" />
      </linearGradient>
      <radialGradient id={`${p}-iris`} cx="42%" cy="38%" r="70%">
        <stop offset="0%" stopColor="#7C5238" />
        <stop offset="55%" stopColor="#4A2B1B" />
        <stop offset="100%" stopColor="#1F1009" />
      </radialGradient>
      <radialGradient id={`${p}-eye-white`} cx="50%" cy="40%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#E4D2C9" />
      </radialGradient>
      <radialGradient id={`${p}-cheek`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#EF4444" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
      </radialGradient>
    </>
  );
};

export const MateoArm: React.FC<{readonly d: string; readonly width?: number}> = ({
  d,
  width = 38,
}) => {
  const p = useMateoPrefix();
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke="rgba(10, 18, 42, 0.36)"
        strokeWidth={width + 4}
        strokeLinecap="round"
      />
      <path
        d={d}
        fill="none"
        stroke={`url(#${p}-sleeve)`}
        strokeWidth={width}
        strokeLinecap="round"
      />
    </g>
  );
};

export const MateoHand: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly r?: number;
}> = ({cx, cy, r = 18}) => {
  const p = useMateoPrefix();
  return <circle cx={cx} cy={cy} r={r} fill={`url(#${p}-hand)`} />;
};

/**
 * Complete lower body (legs + grounded sneakers) inside Mateo's local coordinate system
 * (torso spans y=186..470; legs extend cleanly from y=462 down to sneaker soles at y=735).
 */
export const MateoLegs: React.FC<{readonly stride?: number}> = ({stride = 0}) => {
  const p = useMateoPrefix();
  return (
    <g>
      {/* Waist belt / hem band */}
      <rect x="64" y="454" width="172" height="24" rx="8" fill="#0F172A" />

      {/* Left & Right trouser legs */}
      <path
        d={`M 68 468 L ${72 - stride} 695 L ${130 - stride} 695 L 146 472 Z`}
        fill={`url(#${p}-pants)`}
        stroke="#64748B"
        strokeOpacity="0.16"
        strokeWidth="2"
      />
      <path
        d={`M 154 472 L ${170 + stride} 695 L ${228 + stride} 695 L 232 468 Z`}
        fill={`url(#${p}-pants)`}
        stroke="#64748B"
        strokeOpacity="0.16"
        strokeWidth="2"
      />

      {/* Sneakers with white rubber sole grounded cleanly */}
      <g transform={`translate(${-stride} 0)`}>
        <path d="M 52 720 C 52 694 74 686 102 686 C 126 686 134 698 134 720 Z" fill={`url(#${p}-shoe)`} />
        <rect x="48" y="718" width="90" height="16" rx="7" fill="#F8FAFC" />
      </g>
      <g transform={`translate(${stride} 0)`}>
        <path d="M 166 720 C 166 694 174 686 198 686 C 226 686 248 694 248 720 Z" fill={`url(#${p}-shoe)`} />
        <rect x="162" y="718" width="90" height="16" rx="7" fill="#F8FAFC" />
      </g>
    </g>
  );
};

export const MateoTorso: React.FC = () => {
  const p = useMateoPrefix();
  return (
    <g>
      <path
        d="M 54 216 C 36 274 36 392 48 470 L 252 470 C 264 392 264 274 246 216 C 218 194 182 186 150 186 C 118 186 82 194 54 216 Z"
        fill={`url(#${p}-sweater)`}
        stroke="#93C5FD"
        strokeOpacity="0.2"
        strokeWidth="2.5"
      />
      {/* Crisp white collar peek under crewneck */}
      <path d="M 116 188 Q 150 218 184 188" fill="none" stroke="#F8FAFC" strokeWidth="9" strokeLinecap="round" />
    </g>
  );
};

export const MateoHead: React.FC<HeadProps> = ({
  mood,
  puffed = 0,
  redEye = 0,
  gazeX = 0,
  gazeY = 0,
  headTilt = 0,
}) => {
  const p = useMateoPrefix();
  const holding = mood === 'holding';
  const pain = mood === 'pain';
  const tickle = mood === 'tickle';
  const happy = mood === 'happy' || mood === 'relieved';
  const squeeze = holding || pain;

  return (
    <g transform={`rotate(${headTilt} 150 130)`}>
      {/* Ears & neck */}
      <ellipse cx="92" cy="108" rx="12" ry="20" fill={`url(#${p}-skin)`} />
      <ellipse cx="208" cy="108" rx="12" ry="20" fill={`url(#${p}-skin)`} />
      <rect x="128" y="152" width="44" height="44" rx="16" fill={`url(#${p}-neck)`} />

      {/* Face silhouette */}
      <path
        d="M 94 94 C 94 42 122 18 150 18 C 178 18 206 42 206 94 C 206 136 184 166 150 172 C 116 166 94 136 94 94 Z"
        fill={`url(#${p}-skin)`}
        stroke="#FFE8D6"
        strokeOpacity="0.22"
        strokeWidth="2"
      />

      {/* Puffed / flushed cheeks when trapping pressure */}
      <ellipse
        cx={112 - puffed * 4}
        cy="125"
        rx={18 + puffed * 10}
        ry={11 + puffed * 7}
        fill={`url(#${p}-cheek)`}
        opacity={0.45 + puffed * 0.55}
      />
      <ellipse
        cx={188 + puffed * 4}
        cy="125"
        rx={18 + puffed * 10}
        ry={11 + puffed * 7}
        fill={`url(#${p}-cheek)`}
        opacity={0.45 + puffed * 0.55}
      />

      {/* Eyes */}
      {squeeze ? (
        <>
          <path d="M 110 92 L 136 100 L 110 107" fill="none" stroke="#22130E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 190 92 L 164 100 L 190 107" fill="none" stroke="#22130E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <ellipse cx="124" cy="98" rx="13.5" ry={tickle ? 7.5 : 9.8} fill={`url(#${p}-eye-white)`} />
          <ellipse cx="176" cy="98" rx="13.5" ry={tickle ? 7.5 : 9.8} fill={`url(#${p}-eye-white)`} />
          {redEye > 0.05 && (
            <path
              d="M 164 98 Q 170 94 174 97 M 184 102 Q 179 98 176 100"
              fill="none"
              stroke="#EF4444"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity={redEye}
            />
          )}
          <circle cx={124 + gazeX} cy={98 + gazeY} r="6.2" fill={`url(#${p}-iris)`} />
          <circle cx={176 + gazeX} cy={98 + gazeY} r="6.2" fill={`url(#${p}-iris)`} />
          <circle cx={124 + gazeX} cy={98 + gazeY} r="3" fill="#120906" />
          <circle cx={176 + gazeX} cy={98 + gazeY} r="3" fill="#120906" />
          <circle cx={126.5 + gazeX} cy={95 + gazeY} r="2.2" fill="#FFFFFF" opacity="0.92" />
          <circle cx={178.5 + gazeX} cy={95 + gazeY} r="2.2" fill="#FFFFFF" opacity="0.92" />
        </>
      )}

      {/* Eyebrows */}
      <path
        d={
          squeeze
            ? 'M 106 84 Q 124 91 140 78'
            : tickle
              ? 'M 108 77 Q 124 85 140 79'
              : 'M 108 80 Q 124 73 140 80'
        }
        fill="none"
        stroke="#22130E"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d={
          squeeze
            ? 'M 160 78 Q 176 91 194 84'
            : tickle
              ? 'M 160 79 Q 176 85 192 77'
              : 'M 160 80 Q 176 73 192 80'
        }
        fill="none"
        stroke="#22130E"
        strokeWidth="4.6"
        strokeLinecap="round"
      />

      {/* Nose & Mouth */}
      <path d="M 149 102 Q 155 117 146 122" fill="none" stroke="#AD694A" strokeWidth="3.8" strokeLinecap="round" />
      {holding ? (
        <line x1="134" y1="142" x2="166" y2="142" stroke="#5A221E" strokeWidth="5.5" strokeLinecap="round" />
      ) : pain ? (
        <path d="M 132 146 Q 150 134 168 146" fill="none" stroke="#5A221E" strokeWidth="5" strokeLinecap="round" />
      ) : tickle ? (
        <ellipse cx="150" cy="143" rx="10" ry="7" fill="#5A221E" />
      ) : happy ? (
        <path d="M 128 136 Q 150 156 172 136" fill="none" stroke="#7A2E2E" strokeWidth="5" strokeLinecap="round" />
      ) : (
        <path d="M 134 139 Q 150 147 166 139" fill="none" stroke="#7A2E2E" strokeWidth="4.8" strokeLinecap="round" />
      )}

      {/* Short dark textured hair */}
      <path
        d="M 88 94 C 84 42 110 4 152 4 C 194 4 216 42 212 94 C 204 68 188 52 162 46 C 142 42 118 52 88 94 Z"
        fill={`url(#${p}-hair)`}
      />
      <path
        d="M 110 34 C 134 14 170 14 192 34"
        fill="none"
        stroke={`url(#${p}-hair-hi)`}
        strokeWidth="7"
        strokeLinecap="round"
      />
    </g>
  );
};
