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

const SCENE_DURATION = SCENE_DURATIONS.howTo;

export const Scene5HowTo: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `ae5-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // Beats synced to narration (local 0..544):
  // 0-145: "Por eso nunca lo detengas por vergüenza." -> Back in social lounge: full-body Mateo opens hands rejecting holding it!
  // 145-544: "Si quieres evitar ruido o salpicar, cúbrete con el pliegue del codo o un pañuelo y deja salir el aire."
  //   -> Raises left elbow crease over nose/mouth + holds folded tissue in right hand, letting air release cleanly!
  const coverBeat = clamp01((frame - 165) / 38);
  const sneezeOut = clamp01((frame - 280) / 55);
  const releaseBreath = sneezeOut * (0.6 + 0.4 * Math.sin(frame * 0.25));
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <MateoScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#192228'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <MateoDefs />
              <linearGradient id={`${gid}-wall`} x1="0" y1="0" x2="0.1" y2="1">
                <stop offset="0%" stopColor="#162229" />
                <stop offset="65%" stopColor="#253642" />
                <stop offset="100%" stopColor="#121B21" />
              </linearGradient>
              <linearGradient id={`${gid}-floor`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6B442A" />
                <stop offset="100%" stopColor="#321F12" />
              </linearGradient>
              <radialGradient id={`${gid}-safe-mist`} cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#4ADE80" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1080" height="1920" fill={`url(#${gid}-wall)`} />

            {/* Grounded indoor corner plant in terracotta pot resting on wooden floor */}
            <g transform="translate(115 1135)">
              <rect x="0" y="95" width="90" height="95" rx="14" fill="#B45309" />
              <path d="M 45 95 Q 10 -15 28 -70" fill="none" stroke="#16A34A" strokeWidth="24" strokeLinecap="round" />
              <path d="M 45 95 Q 85 -20 68 -75" fill="none" stroke="#22C55E" strokeWidth="22" strokeLinecap="round" />
            </g>

            {/* Wooden floor */}
            <rect x="0" y="1310" width="1080" height="610" fill={`url(#${gid}-floor)`} />
            <line x1="0" y1="1310" x2="1080" y2="1310" stroke="#FDE68A" strokeOpacity="0.16" strokeWidth="3" />

            {/* Background lounge table with real chair, grounded legs & calm friend reading */}
            <g transform="translate(650 865)">
              <rect x="92" y="168" width="136" height="150" rx="14" fill="#5C3620" stroke="#92400E" strokeWidth="3" />
              <rect x="102" y="340" width="18" height="175" rx="5" fill="#381E0E" />
              <rect x="200" y="340" width="18" height="175" rx="5" fill="#381E0E" />
              <path d="M 95 190 C 80 245 80 310 88 325 L 232 325 C 240 310 240 245 225 190 Z" fill="#0F766E" />
              <path d="M 96 218 Q 74 282 115 314" fill="none" stroke="#115E59" strokeWidth="26" strokeLinecap="round" />
              <path d="M 224 218 Q 246 282 205 314" fill="none" stroke="#115E59" strokeWidth="26" strokeLinecap="round" />
              <circle cx="118" cy="314" r="11" fill="#D2956E" />
              <circle cx="202" cy="314" r="11" fill="#D2956E" />
              <rect x="142" y="145" width="36" height="48" rx="14" fill="#D2956E" />
              <circle cx="160" cy="108" r="46" fill="#D2956E" />
              <path d="M 114 102 C 114 60 136 42 160 42 C 186 42 206 62 206 104 C 186 80 136 80 114 102 Z" fill="#292524" />
              <circle cx="144" cy="108" r="5" fill="#1C1917" />
              <circle cx="176" cy="108" r="5" fill="#1C1917" />
              <path d="M 146 132 Q 160 140 174 132" fill="none" stroke="#5B211F" strokeWidth="4" strokeLinecap="round" />

              <rect x="35" y="340" width="24" height="175" rx="6" fill="#451A03" />
              <rect x="275" y="340" width="24" height="175" rx="6" fill="#451A03" />
              <rect x="10" y="318" width="315" height="28" rx="8" fill="#92400E" />
              <rect x="95" y="294" width="125" height="24" rx="5" fill="#FEF3C7" />
            </g>

            {/* Full-body Mateo demonstrating safe elbow-crease sneeze release */}
            <ellipse cx="430" cy="1424" rx="135" ry="22" fill="#090604" opacity="0.56" />
            <g transform="translate(280 692)">
              <MateoLegs />
              <MateoTorso />

              {coverBeat < 0.3 && (
                <>
                  {/* Open posture declining holding nose */}
                  <MateoArm d="M 58 242 Q 15 310 -8 290" />
                  <MateoArm d="M 242 242 Q 285 310 308 290" />
                  <MateoHand cx={-12} cy={286} />
                  <MateoHand cx={312} cy={286} />
                </>
              )}

              <MateoHead
                mood={sneezeOut > 0.4 ? 'relieved' : coverBeat >= 0.3 ? 'happy' : 'normal'}
                headTilt={coverBeat * 12}
                gazeX={2}
              />

              {coverBeat >= 0.3 && (
                <>
                  {/* Right arm holding white folded tissue ready; left elbow crease brought IN FRONT across nose & mouth! */}
                  <MateoArm d="M 242 242 Q 290 295 255 340" />
                  <polygon points="236,315 282,302 296,356 248,366" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="3" />
                  <MateoHand cx={255} cy={340} r={16} />

                  {/* Bent elbow crease drawn in front of lower face */}
                  <MateoArm d={`M 58 242 L ${128} 142 L ${128 + coverBeat * 88} 118`} width={40} />
                  <MateoHand cx={128 + coverBeat * 96} cy={116} r={16} />
                </>
              )}

              {/* Contained soft mint airflow inside elbow crease */}
              {sneezeOut > 0.1 && (
                <circle cx="135" cy="148" r={42 + releaseBreath * 28} fill={`url(#${gid}-safe-mist)`} />
              )}
            </g>
          </svg>
        </div>

        <SceneAtmosphere
          glowColor="rgba(74, 222, 128, 0.2)"
          beamColor="rgba(167, 243, 208, 0.24)"
          particleColor="#BBF7D0"
          vignette={0.5}
        />

        <StatBadge
          text={coverBeat >= 0.3 ? 'Cúbrete con el codo y suelta' : 'Nunca lo detengas'}
          tone="green"
          top={1522}
          delay={-4}
          fontSize={44}
        />
      </div>
    </MateoScope>
  );
};
