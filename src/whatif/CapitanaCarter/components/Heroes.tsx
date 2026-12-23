import {createContext, useContext, useId, type ReactNode} from 'react';

export type ComicMood = 'focused' | 'shocked' | 'fierce' | 'proud' | 'pain';

const HeroPrefixContext = createContext<string>('cc');
const INK = '#090D16';

export const HeroScope: React.FC<{readonly children: ReactNode}> = ({children}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <HeroPrefixContext.Provider value={`cc-${uid}`}>
      {children}
    </HeroPrefixContext.Provider>
  );
};

export const useHeroPrefix = (): string => useContext(HeroPrefixContext);

/**
 * Comic Cel-Shaded definitions: multi-tone skin/hair/armor gradients + crisp shadows + rim hues.
 * Zero registered logos or trademarks anywhere.
 */
export const HeroDefs: React.FC = () => {
  const p = useHeroPrefix();
  return (
    <>
      <linearGradient id={`${p}-skin`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#FFE4CE" />
        <stop offset="52%" stopColor="#F1BC98" />
        <stop offset="54%" stopColor="#C98764" />
        <stop offset="100%" stopColor="#A66549" />
      </linearGradient>
      <linearGradient id={`${p}-hair`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#5E3422" />
        <stop offset="48%" stopColor="#351B10" />
        <stop offset="50%" stopColor="#1B0D08" />
        <stop offset="100%" stopColor="#0E0604" />
      </linearGradient>
      <linearGradient id={`${p}-ssr`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#777E52" />
        <stop offset="52%" stopColor="#555B38" />
        <stop offset="54%" stopColor="#343821" />
        <stop offset="100%" stopColor="#232616" />
      </linearGradient>
      <linearGradient id={`${p}-navy`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#3B82F6" />
        <stop offset="48%" stopColor="#1D4ED8" />
        <stop offset="50%" stopColor="#172554" />
        <stop offset="100%" stopColor="#090F24" />
      </linearGradient>
      <linearGradient id={`${p}-crimson`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F87171" />
        <stop offset="50%" stopColor="#DC2626" />
        <stop offset="52%" stopColor="#991B1B" />
        <stop offset="100%" stopColor="#661111" />
      </linearGradient>
      <linearGradient id={`${p}-leather`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#B45309" />
        <stop offset="52%" stopColor="#78350F" />
        <stop offset="100%" stopColor="#451A03" />
      </linearGradient>
      <linearGradient id={`${p}-blonde`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="54%" stopColor="#CA8A04" />
        <stop offset="100%" stopColor="#854D0E" />
      </linearGradient>
      <linearGradient id={`${p}-mech`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#84CC16" />
        <stop offset="48%" stopColor="#4D7C0F" />
        <stop offset="50%" stopColor="#365314" />
        <stop offset="100%" stopColor="#1A2E05" />
      </linearGradient>
      <linearGradient id={`${p}-metal`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="48%" stopColor="#CBD5E1" />
        <stop offset="52%" stopColor="#64748B" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
    </>
  );
};

/**
 * Angular cel-shaded comic face for Peggy Carter (sharp jaw, hard cel-shadow plane,
 * vintage 1940s swept waves, editorial ink lines, rim highlight).
 */
export const ComicPeggyHead: React.FC<{
  readonly mood: ComicMood;
  readonly rimColor?: string;
  readonly gazeX?: number;
  readonly headTilt?: number;
}> = ({mood, rimColor = '#38BDF8', gazeX = 0, headTilt = 0}) => {
  const p = useHeroPrefix();
  const shocked = mood === 'shocked';
  const fierce = mood === 'fierce';
  const proud = mood === 'proud';

  return (
    <g transform={`rotate(${headTilt} 150 120)`}>
      {/* Angular vintage 1940s bob curls framed around neck */}
      <path
        d="M 86 68 L 58 122 L 70 184 L 106 184 L 114 132 Z"
        fill={`url(#${p}-hair)`}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M 214 68 L 242 122 L 230 184 L 194 184 L 186 132 Z"
        fill={`url(#${p}-hair)`}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Neck with hard diagonal cel chin-shadow */}
      <polygon
        points="132,148 168,148 172,196 128,196"
        fill={`url(#${p}-skin)`}
        stroke={INK}
        strokeWidth="3"
      />
      <polygon points="132,150 168,150 168,172 132,164" fill="rgba(10, 14, 28, 0.34)" />

      {/* Angular comic jawline & cheekbones */}
      <path
        d="M 98 60 L 202 60 L 204 108 L 180 150 L 150 166 L 120 150 L 96 108 Z"
        fill={`url(#${p}-skin)`}
        stroke={INK}
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      {/* Hard-edged cel shadow plane on right cheek & jaw */}
      <path
        d="M 164 62 L 200 62 L 202 108 L 180 148 L 152 162 L 166 132 Z"
        fill="rgba(12, 16, 32, 0.22)"
      />
      {/* Comic rim-light edge along left jaw/cheek */}
      <polyline
        points="99,70 98,108 121,148"
        fill="none"
        stroke={rimColor}
        strokeWidth="3"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />

      {/* Sharp stylized eyes with angled lashes */}
      <polygon
        points={`108,${shocked ? 86 : 90} 138,${shocked ? 86 : 92} 134,104 112,103`}
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <polygon
        points={`162,${shocked ? 86 : 92} 192,${shocked ? 86 : 90} 188,103 166,104`}
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx={124 + gazeX} cy="96" r="5.4" fill="#3E2012" />
      <circle cx={176 + gazeX} cy="96" r="5.4" fill="#3E2012" />
      <circle cx={125.5 + gazeX} cy="94" r="1.9" fill="#FFFFFF" />
      <circle cx={177.5 + gazeX} cy="94" r="1.9" fill="#FFFFFF" />

      {/* Ink eyebrows */}
      <path
        d={
          fierce
            ? 'M 106 76 L 140 87'
            : shocked
              ? 'M 106 74 Q 122 64 138 74'
              : 'M 106 79 L 126 74 L 140 81'
        }
        fill="none"
        stroke={INK}
        strokeWidth="4.8"
        strokeLinecap="round"
      />
      <path
        d={
          fierce
            ? 'M 194 76 L 160 87'
            : shocked
              ? 'M 162 74 Q 178 64 194 74'
              : 'M 194 79 L 174 74 L 160 81'
        }
        fill="none"
        stroke={INK}
        strokeWidth="4.8"
        strokeLinecap="round"
      />

      {/* Crisp nose shadow & crimson mouth */}
      <polyline points="150,96 155,116 146,120" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {shocked ? (
        <polygon points="140,134 160,134 156,147 144,147" fill="#7F1D1D" stroke={INK} strokeWidth="2.5" />
      ) : proud ? (
        <path d="M 132 135 Q 150 148 168 134" fill="none" stroke="#B91C1C" strokeWidth="5.2" strokeLinecap="round" />
      ) : fierce ? (
        <line x1="134" y1="138" x2="166" y2="136" stroke="#991B1B" strokeWidth="5" strokeLinecap="round" />
      ) : (
        <path d="M 136 136 L 150 139 L 164 136" fill="none" stroke="#B91C1C" strokeWidth="4.8" strokeLinecap="round" />
      )}

      {/* Angular comic top hair swoop + bold ink contour */}
      <path
        d="M 88 88 L 88 42 L 122 10 L 174 10 L 210 38 L 212 88 L 186 52 L 146 44 L 116 58 Z"
        fill={`url(#${p}-hair)`}
        stroke={INK}
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      <polyline
        points="114,34 148,20 186,28"
        fill="none"
        stroke="#A66444"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </g>
  );
};

export const ComicArm: React.FC<{
  readonly d: string;
  readonly variant: 'navy' | 'ssr' | 'lab' | 'trench' | 'skin';
  readonly width?: number;
}> = ({d, variant, width = 34}) => {
  const p = useHeroPrefix();
  const fill =
    variant === 'navy'
      ? `url(#${p}-navy)`
      : variant === 'ssr'
        ? `url(#${p}-ssr)`
        : variant === 'lab'
          ? '#F1F5F9'
          : variant === 'trench'
            ? '#334155'
            : `url(#${p}-skin)`;

  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={width + 8} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={fill} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

export const ComicHand: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly r?: number;
  readonly gloved?: boolean;
}> = ({cx, cy, r = 16, gloved = false}) => {
  const p = useHeroPrefix();
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill={gloved ? `url(#${p}-leather)` : `url(#${p}-skin)`}
      stroke={INK}
      strokeWidth="3.5"
    />
  );
};

/** Heroic articulated lower body with ink outlines and combat boots/heels anchored to ground. */
export const ComicPeggyLegs: React.FC<{
  readonly heroSuit?: boolean;
  readonly stride?: number;
}> = ({heroSuit = false, stride = 0}) => {
  const p = useHeroPrefix();
  if (!heroSuit) {
    return (
      <g>
        <polygon
          points="72,442 228,442 238,595 62,595"
          fill={`url(#${p}-ssr)`}
          stroke={INK}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <polygon points="158,444 226,444 236,592 158,592" fill="rgba(8, 12, 22, 0.28)" />
        <rect x={92 - stride * 0.6} y="592" width="36" height="118" fill={`url(#${p}-skin)`} stroke={INK} strokeWidth="3.5" />
        <rect x={172 + stride * 0.6} y="592" width="36" height="118" fill={`url(#${p}-skin)`} stroke={INK} strokeWidth="3.5" />
        <polygon
          points={`${76 - stride * 0.6},726 ${96 - stride * 0.6},698 ${132 - stride * 0.6},698 ${132 - stride * 0.6},726`}
          fill={`url(#${p}-leather)`}
          stroke={INK}
          strokeWidth="3.5"
        />
        <polygon
          points={`${168 + stride * 0.6},726 ${168 + stride * 0.6},698 ${204 + stride * 0.6},698 ${224 + stride * 0.6},726`}
          fill={`url(#${p}-leather)`}
          stroke={INK}
          strokeWidth="3.5"
        />
      </g>
    );
  }
  return (
    <g>
      <rect x="74" y="446" width="152" height="24" fill={`url(#${p}-leather)`} stroke={INK} strokeWidth="3.5" />
      <polygon
        points={`76,470 ${72 - stride},675 ${128 - stride},675 144,474`}
        fill={`url(#${p}-navy)`}
        stroke={INK}
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      <polygon
        points={`156,474 ${172 + stride},675 ${228 + stride},675 224,470`}
        fill={`url(#${p}-navy)`}
        stroke={INK}
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      {/* Tall articulated tactical leather combat boots */}
      <g transform={`translate(${-stride} 0)`}>
        <polygon points="68,630 132,630 132,718 52,718 58,688" fill={`url(#${p}-leather)`} stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
        <rect x="50" y="714" width="84" height="14" fill="#18181B" stroke={INK} strokeWidth="3" />
      </g>
      <g transform={`translate(${stride} 0)`}>
        <polygon points="168,630 232,630 242,688 248,718 168,718" fill={`url(#${p}-leather)`} stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
        <rect x="166" y="714" width="84" height="14" fill="#18181B" stroke={INK} strokeWidth="3" />
      </g>
    </g>
  );
};

export const ComicPeggyTorso: React.FC<{
  readonly heroSuit?: boolean;
  readonly rimColor?: string;
}> = ({heroSuit = false, rimColor = '#38BDF8'}) => {
  const p = useHeroPrefix();
  if (!heroSuit) {
    return (
      <g>
        <polygon
          points="56,208 244,208 228,444 72,444"
          fill={`url(#${p}-ssr)`}
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <polygon points="162,210 242,210 226,442 154,442" fill="rgba(8, 12, 22, 0.28)" />
        <polygon points="118,194 182,194 160,335 140,335" fill="#FEF3C7" stroke={INK} strokeWidth="3" />
        <rect x="70" y="420" width="160" height="22" fill={`url(#${p}-leather)`} stroke={INK} strokeWidth="3" />
      </g>
    );
  }
  return (
    <g>
      {/* Sharp V-tapered tactical jacket — crisp cel planes, ZERO logos or stars */}
      <polygon
        points="42,204 258,204 226,452 74,452"
        fill={`url(#${p}-navy)`}
        stroke={INK}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      {/* Rim highlight on lit shoulder edge */}
      <polyline points="46,206 75,448" fill="none" stroke={rimColor} strokeWidth="3.5" strokeOpacity="0.65" />
      {/* Crimson angular V-stripes & silver vertical accents (completely clean emblem-free chest) */}
      <polygon points="74,204 114,204 136,312 94,312" fill={`url(#${p}-crimson)`} stroke={INK} strokeWidth="3" />
      <polygon points="226,204 186,204 164,312 206,312" fill={`url(#${p}-crimson)`} stroke={INK} strokeWidth="3" />
      <rect x="136" y="216" width="28" height="226" fill={`url(#${p}-crimson)`} stroke={INK} strokeWidth="3" />
      <rect x="114" y="340" width="14" height="102" fill="#E2E8F0" stroke={INK} strokeWidth="2.5" />
      <rect x="172" y="340" width="14" height="102" fill="#E2E8F0" stroke={INK} strokeWidth="2.5" />
      {/* Leather shoulder harness */}
      <line x1="92" y1="196" x2="106" y2="448" stroke={`url(#${p}-leather)`} strokeWidth="13" />
      <line x1="208" y1="196" x2="194" y2="448" stroke={`url(#${p}-leather)`} strokeWidth="13" />
    </g>
  );
};

/**
 * Emblem-free circular vibranium shield with crisp comic ink lines & hard cel-shadow arc.
 */
export const ComicShield: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly r?: number;
}> = ({cx, cy, r = 98}) => {
  const p = useHeroPrefix();
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r={r} fill={`url(#${p}-crimson)`} stroke={INK} strokeWidth="4.5" />
      <circle r={r * 0.77} fill={`url(#${p}-metal)`} stroke={INK} strokeWidth="3.5" />
      <circle r={r * 0.56} fill={`url(#${p}-crimson)`} stroke={INK} strokeWidth="3.5" />
      <circle r={r * 0.34} fill={`url(#${p}-navy)`} stroke={INK} strokeWidth="3.5" />
      {/* Sharp comic cel-shadow crescent on lower-right half */}
      <path
        d={`M ${r * 0.7} ${-r * 0.7} A ${r} ${r} 0 0 1 ${-r * 0.7} ${r * 0.7} A ${r * 1.15} ${r * 1.15} 0 0 0 ${r * 0.7} ${-r * 0.7} Z`}
        fill="rgba(8, 12, 24, 0.3)"
      />
      <ellipse cx={-r * 0.28} cy={-r * 0.28} rx={r * 0.45} ry={r * 0.14} transform="rotate(-38)" fill="#FFFFFF" opacity="0.28" />
    </g>
  );
};

/** Slim pre-serum Steve Rogers (standing or wounded) in comic ink style. */
export const ComicSteve: React.FC<{readonly wounded?: boolean}> = ({wounded = false}) => {
  const p = useHeroPrefix();
  if (wounded) {
    return (
      <g>
        <polygon points="108,164 252,198 352,198 352,240 218,240 94,205" fill="#334155" stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
        <rect x="342" y="186" width="42" height="58" fill="#1E293B" stroke={INK} strokeWidth="3.5" />
        <polygon points="36,112 128,118 144,170 108,214 48,195" fill="#F1F5F9" stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
        <polygon points="56,36 108,36 112,82 82,110 52,82" fill={`url(#${p}-skin)`} stroke={INK} strokeWidth="3.5" />
        <polygon points="48,46 56,16 106,16 116,48 82,36" fill={`url(#${p}-blonde)`} stroke={INK} strokeWidth="3.5" />
        <path d="M 62 60 L 76 66 M 102 60 L 88 66" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="96" cy="144" r="15" fill="#EF4444" stroke={INK} strokeWidth="2.5" />
      </g>
    );
  }
  return (
    <g>
      <rect x="94" y="420" width="44" height="240" fill="#475569" stroke={INK} strokeWidth="3.8" />
      <rect x="162" y="420" width="44" height="240" fill="#475569" stroke={INK} strokeWidth="3.8" />
      <polygon points="78,676 94,650 138,650 138,676" fill="#1E293B" stroke={INK} strokeWidth="3.5" />
      <polygon points="162,676 162,650 206,650 222,676" fill="#1E293B" stroke={INK} strokeWidth="3.5" />
      <polygon points="78,212 222,212 208,424 92,424" fill="#F1F5F9" stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
      <ComicArm variant="skin" d="M 78 228 L 58 320 L 74 410" width={24} />
      <ComicArm variant="skin" d="M 222 228 L 242 320 L 226 410" width={24} />
      <rect x="134" y="150" width="32" height="64" fill={`url(#${p}-skin)`} stroke={INK} strokeWidth="3.5" />
      <path d="M 104 62 L 196 62 L 198 112 L 176 150 L 150 162 L 124 150 L 102 112 Z" fill={`url(#${p}-skin)`} stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
      <path d="M 98 70 L 102 28 L 140 12 L 192 20 L 202 72 L 174 46 L 122 48 Z" fill={`url(#${p}-blonde)`} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="130" cy="96" r="4.8" fill={INK} />
      <circle cx="170" cy="96" r="4.8" fill={INK} />
      <line x1="138" y1="132" x2="162" y2="132" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
    </g>
  );
};

/** Glowing cyan Energy Cube (clean cube geometry, zero trademarks). */
export const EnergyCube: React.FC<{readonly x: number; readonly y: number; readonly size?: number}> = ({
  x,
  y,
  size = 54,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={size / 2} cy={size / 2} r={size * 1.15} fill="rgba(56, 189, 248, 0.35)" />
    <rect width={size} height={size} rx="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="3.5" />
    <rect x={size * 0.18} y={size * 0.18} width={size * 0.64} height={size * 0.64} rx="4" fill="#E0F2FE" />
  </g>
);

/** Towering cel-shaded mechanized Iron Armor (emblem-free, fueled by cyan core). */
export const ComicHoward: React.FC<{
  readonly variant?: 'lab' | 'trench';
  readonly rightArmD?: string;
  readonly leftArmD?: string;
}> = ({
  variant = 'lab',
  rightArmD = 'M 186 234 L 204 320 L 190 400',
  leftArmD = 'M 54 234 L 36 320 L 50 400',
}) => {
  const p = useHeroPrefix();
  const coatFill = variant === 'lab' ? '#F8FAFC' : '#334155';
  const armVariant = variant === 'lab' ? 'lab' : 'trench';
  return (
    <g>
      <rect x="64" y="425" width="40" height="245" fill="#1E293B" stroke={INK} strokeWidth="3.5" />
      <rect x="136" y="425" width="40" height="245" fill="#1E293B" stroke={INK} strokeWidth="3.5" />
      <polygon points="50,675 64,655 106,655 106,675" fill={INK} />
      <polygon points="134,675 134,655 176,655 190,675" fill={INK} />
      <polygon points="50,210 190,210 178,434 62,434" fill={coatFill} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <polygon points="122,212 188,212 176,432 122,432" fill="rgba(8, 12, 22, 0.22)" />
      {variant === 'lab' && (
        <polyline points="96,210 120,256 144,210" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinejoin="round" />
      )}
      <ComicArm variant={armVariant} d={leftArmD} width={26} />
      <ComicArm variant={armVariant} d={rightArmD} width={26} />
      <rect x="100" y="150" width="38" height="62" fill={`url(#${p}-skin)`} stroke={INK} strokeWidth="3.5" />
      <polygon points="78,74 162,74 164,124 138,158 102,158 76,124" fill={`url(#${p}-skin)`} stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
      <polygon points="124,76 160,76 162,124 138,156 120,156" fill="rgba(8, 12, 22, 0.2)" />
      <polygon points="74,84 82,36 156,36 166,84 128,58" fill="#1C1917" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      {/* Expressive comic eyes, brows & classic thin 1940s mustache */}
      <line x1="90" y1="90" x2="112" y2="93" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
      <line x1="150" y1="90" x2="128" y2="93" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
      <circle cx="102" cy="104" r="4.5" fill={INK} />
      <circle cx="138" cy="104" r="4.5" fill={INK} />
      <polyline points="120,104 123,119 116,122" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 105 131 Q 120 126 135 131" fill="none" stroke="#1C1917" strokeWidth="4.2" strokeLinecap="round" />
      <line x1="110" y1="141" x2="130" y2="141" stroke="#7F1D1D" strokeWidth="3.8" strokeLinecap="round" />
    </g>
  );
};

export const ComicIronArmor: React.FC = () => {
  const p = useHeroPrefix();
  return (
    <g>
      {/* Heavy articulated hydraulic legs & boots */}
      <polygon points="74,470 144,470 138,696 76,696" fill={`url(#${p}-mech)`} stroke={INK} strokeWidth="4.2" strokeLinejoin="round" />
      <polygon points="186,470 256,470 254,696 192,696" fill={`url(#${p}-mech)`} stroke={INK} strokeWidth="4.2" strokeLinejoin="round" />
      <rect x="68" y="555" width="78" height="32" fill="#1A2E05" stroke={INK} strokeWidth="3.5" />
      <rect x="184" y="555" width="78" height="32" fill="#1A2E05" stroke={INK} strokeWidth="3.5" />
      <polygon points="56,736 68,692 146,692 146,736" fill="#27272A" stroke={INK} strokeWidth="4" />
      <polygon points="184,736 184,692 262,692 274,736" fill="#27272A" stroke={INK} strokeWidth="4" />

      {/* Heavy angled armored chest plate & shoulder pauldrons */}
      <polygon points="30,184 300,184 264,476 66,476" fill={`url(#${p}-mech)`} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      <polygon points="168,186 296,186 262,472 162,472" fill="rgba(8, 12, 22, 0.28)" />
      <polygon points="12,186 68,186 60,420 18,420" fill={`url(#${p}-mech)`} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <polygon points="262,186 318,186 312,420 270,420" fill={`url(#${p}-mech)`} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <polygon points="8,176 78,176 70,244 12,244" fill="#4D7C0F" stroke={INK} strokeWidth="4" />
      <polygon points="252,176 322,176 318,244 260,244" fill="#4D7C0F" stroke={INK} strokeWidth="4" />

      {/* Armored helmet & glowing cyan core */}
      <polygon points="122,72 208,72 222,126 206,182 124,182 108,126" fill={`url(#${p}-mech)`} stroke={INK} strokeWidth="4.2" strokeLinejoin="round" />
      <rect x="132" y="114" width="66" height="18" fill="#090D16" stroke={INK} strokeWidth="2.5" />
      <rect x="138" y="118" width="54" height="10" fill="#38BDF8" />
      <circle cx="165" cy="302" r="40" fill="#0F172A" stroke="#38BDF8" strokeWidth="6" />
      <circle cx="165" cy="302" r="22" fill="#E0F2FE" />
    </g>
  );
};
