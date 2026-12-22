export type CamilaMood = 'curious' | 'tired' | 'amazed' | 'happy';

type HeadProps = {
  readonly mood: CamilaMood;
  readonly gazeX?: number;
  readonly gazeY?: number;
  readonly headTilt?: number;
};

/**
 * Shared character head/face for Camila (chestnut tied hair, olive-green jacket,
 * cream shirt) so she keeps consistent identity across every scene pose and camera angle.
 */
export const CamilaHead: React.FC<HeadProps> = ({
  mood,
  gazeX = 0,
  gazeY = 0,
  headTilt = 0,
}) => {
  const wide = mood === 'amazed';
  const tired = mood === 'tired';
  const happy = mood === 'happy' || mood === 'amazed';

  return (
    <g transform={`rotate(${headTilt} 150 130)`}>
      {/* Ponytail / back chestnut hair */}
      <path
        d="M 80 78 C 52 95 46 165 62 214 C 82 210 92 180 96 150 Z"
        fill="#3E2316"
      />
      <circle cx="84" cy="76" r="16" fill="#F59E0B" />

      {/* Neck & ears */}
      <rect x="128" y="152" width="44" height="44" rx="16" fill="#F0BA92" />
      <ellipse cx="92" cy="108" rx="12" ry="20" fill="#F0BA92" />
      <ellipse cx="208" cy="108" rx="12" ry="20" fill="#F0BA92" />

      {/* Face */}
      <path
        d="M 94 94 C 94 42 122 18 150 18 C 178 18 206 42 206 94 C 206 136 184 166 150 172 C 116 166 94 136 94 94 Z"
        fill="#F0BA92"
      />

      {/* Rosy cheeks */}
      <ellipse cx="114" cy="122" rx="15" ry="8" fill="#FB7185" opacity={tired ? 0.14 : 0.34} />
      <ellipse cx="186" cy="122" rx="15" ry="8" fill="#FB7185" opacity={tired ? 0.14 : 0.34} />

      {/* Tired shadows at 2 AM */}
      {tired && (
        <>
          <ellipse cx="124" cy="112" rx="16" ry="6" fill="#7C3AED" opacity="0.28" />
          <ellipse cx="176" cy="112" rx="16" ry="6" fill="#7C3AED" opacity="0.28" />
        </>
      )}

      {/* Eyes */}
      <ellipse cx="124" cy="98" rx="13" ry={wide ? 12 : tired ? 6 : 9.5} fill="#FFFFFF" />
      <ellipse cx="176" cy="98" rx="13" ry={wide ? 12 : tired ? 6 : 9.5} fill="#FFFFFF" />
      <circle cx={124 + gazeX} cy={98 + gazeY} r="5.8" fill="#3B1E12" />
      <circle cx={176 + gazeX} cy={98 + gazeY} r="5.8" fill="#3B1E12" />
      <circle cx={126 + gazeX} cy={95 + gazeY} r="2.2" fill="#FFFFFF" />
      <circle cx={178 + gazeX} cy={95 + gazeY} r="2.2" fill="#FFFFFF" />

      {/* Eyebrows */}
      <path
        d={
          tired
            ? 'M 108 86 Q 124 91 140 82'
            : wide
              ? 'M 108 78 Q 124 68 140 78'
              : 'M 108 81 Q 124 75 140 81'
        }
        fill="none"
        stroke="#2E180F"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d={
          tired
            ? 'M 160 82 Q 176 91 192 86'
            : wide
              ? 'M 160 78 Q 176 68 192 78'
              : 'M 160 81 Q 176 75 192 81'
        }
        fill="none"
        stroke="#2E180F"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Nose & Mouth */}
      <path d="M 149 102 Q 155 117 146 122" fill="none" stroke="#C5825E" strokeWidth="3.8" strokeLinecap="round" />
      {happy ? (
        <path d="M 128 136 Q 150 156 172 136" fill="none" stroke="#7A2E2E" strokeWidth="5" strokeLinecap="round" />
      ) : tired ? (
        <path d="M 134 144 Q 150 137 166 144" fill="none" stroke="#7A2E2E" strokeWidth="4.5" strokeLinecap="round" />
      ) : (
        <path d="M 134 139 Q 150 148 166 139" fill="none" stroke="#7A2E2E" strokeWidth="4.8" strokeLinecap="round" />
      )}

      {/* Front chestnut hair sweep */}
      <path
        d="M 88 94 C 86 38 114 4 150 4 C 188 4 214 38 212 94 C 198 62 174 44 138 56 C 118 64 102 74 88 94 Z"
        fill="#4E2B1B"
      />
    </g>
  );
};

/** Torso helper (olive-green open jacket + cream shirt + optional backpack straps) */
export const CamilaTorso: React.FC<{readonly backpack?: boolean}> = ({backpack = false}) => (
  <g>
    <path
      d="M 54 216 C 34 276 28 400 30 500 L 270 500 C 272 400 266 276 246 216 C 218 194 182 186 150 186 C 118 186 82 194 54 216 Z"
      fill="#3F6212"
    />
    <polygon points="114,188 186,188 172,500 128,500" fill="#FEF3C7" />
    {backpack && (
      <>
        <path d="M 82 196 L 72 370" stroke="#D97706" strokeWidth="18" strokeLinecap="round" />
        <path d="M 218 196 L 228 370" stroke="#D97706" strokeWidth="18" strokeLinecap="round" />
      </>
    )}
  </g>
);
