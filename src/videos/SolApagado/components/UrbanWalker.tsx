import type {CSSProperties} from 'react';
import {useCurrentFrame} from 'remotion';

export type WalkerMood = 'sunny' | 'shocked' | 'freezing' | 'warm';

type Props = {
  readonly mood: WalkerMood;
  readonly idPrefix: string;
  readonly style?: CSSProperties;
};

/**
 * Brand-new vector character designed specifically for SolApagado:
 * urban protagonist wearing a teal winter coat & mustard scarf.
 */
export const UrbanWalker: React.FC<Props> = ({mood, idPrefix, style}) => {
  const frame = useCurrentFrame();
  const shiver = mood === 'freezing' ? Math.sin(frame * 1.9) * 3.2 : 0;
  const breathe = Math.sin(frame / 34) * 2.5;
  const closed = mood === 'warm';
  const wide = mood === 'shocked';
  const isCold = mood === 'freezing';

  return (
    <svg
      viewBox="0 0 500 660"
      preserveAspectRatio="xMidYMid meet"
      style={{display: 'block', width: '100%', height: '100%', overflow: 'visible', ...style}}
    >
      <defs>
        <linearGradient id={`${idPrefix}-skin`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={isCold ? '#E2E8F0' : '#FFE3C8'} />
          <stop offset="55%" stopColor={isCold ? '#CBD5E1' : '#F3BE98'} />
          <stop offset="100%" stopColor={isCold ? '#94A3B8' : '#C98562'} />
        </linearGradient>
        <linearGradient id={`${idPrefix}-hair`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B2318" />
          <stop offset="100%" stopColor="#140B09" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-coat`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="48%" stopColor="#0F766E" />
          <stop offset="100%" stopColor="#0A3B3D" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-scarf`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="65%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      <g transform={`translate(${shiver} ${breathe})`}>
        {/* Long back hair */}
        <path
          d="M 152 175 C 128 245 130 330 156 365 L 344 365 C 370 330 372 245 348 175 Z"
          fill={`url(#${idPrefix}-hair)`}
        />

        {/* Teal winter coat torso & arms */}
        <path
          d="M 134 362 C 110 420 96 520 98 638 L 402 638 C 404 520 390 420 366 362 C 334 336 290 326 250 326 C 210 326 166 336 134 362 Z"
          fill={`url(#${idPrefix}-coat)`}
        />
        <line x1="250" y1="365" x2="250" y2="638" stroke="#06282B" strokeWidth="5" opacity="0.55" />
        <circle cx="234" cy="442" r="6" fill="#99F6E4" opacity="0.7" />
        <circle cx="234" cy="502" r="6" fill="#99F6E4" opacity="0.7" />
        <circle cx="234" cy="562" r="6" fill="#99F6E4" opacity="0.7" />

        {/* Frost patches on coat when freezing */}
        {isCold && (
          <g opacity="0.78">
            <path d="M 138 386 Q 186 408 232 392" fill="none" stroke="#E0F2FE" strokeWidth="8" strokeLinecap="round" />
            <path d="M 272 394 Q 324 410 368 388" fill="none" stroke="#E0F2FE" strokeWidth="8" strokeLinecap="round" />
          </g>
        )}

        {/* Mustard scarf wrapped warmly */}
        <path
          d="M 164 316 C 188 364 312 364 336 316 C 344 338 338 366 316 376 C 272 392 228 392 184 376 C 162 366 156 338 164 316 Z"
          fill={`url(#${idPrefix}-scarf)`}
        />
        <path
          d={`M 268 358 L 308 356 L ${318 + Math.sin(frame / 22) * 4} 494 L 274 494 Z`}
          fill={`url(#${idPrefix}-scarf)`}
          stroke="#92400E"
          strokeOpacity="0.35"
          strokeWidth="3"
        />

        {/* Neck & Head */}
        <rect x="220" y="270" width="60" height="62" rx="22" fill={`url(#${idPrefix}-skin)`} />
        <ellipse cx="164" cy="204" rx="14" ry="24" fill={`url(#${idPrefix}-skin)`} />
        <ellipse cx="336" cy="204" rx="14" ry="24" fill={`url(#${idPrefix}-skin)`} />
        <path
          d="M 172 186 C 172 122 204 88 250 88 C 296 88 328 122 328 186 C 328 242 294 288 250 296 C 206 288 172 242 172 186 Z"
          fill={`url(#${idPrefix}-skin)`}
        />

        {/* Cheeks */}
        <ellipse
          cx="198"
          cy="228"
          rx="20"
          ry="11"
          fill={isCold ? '#93C5FD' : '#FB7185'}
          opacity={isCold ? 0.55 : 0.35}
        />
        <ellipse
          cx="302"
          cy="228"
          rx="20"
          ry="11"
          fill={isCold ? '#93C5FD' : '#FB7185'}
          opacity={isCold ? 0.55 : 0.35}
        />

        {/* Eyes & Mouth */}
        {closed ? (
          <>
            <path d="M 196 196 Q 214 210 232 196" fill="none" stroke="#23120D" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M 268 196 Q 286 210 304 196" fill="none" stroke="#23120D" strokeWidth="5.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="214" cy="196" rx="17" ry={wide ? 14 : 11} fill="#FFFFFF" />
            <ellipse cx="286" cy="196" rx="17" ry={wide ? 14 : 11} fill="#FFFFFF" />
            <circle cx="214" cy={wide ? 193 : 196} r="7.5" fill="#451A03" />
            <circle cx="286" cy={wide ? 193 : 196} r="7.5" fill="#451A03" />
            <circle cx="217" cy={wide ? 190 : 193} r="2.6" fill="#FFFFFF" />
            <circle cx="289" cy={wide ? 190 : 193} r="2.6" fill="#FFFFFF" />
          </>
        )}

        {/* Brows */}
        <path
          d={wide ? 'M 194 174 Q 214 164 234 174' : 'M 196 178 Q 214 172 232 178'}
          fill="none"
          stroke="#23120D"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d={wide ? 'M 266 174 Q 286 164 306 174' : 'M 268 178 Q 286 172 304 178'}
          fill="none"
          stroke="#23120D"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Nose */}
        <path d="M 248 202 Q 256 220 246 226" fill="none" stroke="#B47254" strokeWidth="4" strokeLinecap="round" />

        {/* Mouth */}
        {mood === 'sunny' || mood === 'warm' ? (
          <path d="M 230 250 Q 250 266 270 250" fill="none" stroke="#7F3B2B" strokeWidth="5" strokeLinecap="round" />
        ) : mood === 'shocked' ? (
          <ellipse cx="250" cy="254" rx="12" ry="15" fill="#632626" />
        ) : (
          <path d="M 232 256 Q 250 248 268 256" fill="none" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        )}

        {/* Front hair + knitted winter beanie */}
        <path
          d="M 164 172 C 168 112 208 76 250 76 C 292 76 332 112 336 172 C 306 138 278 128 250 138 C 222 128 194 138 164 172 Z"
          fill={`url(#${idPrefix}-hair)`}
        />
        <path
          d="M 164 148 C 164 84 202 52 250 52 C 298 52 336 84 336 148 Z"
          fill="#E11D48"
        />
        <rect x="156" y="132" width="188" height="32" rx="16" fill="#BE123C" />
        <circle cx="250" cy="44" r="18" fill="#FFE4E6" />
      </g>
    </svg>
  );
};
