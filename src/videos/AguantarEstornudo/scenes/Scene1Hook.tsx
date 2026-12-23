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

const SCENE_DURATION = SCENE_DURATIONS.hook;

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `ae1-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // Beats synced to narration (0..517):
  // 0-196: "¿Qué pasaría si te aguantas un estornudo?" -> Mateo standing full-body in quiet lounge feels tickle, tries to hold back!
  // 196-517: "Ese aire comprimido no desaparece: busca salida dentro de tu cabeza." -> Clamps nose shut, cheeks puff, pressure rings trapped inside!
  const holdPhase = clamp01((frame - 175) / 28);
  const trappedPulse = holdPhase * (0.5 + 0.5 * Math.sin(frame * 0.42));
  const shakeX = holdPhase > 0.2 ? Math.sin(frame * 2.1) * holdPhase * 4.5 : 0;
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <MateoScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#1B1816'}}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: `scale(${zoom}) translate(${shakeX}px, 0px)`,
            transformOrigin: 'center center',
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <MateoDefs />
              <linearGradient id={`${gid}-wall`} x1="0" y1="0" x2="0.1" y2="1">
                <stop offset="0%" stopColor="#1E1A17" />
                <stop offset="62%" stopColor="#2F2721" />
                <stop offset="100%" stopColor="#16120F" />
              </linearGradient>
              <linearGradient id={`${gid}-sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0284C7" />
                <stop offset="72%" stopColor="#7DD3FC" />
                <stop offset="100%" stopColor="#FEF3C7" />
              </linearGradient>
              <linearGradient id={`${gid}-floor`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5C3D28" />
                <stop offset="100%" stopColor="#291910" />
              </linearGradient>
              <linearGradient id={`${gid}-trunk`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#78350F" />
                <stop offset="100%" stopColor="#451A03" />
              </linearGradient>
              <radialGradient id={`${gid}-canopy`} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#4ADE80" />
                <stop offset="55%" stopColor="#16A34A" />
                <stop offset="100%" stopColor="#14532D" />
              </radialGradient>
              <radialGradient id={`${gid}-trap`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F87171" stopOpacity="0.65" />
                <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1080" height="1920" fill={`url(#${gid}-wall)`} />

            {/* Window looking outside onto grounded park tree with complete trunk & grass */}
            <g transform="translate(80 515)">
              <rect width="340" height="390" rx="20" fill={`url(#${gid}-sky)`} stroke="#475569" strokeWidth="10" />
              <rect x="0" y="315" width="340" height="75" rx="6" fill="#15803D" />
              {/* Complete grounded tree outside window (trunk + canopy) */}
              <rect x="206" y="210" width="28" height="118" rx="6" fill={`url(#${gid}-trunk)`} />
              <circle cx="220" cy="185" r="64" fill={`url(#${gid}-canopy)`} />
              <circle cx="185" cy="205" r="42" fill={`url(#${gid}-canopy)`} />
              <line x1="170" y1="0" x2="170" y2="390" stroke="#475569" strokeWidth="8" />
              <line x1="0" y1="195" x2="340" y2="195" stroke="#475569" strokeWidth="8" />
              <polygon points="20,0 130,0 50,390 0,390" fill="#FFFFFF" opacity="0.08" />
            </g>

            {/* Wooden lounge floor */}
            <rect x="0" y="1310" width="1080" height="610" fill={`url(#${gid}-floor)`} />
            <line x1="0" y1="1310" x2="1080" y2="1310" stroke="#FDE68A" strokeOpacity="0.18" strokeWidth="3" />

            {/* Background reading table with real chair, grounded legs & seated reader reading */}
            <g transform="translate(650 865)">
              {/* Wooden chair backrest & legs anchored to wooden floor */}
              <rect x="92" y="168" width="136" height="150" rx="14" fill="#5C3620" stroke="#92400E" strokeWidth="3" />
              <rect x="102" y="340" width="18" height="175" rx="5" fill="#381E0E" />
              <rect x="200" y="340" width="18" height="175" rx="5" fill="#381E0E" />
              {/* Reader seated on chair behind table with arms resting on book */}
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
              <path d="M 146 132 Q 160 136 174 132" fill="none" stroke="#5B211F" strokeWidth="4" strokeLinecap="round" />

              {/* Real grounded wooden table legs & tabletop */}
              <rect x="35" y="340" width="24" height="175" rx="6" fill="#451A03" />
              <rect x="275" y="340" width="24" height="175" rx="6" fill="#451A03" />
              <rect x="10" y="318" width="315" height="28" rx="8" fill="#92400E" stroke="#FDE68A" strokeOpacity="0.2" strokeWidth="2" />
              {/* Open book on tabletop */}
              <rect x="95" y="294" width="125" height="24" rx="5" fill="#FEF3C7" />
            </g>

            {/* Full-body Mateo standing solidly on wooden floor */}
            <ellipse cx="430" cy="1424" rx="135" ry="22" fill="#090604" opacity="0.58" />
            <g transform="translate(280 692)">
              {/* Internal trapped pressure aura building inside head when holding nose */}
              {holdPhase > 0.1 && (
                <circle
                  cx="150"
                  cy="108"
                  r={74 + trappedPulse * 52}
                  fill={`url(#${gid}-trap)`}
                />
              )}

              <MateoLegs />
              <MateoTorso />

              {holdPhase < 0.3 ? (
                <>
                  <MateoArm d="M 58 242 Q 35 340 62 430" />
                  <MateoArm d="M 242 242 Q 290 220 222 145" />
                  <MateoHand cx={62} cy={434} />
                  <MateoHand cx={218} cy={142} />
                </>
              ) : (
                <>
                  {/* Clamping nose and mouth shut with fingers */}
                  <MateoArm d="M 58 242 Q 28 195 128 126" />
                  <MateoArm d="M 242 242 Q 272 195 172 126" />
                  <MateoHand cx={132} cy={126} r={16} />
                  <MateoHand cx={168} cy={126} r={16} />
                </>
              )}

              <MateoHead
                mood={holdPhase >= 0.3 ? 'holding' : 'tickle'}
                puffed={holdPhase}
                headTilt={holdPhase >= 0.3 ? 3 : -8}
              />

              {/* Subtle dust / tickle sparks before holding */}
              {holdPhase < 0.35 && (
                <g opacity={0.75 * (1 - holdPhase)}>
                  <circle cx="195" cy="112" r="4" fill="#FDE047" />
                  <circle cx="212" cy="126" r="3" fill="#FDE047" />
                </g>
              )}
            </g>
          </svg>
        </div>

        <SceneAtmosphere
          glowColor={holdPhase > 0.3 ? 'rgba(248, 113, 113, 0.24)' : 'rgba(253, 224, 71, 0.2)'}
          beamColor="rgba(254, 240, 138, 0.24)"
          particleColor={holdPhase > 0.3 ? '#FCA5A5' : '#FEF3C7'}
          vignette={0.55}
        />

        <StatBadge
          text={holdPhase > 0.3 ? 'Presión atrapada dentro' : '¡Viene un estornudo!'}
          tone={holdPhase > 0.3 ? 'red' : 'yellow'}
          top={1522}
          delay={-4}
          fontSize={46}
        />
      </div>
    </MateoScope>
  );
};
