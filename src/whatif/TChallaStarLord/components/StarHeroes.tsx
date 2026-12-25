import {createContext, useContext, useId, type ReactNode} from 'react';

export type StarMood = 'focused' | 'shocked' | 'fierce' | 'proud' | 'warm';

const HeroPrefixContext = createContext<string>('sl');
const INK = '#070A12';

export const HeroScope: React.FC<{readonly children: ReactNode}> = ({children}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <HeroPrefixContext.Provider value={`sl-${uid}`}>
      {children}
    </HeroPrefixContext.Provider>
  );
};

export const useStarPrefix = (): string => useContext(HeroPrefixContext);

/**
 * Multi-stop Cel-Shaded SVG defs (3-4 tonal jumps + specular metal + leather creases).
 * Zero registered emblems or logos anywhere.
 */
export const StarHeroDefs: React.FC = () => {
  const p = useStarPrefix();
  return (
    <>
      <linearGradient id={`${p}-wskin`} x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor="#C88D63" />
        <stop offset="36%" stopColor="#945C3B" />
        <stop offset="68%" stopColor="#63361F" />
        <stop offset="100%" stopColor="#3B1D0F" />
      </linearGradient>
      <linearGradient id={`${p}-coat`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#DC2626" />
        <stop offset="38%" stopColor="#9F1239" />
        <stop offset="72%" stopColor="#5E0B22" />
        <stop offset="100%" stopColor="#2F0511" />
      </linearGradient>
      <linearGradient id={`${p}-vest`} x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor="#312E81" />
        <stop offset="48%" stopColor="#1E1B4B" />
        <stop offset="80%" stopColor="#0F102B" />
        <stop offset="100%" stopColor="#070817" />
      </linearGradient>
      <linearGradient id={`${p}-gold`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#FEF9C3" />
        <stop offset="35%" stopColor="#FACC15" />
        <stop offset="70%" stopColor="#B45309" />
        <stop offset="100%" stopColor="#713F12" />
      </linearGradient>
      <linearGradient id={`${p}-metal`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="36%" stopColor="#CBD5E1" />
        <stop offset="66%" stopColor="#475569" />
        <stop offset="100%" stopColor="#1E293B" />
      </linearGradient>
      <linearGradient id={`${p}-pants`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="45%" stopColor="#1E293B" />
        <stop offset="75%" stopColor="#0F172A" />
        <stop offset="100%" stopColor="#060B16" />
      </linearGradient>
      <linearGradient id={`${p}-yondu`} x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor="#7DD3FC" />
        <stop offset="38%" stopColor="#0284C7" />
        <stop offset="70%" stopColor="#075985" />
        <stop offset="100%" stopColor="#082F49" />
      </linearGradient>
      <linearGradient id={`${p}-titan`} x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor="#D8B4FE" />
        <stop offset="40%" stopColor="#9333EA" />
        <stop offset="72%" stopColor="#6B21A8" />
        <stop offset="100%" stopColor="#3B0764" />
      </linearGradient>
      <linearGradient id={`${p}-nebula`} x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stopColor="#93C5FD" />
        <stop offset="42%" stopColor="#2563EB" />
        <stop offset="74%" stopColor="#1E3A8A" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
      <linearGradient id={`${p}-vibranium`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#E9D5FF" />
        <stop offset="38%" stopColor="#7E22CE" />
        <stop offset="72%" stopColor="#4C1D95" />
        <stop offset="100%" stopColor="#1E1B4B" />
      </linearGradient>
      <linearGradient id={`${p}-tivan`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="42%" stopColor="#CBD5E1" />
        <stop offset="74%" stopColor="#64748B" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
      <linearGradient id={`${p}-paleskin`} x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="48%" stopColor="#E2E8F0" />
        <stop offset="78%" stopColor="#94A3B8" />
        <stop offset="100%" stopColor="#64748B" />
      </linearGradient>
      <radialGradient id={`${p}-ember`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.98" />
        <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.78" />
        <stop offset="100%" stopColor="#9333EA" stopOpacity="0" />
      </radialGradient>
    </>
  );
};

export type GarmentTone =
  | 'coat'
  | 'wskin'
  | 'yondu'
  | 'titan'
  | 'nebula'
  | 'tivan'
  | 'vibranium'
  | 'gold';

/**
 * Anatomically sculpted two-segment arm (deltoid -> elbow -> tapered forearm -> stitched cuff -> fist/open hand)
 * instead of uniform-stroke rubber tubes.
 */
export const SculptedArm: React.FC<{
  readonly sx: number;
  readonly sy: number;
  readonly ex: number;
  readonly ey: number;
  readonly wx: number;
  readonly wy: number;
  readonly sleeveTone: GarmentTone;
  readonly handTone: 'wskin' | 'yondu' | 'titan' | 'nebula' | 'metal' | 'paleskin';
  readonly thickness?: number;
  readonly openHand?: boolean;
}> = ({
  sx,
  sy,
  ex,
  ey,
  wx,
  wy,
  sleeveTone,
  handTone,
  thickness = 16,
  openHand = false,
}) => {
  const p = useStarPrefix();
  const buildLimb = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    r1: number,
    r2: number,
  ) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    return `M ${x1 + nx * r1} ${y1 + ny * r1} L ${x2 + nx * r2} ${y2 + ny * r2} L ${x2 - nx * r2} ${y2 - ny * r2} L ${x1 - nx * r1} ${y1 - ny * r1} Z`;
  };

  const upper = buildLimb(sx, sy, ex, ey, thickness * 1.12, thickness * 0.9);
  const fore = buildLimb(ex, ey, wx, wy, thickness * 0.92, thickness * 0.68);
  const wristAngle = (Math.atan2(wy - ey, wx - ex) * 180) / Math.PI;
  const handScale = thickness / 16;

  return (
    <g>
      {/* Shoulder cap + upper bicep */}
      <circle cx={sx} cy={sy} r={thickness * 1.14} fill={`url(#${p}-${sleeveTone})`} stroke={INK} strokeWidth="3.8" />
      <path d={upper} fill={`url(#${p}-${sleeveTone})`} stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
      {/* Elbow joint + tapered forearm */}
      <circle cx={ex} cy={ey} r={thickness * 0.88} fill={`url(#${p}-${sleeveTone})`} stroke={INK} strokeWidth="3.2" />
      <path d={fore} fill={`url(#${p}-${sleeveTone})`} stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
      {/* Subtle leather/sleeve crease at inner elbow */}
      <line
        x1={ex - thickness * 0.45}
        y1={ey}
        x2={ex + thickness * 0.45}
        y2={ey + 3}
        stroke={INK}
        strokeWidth="2.2"
        opacity="0.7"
      />
      {/* Stitched cuff + articulated hand/fist */}
      <g transform={`translate(${wx} ${wy}) rotate(${wristAngle}) scale(${handScale})`}>
        <rect x="-8" y="-12" width="12" height="24" rx="3" fill="#1E293B" stroke={INK} strokeWidth="3" />
        {openHand ? (
          <g>
            <path
              d="M 2 -11 L 19 -13 L 24 -7 L 19 0 L 23 5 L 18 11 L 2 11 Z"
              fill={`url(#${p}-${handTone})`}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M 5 -10 L 11 -18 L 16 -14 L 11 -6" fill={`url(#${p}-${handTone})`} stroke={INK} strokeWidth="2.8" />
          </g>
        ) : (
          <g>
            <polygon
              points="2,-11 18,-10 21,0 18,11 2,11"
              fill={`url(#${p}-${handTone})`}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <line x1="11" y1="-9" x2="11" y2="9" stroke={INK} strokeWidth="2" opacity="0.65" />
            <ellipse cx="7" cy="-9" rx="6" ry="4" fill={`url(#${p}-${handTone})`} stroke={INK} strokeWidth="2.6" />
          </g>
        )}
      </g>
    </g>
  );
};

export const ComicTChallaHead: React.FC<{
  readonly mood?: StarMood;
  readonly masked?: boolean;
  readonly rimColor?: string;
  readonly gazeX?: number;
  readonly headTilt?: number;
}> = ({mood = 'focused', masked = false, rimColor = '#FACC15', gazeX = 0, headTilt = 0}) => {
  const p = useStarPrefix();
  return (
    <g transform={`translate(150 120) rotate(${headTilt}) translate(-150 -120)`}>
      {/* Sculpted muscular neck with shadow wedge under chin */}
      <path d="M 129 156 L 171 156 L 175 206 L 125 206 Z" fill={`url(#${p}-wskin)`} stroke={INK} strokeWidth="4" />
      <polygon points="129,158 171,158 152,184" fill="rgba(9,13,22,0.55)" />

      {masked ? (
        <g>
          {/* Sculpted Star-Lord faceplate — metallic cheek contours, golden crown ridge, clean zero trademarks */}
          <path
            d="M 94 72 C 110 42, 190 42, 206 72 L 211 128 C 204 156, 184 180, 150 183 C 116 180, 96 156, 89 128 Z"
            fill={`url(#${p}-metal)`}
            stroke={INK}
            strokeWidth="4.8"
          />
          {/* Deep cast right shadow plane */}
          <path
            d="M 150 47 C 184 47, 204 62, 208 128 C 201 154, 182 178, 150 181 Z"
            fill="rgba(7,12,26,0.32)"
          />
          {/* Ear comms cylinders */}
          <rect x="81" y="102" width="12" height="36" rx="4" fill={`url(#${p}-gold)`} stroke={INK} strokeWidth="3.2" />
          <rect x="207" y="102" width="12" height="36" rx="4" fill={`url(#${p}-gold)`} stroke={INK} strokeWidth="3.2" />
          {/* Golden brow crown ridge */}
          <polygon points="130,50 170,50 163,114 137,114" fill={`url(#${p}-gold)`} stroke={INK} strokeWidth="3.5" />
          <line x1="150" y1="54" x2="150" y2="110" stroke="#FEF9C3" strokeWidth="2.5" opacity="0.85" />
          {/* Sculpted angled glowing eye visors + specular slash */}
          <polygon points="103,103 141,110 137,125 107,119" fill="#0F172A" stroke={INK} strokeWidth="3.2" />
          <polygon points="106,105 138,111 135,123 108,118" fill="#38BDF8" />
          <line x1="110" y1="108" x2="128" y2="112" stroke="#E0F2FE" strokeWidth="2.5" />

          <polygon points="197,103 159,110 163,125 193,119" fill="#0F172A" stroke={INK} strokeWidth="3.2" />
          <polygon points="194,105 162,111 165,123 192,118" fill="#38BDF8" />
          <line x1="166" y1="111" x2="184" y2="108" stroke="#E0F2FE" strokeWidth="2.5" />

          {/* Cheekbone bevel & lower respirator grille */}
          <path d="M 96 130 L 122 142 M 204 130 L 178 142" stroke={INK} strokeWidth="2.6" />
          <polygon points="122,138 178,138 169,174 131,174" fill="#1E293B" stroke={INK} strokeWidth="3.6" />
          <line x1="130" y1="149" x2="170" y2="149" stroke="#94A3B8" strokeWidth="3.2" />
          <line x1="133" y1="160" x2="167" y2="160" stroke="#94A3B8" strokeWidth="3.2" />
          <path d="M 96 72 C 110 48, 134 45, 148 45" fill="none" stroke={rimColor} strokeWidth="3" opacity="0.88" />
        </g>
      ) : (
        <g>
          {/* Ears */}
          <ellipse cx="92" cy="119" rx="7" ry="13" fill={`url(#${p}-wskin)`} stroke={INK} strokeWidth="3.2" />
          <ellipse cx="208" cy="119" rx="7" ry="13" fill={`url(#${p}-wskin)`} stroke={INK} strokeWidth="3.2" />
          {/* Sculpted comic face silhouette with cheekbones & strong jawline */}
          <path
            d="M 95 76 C 110 48, 190 48, 205 76 L 207 124 L 186 158 C 172 175, 162 181, 150 181 C 138 181, 128 175, 114 158 L 93 124 Z"
            fill={`url(#${p}-wskin)`}
            stroke={INK}
            strokeWidth="4.4"
          />
          {/* Right-side cel-shadow cheek plane */}
          <path
            d="M 164 82 L 204 82 L 205 123 L 185 156 C 172 173, 162 178, 150 179 L 154 148 C 168 134, 174 114, 164 82 Z"
            fill="rgba(35,15,6,0.28)"
          />
          {/* High-fade cropped hair silhouette */}
          <path
            d="M 93 84 C 95 48, 126 38, 152 38 C 182 38, 206 50, 207 84 L 198 92 C 184 74, 164 72, 150 74 C 132 72, 112 76, 100 92 Z"
            fill="#0F172A"
            stroke={INK}
            strokeWidth="4"
          />
          <path d="M 112 52 Q 148 44 185 52" fill="none" stroke="#334155" strokeWidth="2.5" opacity="0.6" />

          {/* Cheekbone contours */}
          <path d="M 103 128 L 122 139 M 197 128 L 178 139" stroke={INK} strokeWidth="2.2" opacity="0.48" strokeLinecap="round" />

          {/* Expressive brows */}
          {mood === 'fierce' || mood === 'focused' ? (
            <>
              <path d="M 108 97 L 140 105" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />
              <path d="M 192 97 L 160 105" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M 108 97 Q 124 89 140 97" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
              <path d="M 192 97 Q 176 89 160 97" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
            </>
          )}

          {/* Detailed comic eyes (sclera, iris, pupil, specular dot, upper lid crease) */}
          <path d="M 109 112 Q 125 106 139 113 Q 125 123 109 118 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <circle cx={125 + gazeX} cy="115" r="4.8" fill="#29170B" />
          <circle cx={125 + gazeX} cy="115" r="2.4" fill={INK} />
          <circle cx={123 + gazeX} cy="113" r="1.4" fill="#FFFFFF" />

          <path d="M 191 112 Q 175 106 161 113 Q 175 123 191 118 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <circle cx={175 + gazeX} cy="115" r="4.8" fill="#29170B" />
          <circle cx={175 + gazeX} cy="115" r="2.4" fill={INK} />
          <circle cx={173 + gazeX} cy="113" r="1.4" fill="#FFFFFF" />

          {/* Sculpted nose bridge + nostril wings */}
          <path d="M 149 109 L 145 135 L 154 137" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="150,112 156,135 147,135" fill="rgba(25,10,4,0.22)" />

          {/* Mustache & neatly trimmed goatee */}
          <path d="M 134 146 Q 150 141 166 146" fill="none" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M 133 163 L 167 163 L 158 179 L 142 179 Z" fill="#1E293B" stroke={INK} strokeWidth="2" />
          {mood === 'warm' || mood === 'proud' ? (
            <path d="M 136 153 Q 150 163 164 153" fill="#FEF2F2" stroke={INK} strokeWidth="2.4" />
          ) : mood === 'shocked' ? (
            <ellipse cx="150" cy="157" rx="9" ry="6.5" fill="#450A0A" stroke={INK} strokeWidth="2.4" />
          ) : (
            <path d="M 138 154 Q 150 156 162 154" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          )}
          <path d="M 96 78 L 94 124 L 114 156" fill="none" stroke={rimColor} strokeWidth="2.8" opacity="0.72" />
        </g>
      )}
    </g>
  );
};

export const ComicTChallaTorso: React.FC<{
  readonly rimColor?: string;
}> = ({rimColor = '#FACC15'}) => {
  const p = useStarPrefix();
  return (
    <g>
      {/* Tailored burgundy Ravager coat with shoulder seams, lapel shadows, waist taper & folds */}
      <path
        d="M 62 204 C 82 194, 218 194, 238 204 L 246 285 L 236 365 L 254 452 L 46 452 L 64 365 L 54 285 Z"
        fill={`url(#${p}-coat)`}
        stroke={INK}
        strokeWidth="4.8"
        strokeLinejoin="round"
      />
      {/* Garment creases & shoulder panel seams */}
      <path d="M 64 282 L 96 294 M 236 282 L 204 294" stroke={INK} strokeWidth="2.4" opacity="0.65" />
      <path d="M 66 392 L 92 435 M 234 392 L 208 435" stroke={INK} strokeWidth="2.4" opacity="0.6" />

      {/* Open armored dark-violet Wakandan tactical vest with golden piping (zero logos) */}
      <path d="M 108 204 L 192 204 L 184 422 L 116 422 Z" fill={`url(#${p}-vest)`} stroke={INK} strokeWidth="4" />
      {/* Chest muscle & clavicle linework */}
      <path d="M 122 252 Q 142 268 150 256 Q 158 268 178 252" fill="none" stroke="#4338CA" strokeWidth="2.6" opacity="0.7" />
      <line x1="126" y1="212" x2="125" y2="404" stroke={`url(#${p}-gold)`} strokeWidth="4.8" />
      <line x1="174" y1="212" x2="175" y2="404" stroke={`url(#${p}-gold)`} strokeWidth="4.8" />

      {/* Structured collar lapels */}
      <polygon points="88,197 120,197 122,262 72,246" fill="#B91C1C" stroke={INK} strokeWidth="3.8" />
      <polygon points="212,197 180,197 178,262 228,246" fill="#7F1D1D" stroke={INK} strokeWidth="3.8" />

      {/* Layered tactical utility belt */}
      <rect x="92" y="405" width="116" height="26" rx="5" fill="#1E293B" stroke={INK} strokeWidth="3.8" />
      <rect x="98" y="409" width="22" height="18" rx="3" fill="#475569" stroke={INK} strokeWidth="2" />
      <rect x="180" y="409" width="22" height="18" rx="3" fill="#475569" stroke={INK} strokeWidth="2" />
      <rect x="135" y="402" width="30" height="32" rx="5" fill={`url(#${p}-gold)`} stroke={INK} strokeWidth="3.5" />

      <path d="M 62 206 L 54 285 L 64 365" fill="none" stroke={rimColor} strokeWidth="3" opacity="0.74" />
    </g>
  );
};

export const ComicTChallaLegs: React.FC<{
  readonly stride?: number;
  readonly jetBoots?: boolean;
}> = ({stride = 0, jetBoots = false}) => {
  const p = useStarPrefix();
  return (
    <g>
      {/* Left leg with thigh taper, knee plate & armored boot */}
      <path
        d={`M 102 442 L 150 442 L ${144 - stride * 0.6} 558 L ${138 - stride} 668 L ${96 - stride} 668 L ${96 - stride * 0.5} 558 Z`}
        fill={`url(#${p}-pants)`}
        stroke={INK}
        strokeWidth="4.4"
      />
      <line
        x1={104 - stride * 0.5}
        y1="558"
        x2={138 - stride * 0.6}
        y2="554"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path
        d={`M ${92 - stride} 642 L ${144 - stride} 642 L ${146 - stride} 702 L ${72 - stride} 714 L ${74 - stride} 694 Z`}
        fill={`url(#${p}-metal)`}
        stroke={INK}
        strokeWidth="4.4"
        strokeLinejoin="round"
      />
      <rect x={72 - stride} y="706" width="74" height="11" rx="3" fill="#0F172A" stroke={INK} strokeWidth="3" />

      {/* Right leg */}
      <path
        d={`M 150 442 L 198 442 L ${204 + stride * 0.5} 558 L ${204 + stride} 668 L ${162 + stride} 668 L ${156 + stride * 0.6} 558 Z`}
        fill={`url(#${p}-pants)`}
        stroke={INK}
        strokeWidth="4.4"
      />
      <line
        x1={162 + stride * 0.6}
        y1="554"
        x2={196 + stride * 0.5}
        y2="558"
        stroke={INK}
        strokeWidth="2.4"
      />
      <path
        d={`M ${156 + stride} 642 L ${208 + stride} 642 L ${226 + stride} 694 L ${228 + stride} 714 L ${154 + stride} 702 Z`}
        fill={`url(#${p}-metal)`}
        stroke={INK}
        strokeWidth="4.4"
        strokeLinejoin="round"
      />
      <rect x={154 + stride} y="706" width="74" height="11" rx="3" fill="#0F172A" stroke={INK} strokeWidth="3" />

      {jetBoots && (
        <>
          <polygon points={`${82 - stride},718 ${134 - stride},718 ${108 - stride},808`} fill="#38BDF8" opacity="0.88" />
          <polygon points={`${94 - stride},718 ${122 - stride},718 ${108 - stride},774`} fill="#E0F2FE" />
          <polygon points={`${166 + stride},718 ${218 + stride},718 ${192 + stride},808`} fill="#38BDF8" opacity="0.88" />
          <polygon points={`${178 + stride},718 ${206 + stride},718 ${192 + stride},774`} fill="#E0F2FE" />
        </>
      )}
    </g>
  );
};

export const ComicYoungTChalla: React.FC<{
  readonly lift?: number;
}> = ({lift = 0}) => {
  const p = useStarPrefix();
  return (
    <g transform={`translate(0 ${-lift})`}>
      <rect x="136" y="138" width="28" height="32" fill={`url(#${p}-wskin)`} stroke={INK} strokeWidth="3.5" />
      <path
        d="M 104 72 C 118 48, 182 48, 196 72 L 198 118 C 190 142, 174 155, 150 156 C 126 155, 110 142, 102 118 Z"
        fill={`url(#${p}-wskin)`}
        stroke={INK}
        strokeWidth="4"
      />
      <path d="M 104 74 C 116 44, 184 44, 196 74 L 184 85 L 116 85 Z" fill="#0F172A" stroke={INK} strokeWidth="3.5" />
      <ellipse cx="131" cy="108" rx="8" ry="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <circle cx="131" cy="107" r="3" fill={INK} />
      <ellipse cx="169" cy="108" rx="8" ry="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <circle cx="169" cy="107" r="3" fill={INK} />
      <path d="M 149 109 L 146 124 L 154 125" fill="none" stroke={INK} strokeWidth="2.4" />
      <path d="M 138 136 Q 150 144 162 136" fill="none" stroke="#FEF2F2" strokeWidth="3" strokeLinecap="round" />

      {/* Back arms rendered cleanly */}
      <SculptedArm sx={96} sy={184} ex={64} ey={242} wx={48} wy={210} sleeveTone="wskin" handTone="wskin" thickness={11} openHand />
      <SculptedArm sx={204} sy={184} ex={236} ey={242} wx={252} wy={210} sleeveTone="wskin" handTone="wskin" thickness={11} openHand />

      {/* Gold-trimmed purple royal tunic */}
      <path d="M 94 168 L 206 168 L 214 348 L 86 348 Z" fill={`url(#${p}-vibranium)`} stroke={INK} strokeWidth="4.4" />
      <polygon points="118,168 182,168 164,198 136,198" fill={`url(#${p}-gold)`} stroke={INK} strokeWidth="3" />

      {/* Legs & strapped sandals */}
      <rect x="108" y="346" width="36" height="168" fill={`url(#${p}-pants)`} stroke={INK} strokeWidth="4" />
      <rect x="156" y="346" width="36" height="168" fill={`url(#${p}-pants)`} stroke={INK} strokeWidth="4" />
      <path d="M 98 502 L 146 502 L 146 526 L 96 526 Z" fill="#78350F" stroke={INK} strokeWidth="3.5" />
      <path d="M 154 502 L 202 502 L 204 526 L 154 526 Z" fill="#78350F" stroke={INK} strokeWidth="3.5" />
    </g>
  );
};

export const ComicYondu: React.FC<{
  readonly mood?: 'stern' | 'warm';
  readonly leftArmPose?: [number, number, number, number];
  readonly rightArmPose?: [number, number, number, number];
  readonly leftFront?: boolean;
  readonly rightFront?: boolean;
}> = ({
  mood = 'stern',
  leftArmPose = [42, 320, 56, 405],
  rightArmPose = [258, 320, 242, 405],
  leftFront,
  rightFront,
}) => {
  const p = useStarPrefix();
  const isLeftReaching = leftFront ?? (leftArmPose[2] < 10 || leftArmPose[3] < 320);
  const isRightReaching = rightFront ?? (rightArmPose[2] > 280 || rightArmPose[3] < 320);

  return (
    <g>
      {/* Articulated boots & legs */}
      <path d="M 104 432 L 148 432 L 144 685 L 96 685 Z" fill={`url(#${p}-pants)`} stroke={INK} strokeWidth="4.4" />
      <path d="M 152 432 L 196 432 L 204 685 L 156 685 Z" fill={`url(#${p}-pants)`} stroke={INK} strokeWidth="4.4" />
      <path d="M 86 664 L 148 664 L 148 708 L 80 708 Z" fill="#451A03" stroke={INK} strokeWidth="4" />
      <path d="M 152 664 L 214 664 L 220 708 L 152 708 Z" fill="#451A03" stroke={INK} strokeWidth="4" />

      {/* Back-layer arm(s) when resting */}
      {!isLeftReaching && (
        <SculptedArm
          sx={68}
          sy={224}
          ex={leftArmPose[0]}
          ey={leftArmPose[1]}
          wx={leftArmPose[2]}
          wy={leftArmPose[3]}
          sleeveTone="coat"
          handTone="yondu"
          thickness={14}
        />
      )}
      {!isRightReaching && (
        <SculptedArm
          sx={232}
          sy={224}
          ex={rightArmPose[0]}
          ey={rightArmPose[1]}
          wx={rightArmPose[2]}
          wy={rightArmPose[3]}
          sleeveTone="coat"
          handTone="yondu"
          thickness={14}
        />
      )}

      {/* Tailored emblem-free burgundy coat */}
      <path d="M 66 204 L 234 204 L 246 446 L 54 446 Z" fill={`url(#${p}-coat)`} stroke={INK} strokeWidth="4.8" />
      <rect x="102" y="208" width="96" height="210" fill="#1E293B" stroke={INK} strokeWidth="3.8" />
      <polygon points="88,200 116,200 118,262 72,248" fill="#991B1B" stroke={INK} strokeWidth="3.4" />
      <polygon points="212,200 184,200 182,262 228,248" fill="#7F1D1D" stroke={INK} strokeWidth="3.4" />

      {/* Front-layer active arm(s) rendered OVER coat cleanly */}
      {isLeftReaching && (
        <SculptedArm
          sx={68}
          sy={224}
          ex={leftArmPose[0]}
          ey={leftArmPose[1]}
          wx={leftArmPose[2]}
          wy={leftArmPose[3]}
          sleeveTone="coat"
          handTone="yondu"
          thickness={14}
          openHand
        />
      )}
      {isRightReaching && (
        <SculptedArm
          sx={232}
          sy={224}
          ex={rightArmPose[0]}
          ey={rightArmPose[1]}
          wx={rightArmPose[2]}
          wy={rightArmPose[3]}
          sleeveTone="coat"
          handTone="yondu"
          thickness={14}
          openHand
        />
      )}

      {/* Sculpted blue face + metallic crimson dorsal fin */}
      <path d="M 131 158 L 169 158 L 172 204 L 128 204 Z" fill={`url(#${p}-yondu)`} stroke={INK} strokeWidth="4" />
      <polygon points="140,16 168,22 174,72 134,72" fill="#EF4444" stroke={INK} strokeWidth="4" />
      <line x1="146" y1="22" x2="144" y2="66" stroke="#FCA5A5" strokeWidth="2.5" opacity="0.8" />
      <path
        d="M 96 78 C 110 52, 190 52, 204 78 L 204 134 L 176 178 L 124 178 L 96 134 Z"
        fill={`url(#${p}-yondu)`}
        stroke={INK}
        strokeWidth="4.4"
      />
      <path d={mood === 'stern' ? 'M 110 100 L 140 108' : 'M 110 103 Q 125 96 140 101'} fill="none" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
      <path d={mood === 'stern' ? 'M 190 100 L 160 108' : 'M 190 103 Q 175 96 160 101'} fill="none" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
      <ellipse cx="126" cy="117" rx="8" ry="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <circle cx="126" cy="117" r="3" fill={INK} />
      <ellipse cx="174" cy="117" rx="8" ry="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <circle cx="174" cy="117" r="3" fill={INK} />
      <path d="M 149 114 L 147 136 L 154 138" fill="none" stroke={INK} strokeWidth="2.6" />
      <path
        d={mood === 'warm' ? 'M 134 152 Q 150 162 166 152' : 'M 136 155 L 164 155'}
        fill="none"
        stroke={INK}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
    </g>
  );
};

export const ComicNebula: React.FC<{
  readonly rightArmPose?: [number, number, number, number];
}> = ({rightArmPose = [268, 285, 305, 255]}) => {
  const p = useStarPrefix();
  return (
    <g>
      <path d="M 106 435 L 148 435 L 144 685 L 100 685 Z" fill={`url(#${p}-vest)`} stroke={INK} strokeWidth="4.4" />
      <path d="M 152 435 L 194 435 L 200 685 L 156 685 Z" fill={`url(#${p}-vest)`} stroke={INK} strokeWidth="4.4" />
      <rect x="92" y="666" width="56" height="40" rx="6" fill="#0F172A" stroke={INK} strokeWidth="4" />
      <rect x="152" y="666" width="56" height="40" rx="6" fill="#0F172A" stroke={INK} strokeWidth="4" />

      <SculptedArm sx={72} sy={222} ex={42} ey={320} wx={54} wy={402} sleeveTone="nebula" handTone="nebula" thickness={13} />
      <path d="M 72 202 L 228 202 L 238 442 L 62 442 Z" fill={`url(#${p}-vibranium)`} stroke={INK} strokeWidth="4.4" />
      <SculptedArm
        sx={228}
        sy={222}
        ex={rightArmPose[0]}
        ey={rightArmPose[1]}
        wx={rightArmPose[2]}
        wy={rightArmPose[3]}
        sleeveTone="nebula"
        handTone="nebula"
        thickness={13}
        openHand
      />

      <rect x="134" y="160" width="32" height="42" fill={`url(#${p}-nebula)`} stroke={INK} strokeWidth="3.8" />
      <path d="M 94 78 C 112 52, 188 52, 206 78 L 204 134 L 172 176 L 128 176 L 96 134 Z" fill={`url(#${p}-nebula)`} stroke={INK} strokeWidth="4.4" />
      <polygon points="152,66 196,76 200,136 168,144 162,92" fill={`url(#${p}-metal)`} stroke={INK} strokeWidth="3.2" />
      <polygon points="88,74 128,36 208,48 214,82 140,74" fill={`url(#${p}-gold)`} stroke={INK} strokeWidth="4" />
      <ellipse cx="128" cy="116" rx="7" ry="4.5" fill="#E0F2FE" stroke={INK} strokeWidth="2" />
      <ellipse cx="172" cy="116" rx="7" ry="4.5" fill="#E0F2FE" stroke={INK} strokeWidth="2" />
      <line x1="138" y1="152" x2="162" y2="152" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
    </g>
  );
};

export const ComicThanos: React.FC<{
  readonly gesture?: number;
}> = ({gesture = 0}) => {
  const p = useStarPrefix();
  return (
    <g>
      <path d="M 95 470 L 165 470 L 158 760 L 88 760 Z" fill={`url(#${p}-pants)`} stroke={INK} strokeWidth="5.2" />
      <path d="M 185 470 L 255 470 L 262 760 L 192 760 Z" fill={`url(#${p}-pants)`} stroke={INK} strokeWidth="5.2" />
      <rect x="78" y="732" width="84" height="54" rx="8" fill="#475569" stroke={INK} strokeWidth="4.8" />
      <rect x="188" y="732" width="84" height="54" rx="8" fill="#475569" stroke={INK} strokeWidth="4.8" />

      <SculptedArm sx={296} sy={222} ex={328} ey={332} wx={308} wy={435} sleeveTone="titan" handTone="titan" thickness={23} />
      {/* Broad Titan torso in Ravager vest */}
      <path d="M 48 185 L 302 185 L 282 480 L 68 480 Z" fill={`url(#${p}-coat)`} stroke={INK} strokeWidth="5.5" />
      <polygon points="118,188 232,188 220,468 130,468" fill="#334155" stroke={INK} strokeWidth="4.4" />
      <SculptedArm
        sx={54}
        sy={222}
        ex={20}
        ey={330}
        wx={-12 - gesture * 14}
        wy={370 - gesture * 55}
        sleeveTone="titan"
        handTone="titan"
        thickness={23}
        openHand
      />

      <rect x="148" y="136" width="54" height="50" fill={`url(#${p}-titan)`} stroke={INK} strokeWidth="4.5" />
      <path d="M 106 60 L 175 38 L 244 60 L 248 128 L 214 176 L 136 176 L 102 128 Z" fill={`url(#${p}-titan)`} stroke={INK} strokeWidth="5.2" />
      <path d="M 125 94 Q 145 86 164 94" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 225 94 Q 205 86 186 94" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
      <ellipse cx="145" cy="108" rx="9" ry="5" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
      <ellipse cx="205" cy="108" rx="9" ry="5" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
      <line x1="164" y1="158" x2="164" y2="173" stroke={INK} strokeWidth="3.5" />
      <line x1="175" y1="156" x2="175" y2="174" stroke={INK} strokeWidth="3.5" />
      <line x1="186" y1="158" x2="186" y2="173" stroke={INK} strokeWidth="3.5" />
      <path d="M 150 144 Q 175 152 200 144" fill="none" stroke={INK} strokeWidth="4.4" strokeLinecap="round" />
    </g>
  );
};

export const ComicCollector: React.FC<{
  readonly blastOut?: number;
}> = ({blastOut = 0}) => {
  const p = useStarPrefix();
  return (
    <g>
      <SculptedArm sx={62} sy={232} ex={22} ey={330} wx={36} wy={420} sleeveTone="tivan" handTone="paleskin" thickness={17} />
      <path d="M 62 210 L 238 210 L 264 710 L 36 710 Z" fill={`url(#${p}-tivan)`} stroke={INK} strokeWidth="4.8" />
      <polygon points="88,214 212,214 226,690 74,690" fill={`url(#${p}-vibranium)`} stroke={INK} strokeWidth="4" />
      <polygon points="58,194 242,194 252,244 48,244" fill="#F8FAFC" stroke={INK} strokeWidth="4.4" />
      <SculptedArm
        sx={238}
        sy={232}
        ex={165}
        ey={295}
        wx={115 - blastOut * 30}
        wy={310}
        sleeveTone="gold"
        handTone="metal"
        thickness={18}
      />
      <rect x={92 - blastOut * 30} y="286" width="44" height="44" rx="10" fill={`url(#${p}-gold)`} stroke={INK} strokeWidth="4" />
      <rect x="132" y="158" width="36" height="42" fill={`url(#${p}-paleskin)`} stroke={INK} strokeWidth="4" />
      <path d="M 98 76 C 118 52, 182 52, 202 76 L 202 134 L 172 174 L 128 174 L 98 134 Z" fill={`url(#${p}-paleskin)`} stroke={INK} strokeWidth="4.4" />
      <polygon points="88,82 128,28 194,38 212,82 184,74 114,74" fill="#F8FAFC" stroke={INK} strokeWidth="4" />
      <path d="M 114 98 L 140 106 M 186 98 L 160 106" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <ellipse cx="126" cy="114" rx="7" ry="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <circle cx="126" cy="114" r="2.8" fill={INK} />
      <ellipse cx="174" cy="114" rx="7" ry="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <circle cx="174" cy="114" r="2.8" fill={INK} />
      <path d="M 134 150 L 166 150" stroke={INK} strokeWidth="3.8" />
    </g>
  );
};

export const ComicTChaka: React.FC<{
  readonly reachLeft?: number;
}> = ({reachLeft = 0}) => {
  const p = useStarPrefix();
  return (
    <g>
      {/* Royal boots beneath ceremonial robe hem */}
      <rect x="86" y="704" width="54" height="24" rx="5" fill="#451A03" stroke={INK} strokeWidth="3.8" />
      <rect x="160" y="704" width="54" height="24" rx="5" fill="#451A03" stroke={INK} strokeWidth="3.8" />
      <SculptedArm sx={244} sy={238} ex={272} ey={335} wx={254} wy={428} sleeveTone="vibranium" handTone="wskin" thickness={17} />
      <path d="M 56 210 L 244 210 L 264 715 L 36 715 Z" fill={`url(#${p}-vibranium)`} stroke={INK} strokeWidth="4.8" />
      <polygon points="102,212 198,212 204,700 96,700" fill="#1E293B" stroke={INK} strokeWidth="4" />
      <polygon points="92,208 208,208 188,266 112,266" fill={`url(#${p}-gold)`} stroke={INK} strokeWidth="4" />
      <SculptedArm
        sx={56}
        sy={238}
        ex={15 - reachLeft * 25}
        ey={305}
        wx={-18 - reachLeft * 25}
        wy={312 - reachLeft * 36}
        sleeveTone="vibranium"
        handTone="wskin"
        thickness={17}
        openHand
      />
      <rect x="132" y="160" width="36" height="44" fill={`url(#${p}-wskin)`} stroke={INK} strokeWidth="4" />
      <path d="M 96 76 C 114 52, 186 52, 204 76 L 204 136 L 176 178 L 124 178 L 96 136 Z" fill={`url(#${p}-wskin)`} stroke={INK} strokeWidth="4.4" />
      <polygon points="96,74 128,48 172,48 204,74 188,88 112,88" fill="#E2E8F0" stroke={INK} strokeWidth="3.5" />
      <polygon points="110,142 190,142 174,182 126,182" fill="#CBD5E1" stroke={INK} strokeWidth="3.5" />
      <ellipse cx="126" cy="116" rx="7" ry="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <circle cx="125" cy="116" r="2.8" fill={INK} />
      <ellipse cx="174" cy="116" rx="7" ry="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <circle cx="173" cy="116" r="2.8" fill={INK} />
      <path d="M 134 156 Q 150 164 166 156" fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
    </g>
  );
};

export const EmbersOfGenesis: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly size?: number;
}> = ({x, y, size = 100}) => {
  const p = useStarPrefix();
  const s = size;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={s * 0.5} cy={s * 0.5} r={s * 0.85} fill={`url(#${p}-ember)`} />
      <rect x={s * 0.16} y={0} width={s * 0.68} height={s} rx={s * 0.16} fill="#0B1324" stroke={`url(#${p}-gold)`} strokeWidth="5" />
      <circle cx={s * 0.5} cy={s * 0.45} r={s * 0.2} fill="#FEF08A" />
      <circle cx={s * 0.38} cy={s * 0.62} r={s * 0.08} fill="#FDE047" />
      <circle cx={s * 0.64} cy={s * 0.34} r={s * 0.07} fill="#E9D5FF" />
    </g>
  );
};

/**
 * Full-body articulated T'Challa composition guaranteeing strict z-order between legs,
 * resting back arms, tailored coat/vest, active front arms, hands & optional quad-blaster.
 */
export const ComicTChalla: React.FC<{
  readonly mood?: StarMood;
  readonly masked?: boolean;
  readonly rimColor?: string;
  readonly gazeX?: number;
  readonly headTilt?: number;
  readonly stride?: number;
  readonly jetBoots?: boolean;
  readonly showLegs?: boolean;
  readonly leftArmPose?: [number, number, number, number];
  readonly rightArmPose?: [number, number, number, number];
  readonly leftFront?: boolean;
  readonly rightFront?: boolean;
  readonly blasterRight?: boolean;
}> = ({
  mood = 'focused',
  masked = false,
  rimColor = '#FACC15',
  gazeX = 0,
  headTilt = 0,
  stride = 0,
  jetBoots = false,
  showLegs = true,
  leftArmPose = [34, 326, 48, 412],
  rightArmPose = [266, 326, 252, 412],
  leftFront = false,
  rightFront = false,
  blasterRight = false,
}) => {
  return (
    <g>
      {showLegs && <ComicTChallaLegs stride={stride} jetBoots={jetBoots} />}

      {!leftFront && (
        <SculptedArm
          sx={62}
          sy={224}
          ex={leftArmPose[0]}
          ey={leftArmPose[1]}
          wx={leftArmPose[2]}
          wy={leftArmPose[3]}
          sleeveTone="coat"
          handTone="wskin"
          thickness={15}
        />
      )}
      {!rightFront && (
        <SculptedArm
          sx={238}
          sy={224}
          ex={rightArmPose[0]}
          ey={rightArmPose[1]}
          wx={rightArmPose[2]}
          wy={rightArmPose[3]}
          sleeveTone="coat"
          handTone="wskin"
          thickness={15}
        />
      )}

      <ComicTChallaTorso rimColor={rimColor} />

      {leftFront && (
        <SculptedArm
          sx={62}
          sy={224}
          ex={leftArmPose[0]}
          ey={leftArmPose[1]}
          wx={leftArmPose[2]}
          wy={leftArmPose[3]}
          sleeveTone="coat"
          handTone="wskin"
          thickness={15}
          openHand
        />
      )}
      {rightFront && (
        <g>
          <SculptedArm
            sx={238}
            sy={224}
            ex={rightArmPose[0]}
            ey={rightArmPose[1]}
            wx={rightArmPose[2]}
            wy={rightArmPose[3]}
            sleeveTone="coat"
            handTone="wskin"
            thickness={15}
            openHand={!blasterRight}
          />
          {blasterRight && (
            <g transform={`translate(${rightArmPose[2] + 4} ${rightArmPose[3] - 26})`}>
              <rect x="0" y="10" width="76" height="22" rx="4" fill="#94A3B8" stroke={INK} strokeWidth="3.8" />
              <rect x="10" y="15" width="44" height="6" fill="#475569" />
              <rect x="52" y="2" width="28" height="10" rx="2" fill="#38BDF8" stroke={INK} strokeWidth="2.8" />
              <rect x="4" y="28" width="16" height="18" rx="3" fill="#334155" stroke={INK} strokeWidth="3" />
            </g>
          )}
        </g>
      )}

      <ComicTChallaHead
        mood={mood}
        masked={masked}
        rimColor={rimColor}
        gazeX={gazeX}
        headTilt={headTilt}
      />
    </g>
  );
};
