import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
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

const SCENE_DURATION = SCENE_DURATIONS.close;

export const Scene6Close: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `ae6-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // "Así que ya sabes: aguantarte un estornudo protege tu imagen un segundo, pero pone en aprietos a todo tu cuerpo."
  const walkX = interpolate(frame, [0, SCENE_DURATION], [-40, 45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stride = Math.sin(frame * 0.16) * 26;
  const walkBob = Math.abs(Math.sin(frame * 0.16)) * 6;
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.055], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <MateoScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#132638'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <MateoDefs />
              <linearGradient id={`${gid}-sky`} x1="0" y1="0" x2="0.2" y2="1">
                <stop offset="0%" stopColor="#0C2442" />
                <stop offset="52%" stopColor="#1D4E89" />
                <stop offset="86%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#FEF08A" />
              </linearGradient>
              <radialGradient id={`${gid}-sun`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.88" />
                <stop offset="45%" stopColor="#FDE047" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${gid}-bldg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#09111E" />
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
              <linearGradient id={`${gid}-walk`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
            </defs>

            <rect width="1080" height="1310" fill={`url(#${gid}-sky)`} />
            <circle cx="540" cy="910" r="240" fill={`url(#${gid}-sun)`} />
            <circle cx="540" cy="910" r="58" fill="#FEF08A" />

            {/* Grounded city buildings */}
            {[
              {x: 45, w: 150, h: 460},
              {x: 215, w: 120, h: 360},
              {x: 745, w: 125, h: 410},
              {x: 890, w: 145, h: 490},
            ].map((b, i) => (
              <g key={i} transform={`translate(${b.x} ${1310 - b.h})`}>
                <rect width={b.w} height={b.h} rx="8" fill={`url(#${gid}-bldg)`} stroke="#93C5FD" strokeOpacity="0.16" strokeWidth="2" />
                {[0, 1, 2, 3].map((r) => (
                  <rect key={r} x="18" y={28 + r * 62} width={b.w - 36} height="16" rx="4" fill="#FDE68A" opacity="0.55" />
                ))}
              </g>
            ))}

            {/* Grass border strip & solid paved sidewalk */}
            <rect x="0" y="1290" width="1080" height="34" fill="#15803D" />
            <rect x="0" y="1314" width="1080" height="606" fill={`url(#${gid}-walk)`} />

            {/* Grounded complete street trees with shaded bark trunks anchored in soil */}
            {[150, 920].map((tx, i) => (
              <g key={i} transform={`translate(${tx} 855)`}>
                <rect x="-20" y="215" width="40" height="235" rx="8" fill={`url(#${gid}-trunk)`} />
                <circle cx="0" cy="145" r="98" fill={`url(#${gid}-canopy)`} />
                <circle cx="-48" cy="185" r="62" fill={`url(#${gid}-canopy)`} />
                <circle cx="48" cy="185" r="62" fill={`url(#${gid}-canopy)`} />
              </g>
            ))}

            {/* Grounded full-body Mateo strolling calmly home */}
            <ellipse cx={540 + walkX} cy="1424" rx="140" ry="22" fill="#020617" opacity="0.56" />
            <g transform={`translate(${390 + walkX} ${692 - walkBob})`}>
              <MateoLegs stride={stride} />
              <MateoTorso />
              <MateoArm d={`M 58 242 Q 35 340 ${55 - stride * 0.7} 430`} />
              <MateoArm d={`M 242 242 Q 265 340 ${245 + stride * 0.7} 430`} />
              <MateoHand cx={55 - stride * 0.7} cy={435} />
              <MateoHand cx={245 + stride * 0.7} cy={435} />
              <MateoHead mood="happy" gazeX={2} />
            </g>
          </svg>
        </div>

        <SceneAtmosphere
          glowColor="rgba(74, 222, 128, 0.2)"
          beamColor="rgba(254, 240, 138, 0.26)"
          particleColor="#FEF3C7"
          vignette={0.46}
        />

        <StatBadge
          text="Mejor déjalo salir"
          tone="green"
          top={1522}
          startAt={110}
          delay={0}
          fontSize={46}
        />
      </div>
    </MateoScope>
  );
};
