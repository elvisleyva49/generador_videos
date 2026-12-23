import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {StatBadge} from '../../../shared/StatBadge';
import {
  MateoArm,
  MateoDefs,
  MateoHand,
  MateoHead,
  MateoScope,
  MateoTorso,
} from '../components/Mateo';
import {SceneAtmosphere} from '../components/SceneAtmosphere';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.throatEyes;

export const Scene4ThroatEyes: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `ae4-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // Beats synced to narration (local 0..597):
  // 0-264: "Esa misma sacudida tensa la garganta y eleva la presión en la cabeza." -> Bathroom sink vanity (occluding waist) + mirror: Mateo grasps tense neck!
  // 264-597: "En casos extremos llegan a reventarse pequeños vasos en los ojos o desgarrarse el cuello." -> Volumetric eyeball capillaries + neck muscle strain!
  const step = frame >= 264 ? 1 : 0;
  const capillary = clamp01((frame - 285) / 85);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.35);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <MateoScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#121926'}}>
        {/* BEAT 0 (0..264): Bathroom sink & mirror (physical vanity naturally occludes lower body) */}
        {step === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <MateoDefs />
                <linearGradient id={`${gid}-tile`} x1="0" y1="0" x2="0.1" y2="1">
                  <stop offset="0%" stopColor="#162231" />
                  <stop offset="65%" stopColor="#223246" />
                  <stop offset="100%" stopColor="#101824" />
                </linearGradient>
                <linearGradient id={`${gid}-mirror`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#334155" />
                  <stop offset="65%" stopColor="#1E293B" />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
                <linearGradient id={`${gid}-vanity`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E2E8F0" />
                  <stop offset="45%" stopColor="#CBD5E1" />
                  <stop offset="100%" stopColor="#64748B" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-tile)`} />
              {/* Subtle wall tile seams */}
              {[680, 840, 1000, 1160].map((ty) => (
                <line key={ty} x1="0" y1={ty} x2="1080" y2={ty} stroke="#94A3B8" strokeOpacity="0.1" strokeWidth="2" />
              ))}

              {/* Mounted bathroom mirror behind Mateo */}
              <rect x="210" y="495" width="660" height="660" rx="28" fill={`url(#${gid}-mirror)`} stroke="#94A3B8" strokeWidth="10" />
              <polygon points="240,505 390,505 270,1145 220,1145" fill="#FFFFFF" opacity="0.06" />

              {/* Hanging blue bathroom towel mounted on right wall */}
              <g transform="translate(915 805)">
                <rect x="-15" y="-12" width="110" height="14" rx="6" fill="#94A3B8" />
                <rect x="0" y="0" width="82" height="230" rx="12" fill="#0284C7" />
              </g>

              {/* Mateo standing behind vanity grasping his tense throat */}
              <g transform="translate(390 715)">
                <MateoTorso />
                <MateoArm d="M 58 242 Q 40 350 92 430" />
                <MateoHand cx={92} cy={430} />
                <MateoHead mood="pain" puffed={0.4} redEye={0.7} />
                <MateoArm d="M 242 242 Q 250 185 168 182" />
                <MateoHand cx={162} cy={182} r={16} />

                {/* Red throat/neck strain pulse rings */}
                <ellipse
                  cx="150"
                  cy="176"
                  rx={32 + pulse * 14}
                  ry={16 + pulse * 6}
                  fill="none"
                  stroke="#F87171"
                  strokeWidth="5"
                  opacity={0.45 + pulse * 0.5}
                />
              </g>

              {/* Foreground bathroom marble countertop + ceramic sink occluding lower torso */}
              <rect x="0" y="1185" width="1080" height="735" fill="#0B121C" />
              <rect x="60" y="1155" width="960" height="58" rx="14" fill={`url(#${gid}-vanity)`} />
              <path d="M 330 1155 Q 540 1230 750 1155 Z" fill="#F8FAFC" />
              {/* Chrome faucet */}
              <path d="M 540 1155 L 540 1095 Q 540 1065 510 1080" fill="none" stroke="#CBD5E1" strokeWidth="16" strokeLinecap="round" />
            </svg>
          </div>
        )}

        {/* BEAT 1 (264..597): Close-up volumetric eyeball red capillaries + strained throat cords */}
        {step === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <linearGradient id={`${gid}-med`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14070D" />
                  <stop offset="60%" stopColor="#2A0C18" />
                  <stop offset="100%" stopColor="#0C0408" />
                </linearGradient>
                <radialGradient id={`${gid}-sclera`} cx="45%" cy="38%" r="60%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="72%" stopColor="#F1E4E4" />
                  <stop offset="100%" stopColor="#FCA5A5" />
                </radialGradient>
                <radialGradient id={`${gid}-iris-zoom`} cx="45%" cy="42%" r="65%">
                  <stop offset="0%" stopColor="#855640" />
                  <stop offset="55%" stopColor="#4A2B1B" />
                  <stop offset="100%" stopColor="#180B06" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-med)`} />

              {/* Volumetric Eyeball close-up (top zone) */}
              <g transform="translate(540 760)">
                <ellipse cx="0" cy="0" rx="285" ry="185" fill={`url(#${gid}-sclera)`} stroke="#FCA5A5" strokeOpacity="0.4" strokeWidth="6" />
                {/* Red delicate branching capillaries bursting outward across sclera */}
                <g opacity={0.25 + capillary * 0.75}>
                  <path d="M -255 -20 Q -185 -45 -135 -15 Q -105 10 -80 0" fill="none" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
                  <path d="M -220 65 Q -160 35 -115 55" fill="none" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
                  <path d="M 255 15 Q 190 -30 135 -10 Q 105 15 80 5" fill="none" stroke="#DC2626" strokeWidth="5.5" strokeLinecap="round" />
                  <path d="M 225 -70 Q 170 -50 120 -58" fill="none" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="-165" cy="-22" r={10 + capillary * 12} fill="#EF4444" opacity="0.35" />
                  <circle cx="170" cy="-12" r={12 + capillary * 14} fill="#EF4444" opacity="0.35" />
                </g>
                {/* Detailed iris, pupil, and bright window glint */}
                <circle cx="0" cy="0" r="88" fill={`url(#${gid}-iris-zoom)`} />
                <circle cx="0" cy="0" r="40" fill="#0F0705" />
                <circle cx="-26" cy="-28" r="18" fill="#FFFFFF" opacity="0.9" />
                <circle cx="24" cy="26" r="8" fill="#FFFFFF" opacity="0.45" />
              </g>

              {/* Organic anatomical neck & windpipe silhouette pulsing tightly below */}
              <g transform="translate(300 1035)">
                <path
                  d="M 105 10 C 120 110 115 215 45 315 L 435 315 C 365 215 360 110 375 10 Z"
                  fill="#4C1D24"
                  stroke="#FCA5A5"
                  strokeOpacity="0.32"
                  strokeWidth="4"
                />
                {/* Central cartilaginous trachea rings */}
                <rect x="208" y="25" width="64" height="275" rx="22" fill="#2A0B12" stroke="#F87171" strokeOpacity="0.45" strokeWidth="3" />
                {[55, 95, 135, 175, 215, 255].map((ry) => (
                  <rect key={ry} x="214" y={ry} width="52" height="14" rx="7" fill="#FDA4AF" opacity={0.45 + pulse * 0.35} />
                ))}
                {/* Flanking strained neck muscle cords */}
                {[-95, 95].map((dx, i) => (
                  <path
                    key={i}
                    d={`M ${240 + dx} 28 Q ${240 + dx * (1.28 + pulse * 0.14)} 165 ${240 + dx * 1.1} 295`}
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="14"
                    strokeLinecap="round"
                    opacity={0.7 + pulse * 0.3}
                  />
                ))}
              </g>
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor="rgba(239, 68, 68, 0.24)"
          beamColor="rgba(252, 165, 165, 0.22)"
          particleColor="#FECACA"
          vignette={0.58}
        />

        <StatBadge
          text={step === 1 ? 'Vasos y cuello en riesgo' : 'Tensión en garganta y cabeza'}
          tone="red"
          top={1522}
          delay={-4}
          fontSize={44}
        />
      </div>
    </MateoScope>
  );
};
