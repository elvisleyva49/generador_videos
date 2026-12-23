import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {StatBadge} from '../../../shared/StatBadge';
import {
  MateoArm,
  MateoDefs,
  MateoHand,
  MateoHead,
  MateoLegs,
  MateoScope,
  MateoTorso,
} from '../components/Mateo';
import {SceneAtmosphere} from '../components/SceneAtmosphere';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.ears;

export const Scene3Ears: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `ae3-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // Beats synced to narration (local 0..617):
  // 0-137: "La primera parada son los oídos." -> Urban park street: full-body Mateo clutching both ears in discomfort!
  // 137-617: "El aire entra a la fuerza por la trompa de Eustaquio, empuja tus tímpanos hacia afuera y puede provocar dolor o hasta romperlos."
  //   -> Anatomical inner-ear cutaway: blast rushes up Eustachian tube & bulges eardrum membrane outward!
  const step = frame >= 137 ? 1 : 0;
  const bulge = clamp01((frame - 220) / 85) * (0.7 + 0.3 * Math.sin(frame * 0.45));
  const painPulse = 0.5 + 0.5 * Math.sin(frame * 0.35);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <MateoScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#131726'}}>
        {/* BEAT 0 (0..137): Grounded park bench path — full-body Mateo clutching both ears */}
        {step === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <MateoDefs />
                <linearGradient id={`${gid}-dusk`} x1="0" y1="0" x2="0.2" y2="1">
                  <stop offset="0%" stopColor="#1E293B" />
                  <stop offset="65%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.45" />
                </linearGradient>
                <linearGradient id={`${gid}-trunk`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#78350F" />
                  <stop offset="100%" stopColor="#451A03" />
                </linearGradient>
                <radialGradient id={`${gid}-canopy`} cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#22C55E" />
                  <stop offset="100%" stopColor="#14532D" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1310" fill={`url(#${gid}-dusk)`} />
              <rect x="0" y="1310" width="1080" height="610" fill="#1E293B" />

              {/* Complete grounded tree on left */}
              <g transform="translate(155 760)">
                <rect x="-20" y="210" width="40" height="340" rx="8" fill={`url(#${gid}-trunk)`} />
                <circle cx="0" cy="150" r="105" fill={`url(#${gid}-canopy)`} />
                <circle cx="-55" cy="190" r="65" fill={`url(#${gid}-canopy)`} />
              </g>

              {/* Grounded wooden park bench on right */}
              <g transform="translate(650 1090)">
                <rect x="28" y="130" width="18" height="105" rx="4" fill="#334155" />
                <rect x="260" y="130" width="18" height="105" rx="4" fill="#334155" />
                <rect x="0" y="35" width="310" height="58" rx="10" fill="#92400E" />
                <rect x="-8" y="110" width="326" height="26" rx="8" fill="#B45309" />
              </g>

              {/* Full-body Mateo standing solidly clutching ears in discomfort */}
              <ellipse cx="470" cy="1424" rx="135" ry="22" fill="#090D16" opacity="0.58" />
              <g transform="translate(320 692)">
                <MateoLegs />
                <MateoTorso />
                <MateoArm d="M 58 242 Q 16 140 84 108" />
                <MateoArm d="M 242 242 Q 284 140 216 108" />
                <MateoHand cx={86} cy={108} r={17} />
                <MateoHand cx={214} cy={108} r={17} />
                <MateoHead mood="pain" puffed={0.55} />

                {/* Red ringing pain waves from both ears */}
                <path d={`M 55 85 Q 35 108 55 132`} fill="none" stroke="#FB923C" strokeWidth="6" strokeLinecap="round" opacity={0.4 + painPulse * 0.6} />
                <path d={`M 245 85 Q 265 108 245 132`} fill="none" stroke="#FB923C" strokeWidth="6" strokeLinecap="round" opacity={0.4 + painPulse * 0.6} />
              </g>
            </svg>
          </div>
        )}

        {/* BEAT 1 (137..617): Volumetric eardrum & Eustachian tube cutaway */}
        {step === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <linearGradient id={`${gid}-ear-bg`} x1="0" y1="0" x2="0.15" y2="1">
                  <stop offset="0%" stopColor="#120816" />
                  <stop offset="60%" stopColor="#261028" />
                  <stop offset="100%" stopColor="#0C0510" />
                </linearGradient>
                <linearGradient id={`${gid}-tissue`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FB7185" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#881337" stopOpacity="0.65" />
                </linearGradient>
                <radialGradient id={`${gid}-drum`} cx="45%" cy="50%" r="55%">
                  <stop offset="0%" stopColor={bulge > 0.45 ? '#FCA5A5' : '#E0F2FE'} />
                  <stop offset="70%" stopColor={bulge > 0.45 ? '#EF4444' : '#38BDF8'} />
                  <stop offset="100%" stopColor="#7F1D1D" />
                </radialGradient>
                <radialGradient id={`${gid}-strain`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-ear-bg)`} />

              {/* Middle-ear chamber + ear canal + ascending Eustachian tube */}
              <g transform="translate(80 480)">
                <ellipse cx="470" cy="480" rx="370" ry="340" fill={`url(#${gid}-tissue)`} stroke="#FDA4AF" strokeOpacity="0.28" strokeWidth="4" />

                {/* Left: Outer ear canal opening */}
                <path
                  d="M 40 420 L 385 450 L 385 550 L 40 520 Z"
                  fill="#09040D"
                  stroke="#FDA4AF"
                  strokeOpacity="0.45"
                  strokeWidth="4"
                />
                {/* Right/Bottom: Eustachian tube forcing compressed air up into middle ear */}
                <path
                  d="M 520 535 Q 655 620 820 845 L 725 895 Q 575 660 470 570 Z"
                  fill="#09040D"
                  stroke="#F59E0B"
                  strokeOpacity="0.55"
                  strokeWidth="4"
                />

                {/* Compressed airflow surging UP the Eustachian tube */}
                <path
                  d="M 760 855 Q 620 650 475 510"
                  fill="none"
                  stroke="#FACC15"
                  strokeWidth="12"
                  strokeDasharray="18 14"
                  strokeDashoffset={frame * 4.2}
                />

                {/* Strain halo when eardrum bulges outward toward the left canal */}
                <circle cx="400" cy="500" r={110 + bulge * 85} fill={`url(#${gid}-strain)`} />

                {/* Eardrum membrane bulging violently LEFTWARD under pressure! */}
                <path
                  d={`M 392 415 Q ${392 - bulge * 92} 500 392 585 Q ${418 - bulge * 35} 500 392 415 Z`}
                  fill={`url(#${gid}-drum)`}
                  stroke="#FFFFFF"
                  strokeOpacity="0.65"
                  strokeWidth="5"
                />

                {/* Middle ear ossicle bones vibrating */}
                <path
                  d={`M ${400 - bulge * 30} 495 L 485 455 L 545 485`}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor="rgba(251, 146, 60, 0.22)"
          beamColor="rgba(253, 186, 116, 0.2)"
          particleColor="#FED7AA"
          vignette={0.58}
        />

        <StatBadge
          text={bulge > 0.35 ? 'Tímpano bajo tensión' : 'Directo a los oídos'}
          tone={bulge > 0.35 ? 'red' : 'orange'}
          top={1522}
          delay={-4}
          fontSize={46}
        />
      </div>
    </MateoScope>
  );
};
