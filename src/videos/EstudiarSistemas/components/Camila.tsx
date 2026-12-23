import {createContext, useContext, useId, type ReactNode} from 'react';

export type CamilaMood = 'curious' | 'tired' | 'amazed' | 'happy';

type HeadProps = {
  readonly mood: CamilaMood;
  readonly gazeX?: number;
  readonly gazeY?: number;
  readonly headTilt?: number;
};

const CamilaPrefixContext = createContext<string>('camila');

/**
 * Generates an instance-unique SVG gradient ID prefix so multiple scenes, beats,
 * or Remotion Studio thumbnails never collide and drop url(#...) fills.
 */
export const CamilaScope: React.FC<{readonly children: ReactNode}> = ({children}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <CamilaPrefixContext.Provider value={`cm-${uid}`}>
      {children}
    </CamilaPrefixContext.Provider>
  );
};

export const useCamilaPrefix = (): string => useContext(CamilaPrefixContext);

/**
 * Shared SVG gradient definitions for Camila so every pose and scene renders
 * with multi-stop volumetric skin, hair, iris, jacket, and sweater shading.
 * Must be placed inside a parent <defs> block within <CamilaScope>.
 */
export const CamilaDefs: React.FC = () => {
  const p = useCamilaPrefix();
  return (
    <>
      <linearGradient id={`${p}-skin`} x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor="#FFE1C4" />
        <stop offset="44%" stopColor="#F4BE96" />
        <stop offset="78%" stopColor="#DE986F" />
        <stop offset="100%" stopColor="#BC7456" />
      </linearGradient>
      <radialGradient id={`${p}-hand`} cx="35%" cy="32%" r="70%">
        <stop offset="0%" stopColor="#FFE0C2" />
        <stop offset="55%" stopColor="#EDAF86" />
        <stop offset="100%" stopColor="#C17859" />
      </radialGradient>
      <linearGradient id={`${p}-neck`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9C5B43" />
        <stop offset="45%" stopColor="#D28B65" />
        <stop offset="100%" stopColor="#ECAB83" />
      </linearGradient>
      <linearGradient id={`${p}-hair`} x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor="#633723" />
        <stop offset="48%" stopColor="#3D2115" />
        <stop offset="100%" stopColor="#1D0E09" />
      </linearGradient>
      <linearGradient id={`${p}-hair-hi`} x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stopColor="#9A5B3A" stopOpacity="0" />
        <stop offset="48%" stopColor="#B8734A" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#9A5B3A" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${p}-jacket`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#5D8A1E" />
        <stop offset="45%" stopColor="#3F6212" />
        <stop offset="100%" stopColor="#1F3509" />
      </linearGradient>
      <linearGradient id={`${p}-sleeve`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#4D7C0F" />
        <stop offset="65%" stopColor="#365314" />
        <stop offset="100%" stopColor="#1E300B" />
      </linearGradient>
      <linearGradient id={`${p}-shirt`} x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="55%" stopColor="#FDE68A" />
        <stop offset="100%" stopColor="#E5C068" />
      </linearGradient>
      <radialGradient id={`${p}-iris`} cx="42%" cy="38%" r="70%">
        <stop offset="0%" stopColor="#B77A45" />
        <stop offset="55%" stopColor="#6E3B20" />
        <stop offset="100%" stopColor="#2F160B" />
      </radialGradient>
      <radialGradient id={`${p}-eye-white`} cx="50%" cy="40%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#E5D3CA" />
      </radialGradient>
      <radialGradient id={`${p}-cheek`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F47272" stopOpacity="0.52" />
        <stop offset="100%" stopColor="#F47272" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${p}-dc`} cx="50%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.72" />
        <stop offset="55%" stopColor="#7E3F9B" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#3B1B5C" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${p}-bag`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FBBF24" />
        <stop offset="55%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#92400E" />
      </linearGradient>
    </>
  );
};

/** Shaded olive jacket sleeve + inner cuff rim. */
export const CamilaArm: React.FC<{readonly d: string; readonly width?: number}> = ({
  d,
  width = 38,
}) => {
  const p = useCamilaPrefix();
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke="rgba(12, 22, 6, 0.35)"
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

/** Shaded warm skin hand. */
export const CamilaHand: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly r?: number;
}> = ({cx, cy, r = 18}) => {
  const p = useCamilaPrefix();
  return <circle cx={cx} cy={cy} r={r} fill={`url(#${p}-hand)`} />;
};

/**
 * Volumetric head/face for Camila (warm 4-stop skin gradient, chin shadow,
 * detailed iris eyes, highlighted chestnut hair).
 */
export const CamilaHead: React.FC<HeadProps> = ({
  mood,
  gazeX = 0,
  gazeY = 0,
  headTilt = 0,
}) => {
  const p = useCamilaPrefix();
  const wide = mood === 'amazed';
  const tired = mood === 'tired';
  const happy = mood === 'happy' || mood === 'amazed';

  return (
    <g transform={`rotate(${headTilt} 150 130)`}>
      {/* Ponytail & amber hair scrunchy */}
      <path
        d="M 80 78 C 48 96 44 170 62 218 C 84 214 94 182 98 150 Z"
        fill={`url(#${p}-hair)`}
      />
      <circle cx="84" cy="76" r="16" fill={`url(#${p}-bag)`} />

      {/* Ears & neck with chin cast shadow */}
      <ellipse cx="92" cy="108" rx="12" ry="20" fill={`url(#${p}-skin)`} />
      <ellipse cx="208" cy="108" rx="12" ry="20" fill={`url(#${p}-skin)`} />
      <rect x="128" y="152" width="44" height="44" rx="16" fill={`url(#${p}-neck)`} />

      {/* Face silhouette with subtle rim light */}
      <path
        d="M 94 94 C 94 42 122 18 150 18 C 178 18 206 42 206 94 C 206 136 184 166 150 172 C 116 166 94 136 94 94 Z"
        fill={`url(#${p}-skin)`}
        stroke="#FFE8D6"
        strokeOpacity="0.22"
        strokeWidth="2"
      />

      {/* Rosy cheek blush */}
      <ellipse cx="114" cy="122" rx="18" ry="11" fill={`url(#${p}-cheek)`} opacity={tired ? 0.35 : 0.9} />
      <ellipse cx="186" cy="122" rx="18" ry="11" fill={`url(#${p}-cheek)`} opacity={tired ? 0.35 : 0.9} />

      {/* Subtle purple under-eye shadows when tired */}
      {tired && (
        <>
          <ellipse cx="124" cy="113" rx="20" ry="8" fill={`url(#${p}-dc)`} />
          <ellipse cx="176" cy="113" rx="20" ry="8" fill={`url(#${p}-dc)`} />
        </>
      )}

      {/* Detailed sclera + multi-stop iris + specular glints */}
      <ellipse cx="124" cy="98" rx="13.5" ry={wide ? 12 : tired ? 6.5 : 9.8} fill={`url(#${p}-eye-white)`} />
      <ellipse cx="176" cy="98" rx="13.5" ry={wide ? 12 : tired ? 6.5 : 9.8} fill={`url(#${p}-eye-white)`} />
      <circle cx={124 + gazeX} cy={98 + gazeY} r="6.4" fill={`url(#${p}-iris)`} />
      <circle cx={176 + gazeX} cy={98 + gazeY} r="6.4" fill={`url(#${p}-iris)`} />
      <circle cx={124 + gazeX} cy={98 + gazeY} r="3.1" fill="#1C0C07" />
      <circle cx={176 + gazeX} cy={98 + gazeY} r="3.1" fill="#1C0C07" />
      <circle cx={126.5 + gazeX} cy={95 + gazeY} r="2.3" fill="#FFFFFF" opacity="0.92" />
      <circle cx={178.5 + gazeX} cy={95 + gazeY} r="2.3" fill="#FFFFFF" opacity="0.92" />

      {/* Upper eyelid crease */}
      <path
        d={`M 110 ${90 + (tired ? 3 : 0)} Q 124 ${84 + (tired ? 4 : 0)} 138 ${90 + (tired ? 3 : 0)}`}
        fill="none"
        stroke="#8C4E3E"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d={`M 162 ${90 + (tired ? 3 : 0)} Q 176 ${84 + (tired ? 4 : 0)} 190 ${90 + (tired ? 3 : 0)}`}
        fill="none"
        stroke="#8C4E3E"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Eyebrows */}
      <path
        d={
          tired
            ? 'M 108 84 Q 124 89 140 80'
            : wide
              ? 'M 108 77 Q 124 67 140 77'
              : 'M 108 80 Q 124 74 140 80'
        }
        fill="none"
        stroke="#2E180F"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d={
          tired
            ? 'M 160 80 Q 176 89 192 84'
            : wide
              ? 'M 160 77 Q 176 67 192 77'
              : 'M 160 80 Q 176 74 192 80'
        }
        fill="none"
        stroke="#2E180F"
        strokeWidth="4.6"
        strokeLinecap="round"
      />

      {/* Nose & Mouth */}
      <path d="M 149 102 Q 155 117 146 122" fill="none" stroke="#B7704F" strokeWidth="3.8" strokeLinecap="round" />
      {happy ? (
        <path d="M 128 136 Q 150 156 172 136" fill="none" stroke="#7A2E2E" strokeWidth="5" strokeLinecap="round" />
      ) : tired ? (
        <path d="M 134 144 Q 150 137 166 144" fill="none" stroke="#7A2E2E" strokeWidth="4.5" strokeLinecap="round" />
      ) : (
        <path d="M 134 139 Q 150 148 166 139" fill="none" stroke="#7A2E2E" strokeWidth="4.8" strokeLinecap="round" />
      )}

      {/* Front hair volume + warm specular highlight */}
      <path
        d="M 88 94 C 86 38 114 4 150 4 C 188 4 214 38 212 94 C 198 62 174 44 138 56 C 118 64 102 74 88 94 Z"
        fill={`url(#${p}-hair)`}
      />
      <path
        d="M 108 38 C 130 16 170 16 192 38"
        fill="none"
        stroke={`url(#${p}-hair-hi)`}
        strokeWidth="8"
        strokeLinecap="round"
      />
    </g>
  );
};

/** Shaded olive-green jacket + layered cream sweater + lapels + optional backpack straps. */
export const CamilaTorso: React.FC<{readonly backpack?: boolean}> = ({backpack = false}) => {
  const p = useCamilaPrefix();
  return (
    <g>
      {backpack && (
        <rect x="42" y="196" width="216" height="232" rx="38" fill={`url(#${p}-bag)`} />
      )}
      <path
        d="M 54 216 C 34 276 28 400 30 500 L 270 500 C 272 400 266 276 246 216 C 218 194 182 186 150 186 C 118 186 82 194 54 216 Z"
        fill={`url(#${p}-jacket)`}
        stroke="#A3E635"
        strokeOpacity="0.16"
        strokeWidth="2.5"
      />
      <polygon points="112,188 188,188 174,500 126,500" fill={`url(#${p}-shirt)`} />
      <path d="M 112 188 L 96 290 L 122 330 L 126 500 L 114 500 L 106 320 L 82 280 Z" fill="#1F3509" opacity="0.6" />
      <path d="M 188 188 L 204 290 L 178 330 L 174 500 L 186 500 L 194 320 L 218 280 Z" fill="#1F3509" opacity="0.6" />
      {backpack && (
        <>
          <path d="M 82 196 L 72 370" stroke={`url(#${p}-bag)`} strokeWidth="20" strokeLinecap="round" />
          <path d="M 218 196 L 228 370" stroke={`url(#${p}-bag)`} strokeWidth="20" strokeLinecap="round" />
        </>
      )}
    </g>
  );
};
