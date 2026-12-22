import type {CSSProperties} from 'react';
import {useCurrentFrame} from 'remotion';

export type CharacterExpression =
  | 'neutral'
  | 'tired'
  | 'hallucinating'
  | 'zombie'
  | 'recovered';

export type CharacterXrayMode = 'none' | 'brain' | 'heart_body';

type Props = {
  readonly expression: CharacterExpression;
  /** 0 = no dark circles, 1 = maximum purple under-eye intensity. */
  readonly darkCircles: number;
  readonly xrayMode: CharacterXrayMode;
  /** Force the full-body x-ray canvas. Defaults to true when xrayMode is heart_body. */
  readonly fullBody?: boolean;
  /** 0..1: dims the holographic brain to a dark blue "powered off" state. */
  readonly brainPower?: number;
  readonly gaze?: 'center' | 'up' | 'screen';
  readonly idPrefix?: string;
  readonly style?: CSSProperties;
};

const CharacterDefs: React.FC<{
  readonly idPrefix: string;
  readonly seed: number;
}> = ({idPrefix, seed}) => (
  <defs>
    <linearGradient id={`${idPrefix}-skin`} x1="0.15" y1="0" x2="0.85" y2="1">
      <stop offset="0%" stopColor="#FFE0C2" />
      <stop offset="42%" stopColor="#F4BE96" />
      <stop offset="78%" stopColor="#DE986F" />
      <stop offset="100%" stopColor="#BC7456" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-neck`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#9C5B43" />
      <stop offset="45%" stopColor="#D28B65" />
      <stop offset="100%" stopColor="#E7A57D" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-hair`} x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stopColor="#4E2E20" />
      <stop offset="45%" stopColor="#2A1711" />
      <stop offset="100%" stopColor="#130B0A" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-hoodie`} x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0%" stopColor="#FF9A5E" />
      <stop offset="34%" stopColor="#E2683C" />
      <stop offset="72%" stopColor="#A63B29" />
      <stop offset="100%" stopColor="#6A211F" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-hood-dark`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#8F3025" />
      <stop offset="100%" stopColor="#4A1619" />
    </linearGradient>
    <radialGradient id={`${idPrefix}-iris`} cx="42%" cy="38%" r="70%">
      <stop offset="0%" stopColor="#B77A45" />
      <stop offset="55%" stopColor="#7B4324" />
      <stop offset="100%" stopColor="#3C1C10" />
    </radialGradient>
    <radialGradient id={`${idPrefix}-eye-white`} cx="50%" cy="40%" r="70%">
      <stop offset="0%" stopColor="#FFFFFF" />
      <stop offset="100%" stopColor="#E8D5CB" />
    </radialGradient>
    <radialGradient id={`${idPrefix}-dark-circle`} cx="50%" cy="35%" r="65%">
      <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.95" />
      <stop offset="52%" stopColor="#7E3F9B" stopOpacity="0.72" />
      <stop offset="100%" stopColor="#3B1B5C" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${idPrefix}-cheek`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#F07868" stopOpacity="0.5" />
      <stop offset="100%" stopColor="#F07868" stopOpacity="0" />
    </radialGradient>
    <linearGradient id={`${idPrefix}-brain`} x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.72" />
      <stop offset="52%" stopColor="#0EA5E9" stopOpacity="0.5" />
      <stop offset="100%" stopColor="#4338CA" stopOpacity="0.62" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-fullbody`} x1="0" y1="0" x2="0.7" y2="1">
      <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.5" />
      <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.34" />
      <stop offset="72%" stopColor="#2563EB" stopOpacity="0.3" />
      <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.5" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-bone`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#F0F9FF" />
      <stop offset="55%" stopColor="#BAE6FD" />
      <stop offset="100%" stopColor="#60A5FA" />
    </linearGradient>
    <linearGradient id={`${idPrefix}-heart`} x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stopColor="#FECACA" />
      <stop offset="35%" stopColor="#F87171" />
      <stop offset="75%" stopColor="#DC2626" />
      <stop offset="100%" stopColor="#7F1D1D" />
    </linearGradient>

    <filter id={`${idPrefix}-blur-6`} x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="6" />
    </filter>
    <filter id={`${idPrefix}-blur-12`} x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="12" />
    </filter>
    <filter id={`${idPrefix}-glow-cyan`} x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="6" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id={`${idPrefix}-glow-red`} x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="10" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    {/* Animated vector grain: clipped to the character silhouette */}
    <filter
      id={`${idPrefix}-grain`}
      x="-5%"
      y="-5%"
      width="110%"
      height="110%"
      colorInterpolationFilters="sRGB"
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.74"
        numOctaves="2"
        seed={seed}
        result="noise"
      />
      <feColorMatrix in="noise" type="saturate" values="0" result="mono" />
      <feComponentTransfer in="mono" result="softNoise">
        <feFuncA type="linear" slope="0.3" intercept="0" />
      </feComponentTransfer>
      <feBlend in="SourceGraphic" in2="softNoise" mode="overlay" result="textured" />
      <feComposite in="textured" in2="SourceGraphic" operator="in" />
    </filter>
  </defs>
);

type FaceProps = {
  readonly idPrefix: string;
  readonly expression: CharacterExpression;
  readonly darkCircles: number;
  readonly gaze: 'center' | 'up' | 'screen';
  readonly frame: number;
  /** Smaller, simplified face used inside the full-body x-ray. */
  readonly mini?: boolean;
};

const FullBodyFace: React.FC<FaceProps> = ({
  idPrefix,
  expression,
  darkCircles,
  frame,
}) => {
  const dc = Math.min(1, Math.max(0, darkCircles));
  const closed = expression === 'zombie' || expression === 'recovered';
  const wide = expression === 'hallucinating';
  const tired = expression === 'tired';
  const eyeRx = wide ? 15 : 13;
  const eyeRy = wide ? 11 : tired ? 5.5 : 9;
  const pupilShift = expression === 'hallucinating' ? Math.sin(frame * 0.31) * 3.2 : 0;
  const droop = expression === 'zombie' ? 2.5 : 0;

  return (
    <g>
      {/* Strong purple under-eye staining */}
      {dc > 0.02 && (
        <>
          <ellipse cx="322" cy="176" rx="24" ry="12" fill={`url(#${idPrefix}-dark-circle)`} opacity={dc} />
          <ellipse cx="378" cy="176" rx="24" ry="12" fill={`url(#${idPrefix}-dark-circle)`} opacity={dc} />
        </>
      )}

      {closed ? (
        <>
          <path
            d={
              expression === 'recovered'
                ? 'M 305 155 Q 322 168 339 155'
                : 'M 305 155 Q 322 165 339 158'
            }
            fill="none"
            stroke="#2B1711"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d={
              expression === 'recovered'
                ? 'M 361 155 Q 378 168 395 155'
                : 'M 361 158 Q 378 165 395 155'
            }
            fill="none"
            stroke="#2B1711"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <ellipse cx="322" cy="155" rx={eyeRx} ry={eyeRy} fill={`url(#${idPrefix}-eye-white)`} />
          <ellipse cx="378" cy="155" rx={eyeRx} ry={eyeRy} fill={`url(#${idPrefix}-eye-white)`} />
          <circle cx={322 + pupilShift} cy={155 + droop} r={wide ? 5 : 6.5} fill="#2A1710" />
          <circle cx={378 + pupilShift} cy={155 + droop} r={wide ? 5 : 6.5} fill="#2A1710" />
          {tired && (
            <>
              <path d="M 306 148 Q 322 145 338 149" fill="none" stroke="#8C4E3E" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 362 149 Q 378 145 394 148" fill="none" stroke="#8C4E3E" strokeWidth="3.5" strokeLinecap="round" />
            </>
          )}
        </>
      )}

      {/* Eyebrows */}
      <path
        d={
          expression === 'hallucinating'
            ? 'M 304 136 Q 322 122 340 132'
            : expression === 'tired'
              ? 'M 304 137 Q 321 125 340 131'
              : 'M 304 134 Q 322 128 340 134'
        }
        fill="none"
        stroke="#3A2117"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d={
          expression === 'hallucinating'
            ? 'M 360 130 Q 378 124 396 138'
            : expression === 'tired'
              ? 'M 360 131 Q 379 125 396 137'
              : 'M 360 134 Q 378 128 396 134'
        }
        fill="none"
        stroke="#3A2117"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Nose */}
      <path
        d="M 350 164 C 347 176 343 184 348 188 C 352 191 357 188 360 184"
        fill="none"
        stroke="#A8614C"
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* Mouth */}
      {expression === 'recovered' ? (
        <path d="M 333 203 Q 350 215 367 203" fill="none" stroke="#77362F" strokeWidth="4.4" strokeLinecap="round" />
      ) : expression === 'hallucinating' ? (
        <ellipse cx="350" cy="204" rx="12" ry="7.5" fill="#43131A" stroke="#8F453B" strokeWidth="3" />
      ) : expression === 'zombie' ? (
        <ellipse cx="350" cy="206" rx="10" ry="8" fill="#3B1118" stroke="#8B4338" strokeWidth="3" />
      ) : expression === 'tired' ? (
        <path d="M 335 207 Q 350 201 365 207" fill="none" stroke="#77362F" strokeWidth="4.2" strokeLinecap="round" />
      ) : (
        <path d="M 334 203 Q 350 212 366 203" fill="none" stroke="#77362F" strokeWidth="4.2" strokeLinecap="round" />
      )}
    </g>
  );
};

const UpperBodyFace: React.FC<FaceProps> = ({
  idPrefix,
  expression,
  darkCircles,
  gaze,
  frame,
}) => {
  const dc = Math.min(1, Math.max(0, darkCircles));
  const closed = expression === 'zombie' || expression === 'recovered';
  const wide = expression === 'hallucinating';
  const tired = expression === 'tired';

  const eyeOpen = wide ? 1.12 : tired ? 0.56 : 1;
  const eyeRx = wide ? 44 : 41;
  const eyeRy = 23.5 * eyeOpen;
  const leftEyeX = 286;
  const rightEyeX = 414;
  const eyeY = 258;

  const gazeX =
    gaze === 'screen' ? 7 : Math.sin(frame / 74) * 1.8;
  const gazeY = gaze === 'up' ? -5.5 : gaze === 'screen' ? 2.6 : Math.cos(frame / 61) * 1.2;
  const dartX = wide ? Math.sin(frame * 0.31) * 8.5 : 0;
  const dartY = wide ? Math.cos(frame * 0.23) * 4.2 : 0;
  const irisR = wide ? 13.5 : 16.5;
  const pupilR = wide ? 5.5 : 7.5;

  const eye = (side: 'left' | 'right') => {
    const cx = side === 'left' ? leftEyeX : rightEyeX;
    const clipId = `${idPrefix}-eye-${side}`;

    return (
      <g>
        {closed ? (
          <>
            <path
              d={
                expression === 'recovered'
                  ? `M ${cx - 37} 256 Q ${cx} 278 ${cx + 37} 256`
                  : `M ${cx - 37} 255 Q ${cx} 271 ${cx + 37} 257`
              }
              fill="none"
              stroke="#2C1812"
              strokeWidth="7"
              strokeLinecap="round"
            />
            {expression === 'recovered' && (
              <>
                <path d={`M ${cx - 22} 268 L ${cx - 25} 276`} stroke="#2C1812" strokeWidth="4" strokeLinecap="round" />
                <path d={`M ${cx} 273 L ${cx} 282`} stroke="#2C1812" strokeWidth="4" strokeLinecap="round" />
                <path d={`M ${cx + 22} 268 L ${cx + 25} 276`} stroke="#2C1812" strokeWidth="4" strokeLinecap="round" />
              </>
            )}
            {expression === 'zombie' && (
              <path
                d={`M ${cx - 33} 277 Q ${cx} 291 ${cx + 33} 278`}
                fill="none"
                stroke="#8A4C82"
                strokeWidth="5"
                strokeLinecap="round"
                opacity={0.3 + dc * 0.55}
              />
            )}
          </>
        ) : (
          <>
            <clipPath id={clipId}>
              <ellipse cx={cx} cy={eyeY} rx={eyeRx} ry={eyeRy} />
            </clipPath>
            <ellipse
              cx={cx}
              cy={eyeY}
              rx={eyeRx}
              ry={eyeRy}
              fill={`url(#${idPrefix}-eye-white)`}
            />
            <g clipPath={`url(#${clipId})`}>
              <circle
                cx={cx + gazeX + dartX}
                cy={eyeY + gazeY + dartY}
                r={irisR}
                fill={`url(#${idPrefix}-iris)`}
              />
              <circle
                cx={cx + gazeX + dartX}
                cy={eyeY + gazeY + dartY}
                r={pupilR}
                fill="#150C09"
              />
              <circle
                cx={cx + gazeX + dartX - pupilR * 0.7}
                cy={eyeY + gazeY + dartY - pupilR * 0.75}
                r={pupilR * 0.45}
                fill="#FFFFFF"
                opacity="0.95"
              />
              <circle
                cx={cx + gazeX + dartX + pupilR * 0.9}
                cy={eyeY + gazeY + dartY + pupilR * 0.9}
                r={pupilR * 0.25}
                fill="#FFD9B8"
                opacity="0.7"
              />
            </g>
            {/* Upper lash / lid line */}
            <path
              d={`M ${cx - eyeRx} ${eyeY} Q ${cx} ${eyeY - eyeRy * 1.15} ${cx + eyeRx} ${eyeY}`}
              fill="none"
              stroke="#2C1812"
              strokeWidth={wide ? 6.5 : 6}
              strokeLinecap="round"
            />
            {tired && (
              <path
                d={`M ${cx - eyeRx - 5} ${eyeY - 8} Q ${cx} ${eyeY - 27} ${cx + eyeRx + 5} ${eyeY - 8}`}
                fill="none"
                stroke="#9B5A47"
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity="0.9"
              />
            )}
          </>
        )}

        {/* Purple dark circles: soft halo + sharper bag line */}
        {dc > 0.01 && (
          <>
            <ellipse
              cx={cx}
              cy={eyeY + 35}
              rx={46}
              ry={17}
              fill={`url(#${idPrefix}-dark-circle)`}
              opacity={dc}
            />
            <path
              d={`M ${cx - 34} ${eyeY + 31} Q ${cx} ${eyeY + 49 + dc * 4} ${cx + 34} ${eyeY + 31}`}
              fill="none"
              stroke="#6D3A8C"
              strokeWidth="5.5"
              strokeLinecap="round"
              opacity={dc * 0.72}
            />
            <path
              d={`M ${cx - 25} ${eyeY + 44 + dc * 3} Q ${cx} ${eyeY + 55 + dc * 4} ${cx + 25} ${eyeY + 44 + dc * 3}`}
              fill="none"
              stroke="#4C1D70"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity={dc * 0.48}
            />
          </>
        )}
      </g>
    );
  };

  const browY =
    expression === 'hallucinating'
      ? Math.sin(frame * 0.17) * 3.5
      : expression === 'tired'
        ? 2
        : 0;

  return (
    <g>
      {/* Cheek warmth */}
      <ellipse cx="258" cy="316" rx="42" ry="26" fill={`url(#${idPrefix}-cheek)`} />
      <ellipse cx="442" cy="316" rx="42" ry="26" fill={`url(#${idPrefix}-cheek)`} />

      {eye('left')}
      {eye('right')}

      {/* Eyebrows */}
      <path
        d={
          expression === 'hallucinating'
            ? `M 248 ${221 + browY} Q 283 199 320 ${212 - browY}`
            : expression === 'tired'
              ? 'M 248 224 Q 284 204 320 216'
              : expression === 'zombie'
                ? 'M 248 228 Q 284 214 320 221'
                : expression === 'recovered'
                  ? 'M 248 221 Q 284 207 320 219'
                  : 'M 248 222 Q 284 207 320 221'
        }
        fill="none"
        stroke="#3B2117"
        strokeWidth="8.5"
        strokeLinecap="round"
      />
      <path
        d={
          expression === 'hallucinating'
            ? `M 380 ${210 + browY} Q 417 202 452 ${219 - browY}`
            : expression === 'tired'
              ? 'M 380 216 Q 416 204 452 225'
              : expression === 'zombie'
                ? 'M 380 221 Q 416 214 452 229'
                : expression === 'recovered'
                  ? 'M 380 219 Q 416 207 452 221'
                  : 'M 380 221 Q 416 207 452 222'
        }
        fill="none"
        stroke="#3B2117"
        strokeWidth="8.5"
        strokeLinecap="round"
      />

      {/* Nose */}
      <path
        d="M 347 267 C 342 291 332 306 340 315 C 347 322 361 320 368 311"
        fill="none"
        stroke="#B66A52"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M 334 316 Q 342 324 352 319"
        fill="none"
        stroke="#9E5845"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <ellipse cx="348" cy="289" rx="5" ry="9" fill="#FFE8D2" opacity="0.6" />

      {/* Mouth */}
      {expression === 'neutral' && (
        <path d="M 322 345 Q 350 359 378 345" fill="none" stroke="#7E3832" strokeWidth="6.5" strokeLinecap="round" />
      )}
      {expression === 'tired' && (
        <>
          <path d="M 320 352 Q 350 342 380 352" fill="none" stroke="#7E3832" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M 334 359 Q 350 364 366 359" fill="none" stroke="#B36B58" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        </>
      )}
      {expression === 'hallucinating' && (
        <>
          <path
            d="M 316 347 Q 330 336 343 346 T 369 346 T 386 349 Q 378 375 350 377 Q 324 374 316 347 Z"
            fill="#43131A"
            stroke="#C97A63"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path d="M 330 356 Q 350 350 370 357 L 368 364 Q 350 359 332 364 Z" fill="#FFF4E8" opacity="0.92" />
          <ellipse cx="350" cy="369" rx="13" ry="5" fill="#C4565A" opacity="0.85" />
        </>
      )}
      {expression === 'zombie' && (
        <>
          <ellipse cx="350" cy="357" rx="22" ry="16" fill="#3C1118" stroke="#8C453C" strokeWidth="5" />
          <ellipse cx="350" cy="365" rx="10" ry="4.5" fill="#A6484D" opacity="0.8" />
          <path d="M 368 365 Q 374 378 369 390" fill="none" stroke="#BAE6FD" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        </>
      )}
      {expression === 'recovered' && (
        <>
          <path d="M 318 342 Q 350 370 382 342" fill="none" stroke="#7E3832" strokeWidth="7" strokeLinecap="round" />
          <path d="M 332 358 Q 350 365 368 358" fill="none" stroke="#F3A58C" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
        </>
      )}

      {/* Chin shadow, rendered over the neck later */}
      <path d="M 292 382 Q 350 428 408 382" fill="none" stroke="#7E4436" strokeWidth="4" opacity="0.3" />
    </g>
  );
};

const BrainOverlay: React.FC<{
  readonly idPrefix: string;
  readonly frame: number;
  readonly brainPower: number;
}> = ({idPrefix, frame, brainPower}) => {
  const power = Math.min(1, Math.max(0, brainPower));
  const breathe = 1 + Math.sin(frame * 0.11) * 0.025;
  const activeColor = power > 0.55 ? '#7DF9FF' : '#60A5FA';

  const neurons = [
    {x: 294, y: 178, phase: 0.2},
    {x: 326, y: 146, phase: 1.4},
    {x: 366, y: 132, phase: 2.1},
    {x: 398, y: 168, phase: 0.9},
    {x: 314, y: 216, phase: 2.8},
    {x: 356, y: 196, phase: 4.0},
    {x: 396, y: 222, phase: 3.2},
    {x: 380, y: 252, phase: 5.1},
    {x: 330, y: 248, phase: 1.9},
  ];

  return (
    <g transform={`translate(350 196) scale(${breathe}) translate(-350 -196)`}>
      {/* dark brain base: reads as "offline" when power is low */}
      <path
        d="M 258 206 C 246 166 272 124 308 112 C 326 98 360 96 384 108 C 426 110 456 152 448 200 C 450 238 428 274 388 282 C 362 296 326 288 304 270 C 276 262 256 238 258 206 Z"
        fill="#0B1B46"
        fillOpacity={0.8}
        stroke="#1E3A8A"
        strokeWidth="5"
      />
      {/* active holographic brain */}
      <g opacity={0.2 + power * 0.8}>
        <path
          d="M 258 206 C 246 166 272 124 308 112 C 326 98 360 96 384 108 C 426 110 456 152 448 200 C 450 238 428 274 388 282 C 362 296 326 288 304 270 C 276 262 256 238 258 206 Z"
          fill={`url(#${idPrefix}-brain)`}
          stroke={activeColor}
          strokeWidth="4"
          filter={`url(#${idPrefix}-glow-cyan)`}
        />
        {/* Central fissure */}
        <path d="M 351 108 C 344 140 358 172 349 202 C 344 230 354 258 350 286" fill="none" stroke={activeColor} strokeWidth="4" opacity="0.8" />
        {/* Gyri, left hemisphere */}
        <path d="M 276 170 C 288 146 316 128 338 130" fill="none" stroke="#CFFAFE" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <path d="M 268 212 C 282 194 292 176 312 160" fill="none" stroke="#A5F3FC" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
        <path d="M 288 246 C 300 226 322 224 337 208" fill="none" stroke="#A5F3FC" strokeWidth="5" strokeLinecap="round" opacity="0.78" />
        <path d="M 312 274 C 318 254 338 250 344 234" fill="none" stroke="#7DD3FC" strokeWidth="4.5" strokeLinecap="round" opacity="0.72" />
        {/* Gyri, right hemisphere */}
        <path d="M 362 132 C 392 126 418 140 430 164" fill="none" stroke="#CFFAFE" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <path d="M 362 166 C 386 154 412 164 432 190" fill="none" stroke="#A5F3FC" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
        <path d="M 360 204 C 382 196 406 204 428 224" fill="none" stroke="#A5F3FC" strokeWidth="5" strokeLinecap="round" opacity="0.78" />
        <path d="M 356 240 C 376 232 398 242 406 264" fill="none" stroke="#7DD3FC" strokeWidth="4.5" strokeLinecap="round" opacity="0.72" />
        {/* Cerebellum */}
        <path d="M 388 272 C 402 266 416 270 422 260" fill="none" stroke="#67E8F9" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
        <path d="M 372 282 C 386 278 398 282 406 274" fill="none" stroke="#67E8F9" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
        {/* Firing neurons */}
        {neurons.map((neuron, index) => {
          const blink = 0.28 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(frame * 0.085 + neuron.phase), 2);
          return (
            <g key={index} opacity={0.18 + power * 0.82 * blink}>
              <circle cx={neuron.x} cy={neuron.y} r={13} fill="#67E8F9" opacity="0.22" filter={`url(#${idPrefix}-blur-6)`} />
              <circle cx={neuron.x} cy={neuron.y} r={5.5} fill="#ECFEFF" />
              {index % 3 === 0 && (
                <circle cx={neuron.x} cy={neuron.y} r={8 + 11 * blink} fill="none" stroke="#A5F3FC" strokeWidth="2.5" opacity={1 - blink} />
              )}
            </g>
          );
        })}
      </g>
    </g>
  );
};

const FULL_BODY_PATH =
  'M 318 270 C 286 280 246 296 228 334 C 208 376 210 434 220 486 C 230 544 244 600 246 660 C 248 714 232 762 224 812 C 238 852 268 876 300 892 L 278 1040 C 268 1120 252 1210 244 1288 C 232 1310 220 1334 236 1350 L 330 1350 C 346 1334 338 1310 328 1286 L 348 1048 L 370 882 L 394 1048 L 414 1286 C 404 1310 396 1334 412 1350 L 506 1350 C 522 1334 510 1310 496 1288 C 488 1210 472 1120 462 1040 L 440 892 C 472 876 502 852 516 812 C 508 762 492 714 494 660 C 496 600 510 544 520 486 C 530 434 532 376 512 334 C 494 296 454 280 422 270 Z';

const FULL_ARM_PATH =
  'M 244 314 C 208 330 178 380 166 446 C 154 514 160 584 174 648 C 182 692 174 760 168 812 C 164 844 180 868 202 866 C 224 864 232 842 226 814 C 216 772 232 716 244 662 C 256 604 274 544 282 494 C 286 448 276 374 244 314 Z';

const RIB_ROWS = [
  {y: 322, spread: 100},
  {y: 358, spread: 111},
  {y: 394, spread: 116},
  {y: 430, spread: 112},
  {y: 466, spread: 102},
  {y: 502, spread: 86},
  {y: 536, spread: 68},
];

const MIRROR = 'translate(700 0) scale(-1 1)';

export const Character: React.FC<Props> = ({
  expression,
  darkCircles,
  xrayMode,
  fullBody,
  brainPower = 1,
  gaze = 'center',
  idPrefix = 'char',
  style,
}) => {
  const frame = useCurrentFrame();
  const isFullBody = fullBody ?? xrayMode === 'heart_body';
  const seed = Math.floor(frame / 4) % 11;
  const breath = Math.sin(frame / 37) * 2.4;
  const headTilt =
    expression === 'hallucinating'
      ? Math.sin(frame * 0.11) * 2.6
      : expression === 'zombie'
        ? 3.2 + Math.sin(frame / 48) * 1.4
        : Math.sin(frame / 74) * 0.9;
  const heartBeat = Math.pow(0.5 + 0.5 * Math.sin(frame * 0.36), 4);
  const heartScale = 1 + heartBeat * 0.14;
  const bodySway = Math.sin(frame / 44) * 1.8;

  if (!isFullBody) {
    return (
      <svg
        viewBox="0 0 700 920"
        preserveAspectRatio="xMidYMid meet"
        style={{display: 'block', width: '100%', height: '100%', overflow: 'visible', ...style}}
      >
        <CharacterDefs idPrefix={idPrefix} seed={seed} />

        <g filter={`url(#${idPrefix}-grain)`}>
          <g transform={`translate(0 ${breath})`}>
            {/* Hoodie body */}
            <path
              d="M 146 924 C 138 774 146 636 176 552 C 196 490 250 452 304 426 L 350 486 L 396 426 C 450 452 504 490 524 552 C 554 636 562 774 554 924 Z"
              fill={`url(#${idPrefix}-hoodie)`}
            />
            {/* Shoulder highlight */}
            <path
              d="M 188 540 C 212 482 260 456 306 438"
              fill="none"
              stroke="#FFD0A6"
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.3"
            />
            <path
              d="M 512 540 C 488 482 440 456 394 438"
              fill="none"
              stroke="#FFD0A6"
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.2"
            />
            {/* Hood behind the neck */}
            <path
              d="M 252 424 C 262 386 302 370 350 370 C 398 370 438 386 448 424 C 474 458 456 490 406 492 L 294 492 C 244 490 226 458 252 424 Z"
              fill={`url(#${idPrefix}-hood-dark)`}
            />

            {/* Neck */}
            <path
              d="M 304 344 C 304 382 300 406 284 426 C 318 456 382 456 416 426 C 400 406 396 382 396 344 Z"
              fill={`url(#${idPrefix}-neck)`}
            />
            <path
              d="M 304 372 C 326 406 374 406 396 372 L 396 400 C 372 430 328 430 304 400 Z"
              fill="#7E4335"
              opacity="0.35"
            />

            {/* Head */}
            <g transform={`rotate(${headTilt} 350 396)`}>
              {/* Ears */}
              <ellipse cx="212" cy="250" rx="21" ry="36" fill={`url(#${idPrefix}-skin)`} />
              <ellipse cx="488" cy="250" rx="21" ry="36" fill={`url(#${idPrefix}-skin)`} />
              <path d="M 206 236 C 216 242 218 256 210 268" fill="none" stroke="#B96E55" strokeWidth="5" strokeLinecap="round" />
              <path d="M 494 236 C 484 242 482 256 490 268" fill="none" stroke="#B96E55" strokeWidth="5" strokeLinecap="round" />

              {/* Face */}
              <path
                d="M 218 228 C 216 136 270 86 350 86 C 430 86 484 136 482 228 C 482 288 464 342 420 378 C 394 398 370 407 350 407 C 330 407 306 398 280 378 C 236 342 218 288 218 228 Z"
                fill={`url(#${idPrefix}-skin)`}
              />
              {/* Soft facial shading */}
              <path
                d="M 224 270 C 226 330 258 372 300 394 C 262 380 228 336 224 270 Z"
                fill="#9E5943"
                opacity="0.24"
              />
              <path
                d="M 476 270 C 474 330 442 372 400 394 C 438 380 472 336 476 270 Z"
                fill="#9E5943"
                opacity="0.2"
              />
              <ellipse cx="350" cy="176" rx="70" ry="30" fill="#FFF1E0" opacity="0.26" />

              <UpperBodyFace
                idPrefix={idPrefix}
                expression={expression}
                darkCircles={darkCircles}
                gaze={gaze}
                frame={frame}
              />

              {/* Hair */}
              <path
                d="M 204 240 C 190 164 228 94 300 72 C 332 52 384 52 414 72 C 484 90 516 160 496 244 C 488 218 474 202 458 190 C 446 214 424 228 402 234 C 386 208 360 196 330 196 C 314 214 292 226 270 230 C 250 236 228 240 204 240 Z"
                fill={`url(#${idPrefix}-hair)`}
              />
              <path
                d="M 304 82 C 284 54 302 30 334 42 C 322 54 328 72 346 82 Z"
                fill={`url(#${idPrefix}-hair)`}
              />
              <path
                d="M 394 78 C 418 46 454 48 468 76 C 446 66 428 82 420 96 Z"
                fill={`url(#${idPrefix}-hair)`}
              />
              <path
                d="M 206 222 C 194 254 196 294 210 322 C 216 288 220 252 230 224 Z"
                fill="#1B0F0C"
              />
              <path
                d="M 494 222 C 506 254 504 294 490 322 C 484 288 480 252 470 224 Z"
                fill="#1B0F0C"
              />
              {/* Hair highlights */}
              <path
                d="M 254 150 C 280 106 322 88 358 90"
                fill="none"
                stroke="#8A5638"
                strokeWidth="8"
                strokeLinecap="round"
                opacity="0.5"
              />
              <path
                d="M 384 100 C 418 108 446 132 460 164"
                fill="none"
                stroke="#764529"
                strokeWidth="7"
                strokeLinecap="round"
                opacity="0.45"
              />
              <path
                d="M 292 128 C 314 108 340 102 364 110"
                fill="none"
                stroke="#A46A45"
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.35"
              />
            </g>

            {/* Collar rim and drawstrings */}
            <path
              d="M 270 444 C 304 486 396 486 430 444"
              fill="none"
              stroke="#FFB07D"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M 276 452 C 310 490 390 490 424 452"
              fill="none"
              stroke="#6F231F"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.6"
            />
            <path
              d={`M 324 478 C 318 532 ${322 + Math.sin(frame / 42) * 5} 582 316 634`}
              fill="none"
              stroke="#FFE3C2"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
            <path
              d={`M 376 478 C 382 532 ${378 + Math.cos(frame / 45) * 5} 582 384 634`}
              fill="none"
              stroke="#FFE3C2"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
            <circle cx="316" cy="638" r="6.5" fill="#FDE68A" />
            <circle cx="384" cy="638" r="6.5" fill="#FDE68A" />

            {/* Kangaroo pocket + fabric folds */}
            <path
              d="M 258 716 C 292 690 408 690 442 716 L 454 834 C 408 858 292 858 246 834 Z"
              fill="rgba(0, 0, 0, 0.14)"
              stroke="rgba(59, 15, 18, 0.36)"
              strokeWidth="5"
            />
            <path
              d="M 270 730 C 304 712 396 712 430 730"
              fill="none"
              stroke="#FFD3AD"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.24"
            />
            <path
              d="M 236 556 C 212 636 204 764 212 906"
              fill="none"
              stroke="#6D241F"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.5"
            />
            <path
              d="M 464 556 C 488 636 496 764 488 906"
              fill="none"
              stroke="#6D241F"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.5"
            />
            <path
              d={`M 150 ${772 + Math.sin(frame / 46) * 5} C 180 760 196 738 204 712`}
              fill="none"
              stroke="#5B1A1B"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.35"
            />
            {/* Embroidered crescent patch */}
            <g transform="translate(458 660)" opacity="0.92">
              <circle r="24" fill="#5A1B1E" opacity="0.55" />
              <path
                d="M 7 -14 A 16 16 0 1 0 7 14 A 12.5 12.5 0 1 1 7 -14 Z"
                fill="#FDE68A"
              />
              <circle cx="12" cy="-5" r="2.4" fill="#FDE68A" />
            </g>
          </g>

          {xrayMode === 'brain' && (
            <BrainOverlay idPrefix={idPrefix} frame={frame} brainPower={brainPower} />
          )}
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 700 1400"
      preserveAspectRatio="xMidYMid meet"
      style={{display: 'block', width: '100%', height: '100%', overflow: 'visible', ...style}}
    >
      <CharacterDefs idPrefix={idPrefix} seed={seed} />
      <clipPath id={`${idPrefix}-body-clip`}>
        <path d={FULL_BODY_PATH} />
      </clipPath>

      <g filter={`url(#${idPrefix}-grain)`}>
        <g transform={`translate(0 ${bodySway})`}>
          {/* Soft holographic aura behind the body */}
          <ellipse
            cx="350"
            cy="640"
            rx="190"
            ry="560"
            fill="#0EA5E9"
            opacity={0.1 + Math.sin(frame / 31) * 0.025}
            filter={`url(#${idPrefix}-blur-12)`}
          />

          {/* Translucent full-body silhouette */}
          <path
            d={FULL_BODY_PATH}
            fill="#071B36"
            fillOpacity="0.82"
            stroke="#38BDF8"
            strokeOpacity="0.55"
            strokeWidth="6"
            filter={`url(#${idPrefix}-blur-6)`}
          />
          <path
            d={FULL_BODY_PATH}
            fill={`url(#${idPrefix}-fullbody)`}
            stroke="#7DD3FC"
            strokeOpacity="0.72"
            strokeWidth="3.5"
          />
          <path
            d={FULL_ARM_PATH}
            fill={`url(#${idPrefix}-fullbody)`}
            stroke="#7DD3FC"
            strokeOpacity="0.6"
            strokeWidth="3.2"
          />
          <path
            d={FULL_ARM_PATH}
            transform={MIRROR}
            fill={`url(#${idPrefix}-fullbody)`}
            stroke="#7DD3FC"
            strokeOpacity="0.6"
            strokeWidth="3.2"
          />

          {/* Horizontal scan lines travelling through the body */}
          <g clipPath={`url(#${idPrefix}-body-clip)`} opacity="0.6">
            {Array.from({length: 56}, (_, index) => (
              <rect
                key={index}
                x="150"
                y={-30 + index * 26 + ((frame * 2.4) % 26)}
                width="400"
                height="2.2"
                fill="#7DD3FC"
                opacity="0.24"
              />
            ))}
          </g>

          {/* Lungs */}
          <g opacity={0.9}>
            <path
              d="M 336 360 C 300 346 266 370 254 416 C 244 462 256 512 280 542 C 304 562 328 552 338 524 Z"
              fill="#22D3EE"
              opacity="0.16"
            />
            <path
              d="M 336 360 C 300 346 266 370 254 416 C 244 462 256 512 280 542 C 304 562 328 552 338 524 Z"
              transform={MIRROR}
              fill="#22D3EE"
              opacity="0.16"
            />
            <path d="M 350 334 C 326 338 300 352 282 380" fill="none" stroke="#A5F3FC" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
            <path d="M 350 334 C 374 338 400 352 418 380" fill="none" stroke="#A5F3FC" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
            <path d="M 300 366 C 292 408 292 456 304 500" fill="none" stroke="#A5F3FC" strokeWidth="2.5" strokeDasharray="7 10" opacity="0.42" />
            <path d="M 400 366 C 408 408 408 456 396 500" fill="none" stroke="#A5F3FC" strokeWidth="2.5" strokeDasharray="7 10" opacity="0.42" />
          </g>

          {/* Liver and stomach hints */}
          <path
            d="M 372 548 C 410 530 452 532 468 554 C 464 588 432 606 390 598 C 376 590 370 570 372 548 Z"
            fill="#FB923C"
            opacity="0.2"
          />
          <path
            d="M 330 560 C 302 558 290 580 296 608 C 304 630 330 630 340 610 C 346 592 344 572 330 560 Z"
            fill="#F472B6"
            opacity="0.16"
          />
          <ellipse cx="302" cy="640" rx="20" ry="30" fill="#F87171" opacity="0.15" transform="rotate(-14 302 640)" />
          <ellipse cx="398" cy="646" rx="20" ry="30" fill="#F87171" opacity="0.15" transform="rotate(14 398 646)" />

          {/* Major vessels */}
          <g fill="none" strokeLinecap="round" filter={`url(#${idPrefix}-glow-red)`}>
            {/* Aorta rising to the neck */}
            <path d="M 368 430 C 368 390 364 348 350 274" stroke="#F87171" strokeWidth="11" opacity="0.92" />
            <path d="M 358 334 C 330 318 300 314 270 320" stroke="#F87171" strokeWidth="7" opacity="0.8" />
            <path d="M 358 334 C 386 318 416 316 442 324" stroke="#F87171" strokeWidth="7" opacity="0.8" />
            <path d="M 355 352 C 364 396 360 414 369 428" stroke="#F87171" strokeWidth="6" opacity="0.95" />
            {/* Vena cava and femoral branches */}
            <path d="M 340 500 C 336 574 332 650 334 742" stroke="#60A5FA" strokeWidth="10" opacity="0.82" />
            <path d="M 334 742 C 318 800 306 880 296 1010" stroke="#60A5FA" strokeWidth="7" opacity="0.62" />
            <path d="M 366 742 C 384 800 396 880 404 1010" stroke="#60A5FA" strokeWidth="7" opacity="0.62" />
            {/* Pulmonary branches */}
            <path d="M 358 438 C 332 452 308 492 294 548 C 288 590 280 646 274 692" stroke="#38BDF8" strokeWidth="8" opacity="0.68" />
            <path d="M 380 438 C 406 458 430 508 440 568 C 446 612 454 660 460 700" stroke="#38BDF8" strokeWidth="8" opacity="0.68" />
          </g>

          {/* Skeleton: spine */}
          <g>
            <path d="M 350 248 L 350 752" stroke="#BAE6FD" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
            {Array.from({length: 18}, (_, index) => (
              <rect
                key={index}
                x={341 + Math.sin(index * 0.55) * 2}
                y={262 + index * 27}
                width="18"
                height="15"
                rx="6"
                fill={`url(#${idPrefix}-bone)`}
                stroke="#E0F2FE"
                strokeWidth="2"
                opacity="0.82"
              />
            ))}
          </g>

          {/* Pelvis */}
          <g fill="none" stroke={`url(#${idPrefix}-bone)`} strokeWidth="8" strokeLinecap="round">
            <path d="M 286 742 C 308 768 392 768 414 742" />
            <path d="M 290 752 C 266 778 260 812 278 838 C 302 848 326 832 336 812" />
            <path d="M 410 752 C 434 778 440 812 422 838 C 398 848 374 832 364 812" />
            <path d="M 336 812 C 340 838 360 838 364 812" opacity="0.7" />
          </g>

          {/* Arm bones */}
          <g fill="none" stroke={`url(#${idPrefix}-bone)`} strokeLinecap="round" opacity="0.86">
            <path d="M 248 338 L 190 584 L 196 810" strokeWidth="8" />
            <path d="M 202 584 L 206 812" strokeWidth="6" opacity="0.8" />
            <path d="M 452 338 L 510 584 L 504 810" strokeWidth="8" />
            <path d="M 498 584 L 494 812" strokeWidth="6" opacity="0.8" />
            <circle cx="246" cy="338" r="13" fill="#BAE6FD" stroke="none" />
            <circle cx="454" cy="338" r="13" fill="#BAE6FD" stroke="none" />
            <circle cx="192" cy="584" r="10" fill="#BAE6FD" stroke="none" />
            <circle cx="508" cy="584" r="10" fill="#BAE6FD" stroke="none" />
            {[-16, -6, 4, 14].map((offset) => (
              <g key={offset}>
                <path d={`M ${188 + offset} 816 L ${184 + offset} 850`} strokeWidth="4.5" />
                <path d={`M ${512 - offset} 816 L ${516 - offset} 850`} strokeWidth="4.5" />
              </g>
            ))}
          </g>

          {/* Leg bones */}
          <g fill="none" stroke={`url(#${idPrefix}-bone)`} strokeLinecap="round" opacity="0.86">
            <path d="M 306 830 L 286 1068" strokeWidth="10" />
            <path d="M 394 830 L 414 1068" strokeWidth="10" />
            <path d="M 278 1082 L 264 1286" strokeWidth="8" />
            <path d="M 292 1084 L 278 1288" strokeWidth="5.5" opacity="0.8" />
            <path d="M 422 1082 L 436 1286" strokeWidth="8" />
            <path d="M 408 1084 L 422 1288" strokeWidth="5.5" opacity="0.8" />
            <ellipse cx="286" cy="1070" rx="17" ry="13" fill="#BAE6FD" stroke="none" />
            <ellipse cx="414" cy="1070" rx="17" ry="13" fill="#BAE6FD" stroke="none" />
            <path d="M 264 1292 L 256 1322 L 300 1330" strokeWidth="7" />
            <path d="M 436 1292 L 444 1322 L 400 1330" strokeWidth="7" />
          </g>

          {/* Ribcage */}
          <g fill="none" stroke={`url(#${idPrefix}-bone)`} strokeWidth="7.5" strokeLinecap="round" opacity="0.86">
            {RIB_ROWS.map((rib) => (
              <g key={rib.y}>
                <path
                  d={`M 342 ${rib.y} C ${350 - rib.spread * 0.45} ${rib.y - 20} ${350 - rib.spread} ${rib.y - 12} ${350 - rib.spread + 3} ${rib.y + 22}`}
                />
                <path
                  d={`M 358 ${rib.y} C ${350 + rib.spread * 0.45} ${rib.y - 20} ${350 + rib.spread} ${rib.y - 12} ${350 + rib.spread - 3} ${rib.y + 22}`}
                />
              </g>
            ))}
            <path d="M 348 304 C 312 286 276 288 244 310" strokeWidth="8" />
            <path d="M 352 304 C 388 286 424 288 456 310" strokeWidth="8" />
            <path d="M 350 322 L 350 526" stroke="#E0F2FE" strokeWidth="9" opacity="0.65" />
          </g>

          {/* Beating heart */}
          <ellipse
            cx="369"
            cy="456"
            rx={94 + heartBeat * 22}
            ry={82 + heartBeat * 20}
            fill="#EF4444"
            opacity={0.14 + heartBeat * 0.14}
            filter={`url(#${idPrefix}-blur-12)`}
          />
          <g transform={`translate(369 446) scale(${heartScale}) translate(-369 -446)`}>
            <path
              d="M 369 512 C 336 486 316 456 321 430 C 325 408 350 400 369 421 C 388 400 413 408 417 430 C 422 456 402 486 369 512 Z"
              fill={`url(#${idPrefix}-heart)`}
              stroke="#FEE2E2"
              strokeWidth="3.5"
              filter={`url(#${idPrefix}-glow-red)`}
            />
            <path d="M 340 438 C 345 421 360 416 372 426" fill="none" stroke="#FECACA" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
            <path d="M 364 440 C 362 458 366 472 372 488" fill="none" stroke="#7F1D1D" strokeWidth="4" strokeLinecap="round" opacity="0.45" />
          </g>
          {/* Tiny ECG sparks over the heart */}
          {Array.from({length: 6}, (_, index) => {
            const phase = (frame * 0.06 + index / 6) % 1;
            const angle = index * 1.05 + 0.4;
            const radius = 64 + phase * 74;
            return (
              <circle
                key={index}
                cx={369 + Math.cos(angle) * radius}
                cy={456 + Math.sin(angle) * radius * 0.85}
                r={5 * (1 - phase)}
                fill="#FCA5A5"
                opacity={(1 - phase) * 0.8 * heartBeat}
              />
            );
          })}

          {/* Neck and head */}
          <path
            d="M 322 224 L 320 288 C 328 304 372 304 380 288 L 378 224 Z"
            fill={`url(#${idPrefix}-neck)`}
            opacity="0.92"
          />
          <g transform={`rotate(${headTilt * 0.7} 350 250)`}>
            <ellipse cx="270" cy="150" rx="13" ry="23" fill={`url(#${idPrefix}-skin)`} />
            <ellipse cx="430" cy="150" rx="13" ry="23" fill={`url(#${idPrefix}-skin)`} />
            <path
              d="M 278 134 C 278 84 308 58 350 58 C 392 58 422 84 422 134 C 422 174 402 214 374 234 C 360 244 340 244 326 234 C 298 214 278 174 278 134 Z"
              fill={`url(#${idPrefix}-skin)`}
            />
            <path
              d="M 282 148 C 284 186 304 218 334 236 C 310 224 288 190 282 148 Z"
              fill="#9E5943"
              opacity="0.26"
            />
            <ellipse cx="288" cy="188" rx="22" ry="14" fill={`url(#${idPrefix}-cheek)`} />
            <ellipse cx="412" cy="188" rx="22" ry="14" fill={`url(#${idPrefix}-cheek)`} />

            <FullBodyFace
              idPrefix={idPrefix}
              expression={expression}
              darkCircles={darkCircles}
              gaze={gaze}
              frame={frame}
              mini
            />

            {/* Hair */}
            <path
              d="M 274 140 C 268 86 300 42 350 42 C 402 42 434 88 426 142 C 410 112 386 96 350 98 C 316 96 290 112 274 140 Z"
              fill={`url(#${idPrefix}-hair)`}
            />
            <path
              d="M 306 70 C 292 50 306 34 330 44 C 320 54 324 66 338 74 Z"
              fill={`url(#${idPrefix}-hair)`}
            />
            <path
              d="M 398 66 C 416 42 442 46 450 68 C 434 60 420 72 414 82 Z"
              fill={`url(#${idPrefix}-hair)`}
            />
            <path
              d="M 276 134 C 268 160 270 184 280 200 C 282 176 286 154 292 136 Z"
              fill="#1B0F0C"
            />
            <path
              d="M 424 134 C 432 160 430 184 420 200 C 418 176 414 154 408 136 Z"
              fill="#1B0F0C"
            />
            <path
              d="M 308 100 C 324 82 350 76 372 82"
              fill="none"
              stroke="#8A5638"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.48"
            />

            {/* Translucent skull overlay */}
            <path
              d="M 284 136 C 284 84 316 54 350 54 C 384 54 416 84 416 136 C 416 176 396 214 370 228 L 330 228 C 304 214 284 176 284 136 Z"
              fill="none"
              stroke="#BAE6FD"
              strokeWidth="4"
              strokeDasharray="10 9"
              opacity={0.45 + Math.sin(frame / 30) * 0.1}
            />
            {/* Holographic ring around the head */}
            <ellipse
              cx="350"
              cy="142"
              rx={90 + Math.sin(frame / 34) * 5}
              ry="28"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.5"
              opacity="0.42"
              transform="rotate(-12 350 142)"
            />
          </g>
        </g>
      </g>
    </svg>
  );
};
