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

const SCENE_DURATION = SCENE_DURATIONS.pressure;

export const Scene2Pressure: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `ae2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // Beats synced to narration (local 0..613):
  // 0-219: "Un estornudo sale a más de ciento cincuenta kilómetros por hora." -> Outdoor park: Mateo sneezes freely launching rapid wind arcs!
  // 219-613: "Al tapar nariz y boca, esa presión se multiplica por cinco y golpea directo tus vías internas." -> Head/airway cutaway: nose/mouth plugged, 5x shockwaves bounce backward inside!
  const step = frame >= 219 ? 1 : 0;
  const gust = (frame * 14) % 480;
  const shockBeat = clamp01((frame - 240) / 36);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.38);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <MateoScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0B1626'}}>
        {/* BEAT 0 (0..219): Outdoor park walkway showing natural 150 km/h sneeze velocity */}
        {step === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <MateoDefs />
                <linearGradient id={`${gid}-sky`} x1="0" y1="0" x2="0.2" y2="1">
                  <stop offset="0%" stopColor="#0369A1" />
                  <stop offset="68%" stopColor="#7DD3FC" />
                  <stop offset="100%" stopColor="#E0F2FE" />
                </linearGradient>
                <linearGradient id={`${gid}-grass`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16A34A" />
                  <stop offset="100%" stopColor="#14532D" />
                </linearGradient>
                <linearGradient id={`${gid}-walk`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#1E293B" />
                </linearGradient>
                <linearGradient id={`${gid}-trunk`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#78350F" />
                  <stop offset="100%" stopColor="#451A03" />
                </linearGradient>
                <radialGradient id={`${gid}-canopy`} cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#4ADE80" />
                  <stop offset="55%" stopColor="#15803D" />
                  <stop offset="100%" stopColor="#14532D" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1220" fill={`url(#${gid}-sky)`} />
              <rect x="0" y="1140" width="1080" height="180" fill={`url(#${gid}-grass)`} />
              <rect x="0" y="1310" width="1080" height="610" fill={`url(#${gid}-walk)`} />

              {/* Complete grounded park trees behind Mateo */}
              {[135, 865].map((tx, i) => (
                <g key={i} transform={`translate(${tx} 760)`}>
                  <rect x="-22" y="210" width="44" height="205" rx="8" fill={`url(#${gid}-trunk)`} />
                  <circle cx="0" cy="145" r="105" fill={`url(#${gid}-canopy)`} />
                  <circle cx="-55" cy="185" r="68" fill={`url(#${gid}-canopy)`} />
                  <circle cx="55" cy="185" r="68" fill={`url(#${gid}-canopy)`} />
                </g>
              ))}

              {/* High-speed airflow arcs escaping freely forward at 150+ km/h */}
              {[0, 1, 2, 3].map((row) => {
                const y = 745 + row * 38;
                const xStart = 395 + ((gust + row * 95) % 440);
                return (
                  <path
                    key={row}
                    d={`M ${xStart} ${y} Q ${xStart + 65} ${y - 12} ${xStart + 135} ${y + (row - 1.5) * 14}`}
                    fill="none"
                    stroke="#E0F2FE"
                    strokeWidth="7"
                    strokeLinecap="round"
                    opacity={Math.max(0.15, 1 - (xStart - 395) / 440)}
                  />
                );
              })}

              {/* Full-body Mateo standing on sidewalk */}
              <ellipse cx="290" cy="1424" rx="135" ry="22" fill="#090D16" opacity="0.52" />
              <g transform="translate(140 692)">
                <MateoLegs />
                <MateoTorso />
                <MateoArm d="M 58 242 Q 20 325 32 425" />
                <MateoArm d="M 242 242 Q 275 325 258 425" />
                <MateoHand cx={32} cy={430} />
                <MateoHand cx={258} cy={430} />
                <MateoHead mood="tickle" gazeX={4} headTilt={10} />
              </g>
            </svg>
          </div>
        )}

        {/* BEAT 1 (219..613): Volumetric anatomical head & airway cutaway showing trapped 5x recoil */}
        {step === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <linearGradient id={`${gid}-med-bg`} x1="0" y1="0" x2="0.2" y2="1">
                  <stop offset="0%" stopColor="#081020" />
                  <stop offset="60%" stopColor="#12213B" />
                  <stop offset="100%" stopColor="#070C17" />
                </linearGradient>
                <linearGradient id={`${gid}-head-glass`} x1="0.1" y1="0" x2="0.9" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
                  <stop offset="55%" stopColor="#1D4ED8" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#0F172A" stopOpacity="0.45" />
                </linearGradient>
                <radialGradient id={`${gid}-blast`} cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity="0.72" />
                  <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-med-bg)`} />

              {/* Clean volumetric side-profile head + internal airways cutaway */}
              <g transform="translate(170 490)">
                {/* Translucent volumetric skull/neck silhouette facing left */}
                <path
                  d="M 190 300 C 190 120 340 30 510 50 C 660 70 730 210 700 410 C 675 560 610 660 610 850 L 360 850 L 360 670 C 260 660 220 580 205 495 L 155 465 L 200 390 Z"
                  fill={`url(#${gid}-head-glass)`}
                  stroke="#60A5FA"
                  strokeOpacity="0.55"
                  strokeWidth="5"
                />

                {/* Nasal cavity -> pharynx -> throat + Eustachian branch to ear */}
                <path
                  d="M 205 405 C 290 385 385 395 455 455 C 485 485 490 615 480 845"
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="62"
                  strokeLinecap="round"
                />
                {/* Branch going backward-up toward the inner ear */}
                <path
                  d="M 430 435 L 575 365"
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="36"
                  strokeLinecap="round"
                />

                {/* Red barrier plugging the nostril/mouth exit on the left */}
                <rect x="148" y="365" width="38" height="140" rx="14" fill="#EF4444" stroke="#FCA5A5" strokeWidth="4" />

                {/* Trapped 5x pressurized orange/crimson shockwaves recoiling backward inside! */}
                <circle
                  cx={430 + pulse * 14}
                  cy="445"
                  r={100 + pulse * 65 * shockBeat}
                  fill={`url(#${gid}-blast)`}
                />
                {[0, 1, 2].map((ring) => {
                  const rScale = ((frame * 2.4 + ring * 45) % 140) / 140;
                  return (
                    <g key={ring} opacity={(1 - rScale) * 0.9}>
                      <circle
                        cx="435"
                        cy="445"
                        r={24 + rScale * 150}
                        fill="none"
                        stroke="#F87171"
                        strokeWidth="6"
                      />
                    </g>
                  );
                })}
                {/* Pressure arrows hammering backward into ear & down throat */}
                <path
                  d="M 260 405 H 415 L 555 372"
                  fill="none"
                  stroke="#FACC15"
                  strokeWidth="9"
                  strokeDasharray="16 12"
                  strokeDashoffset={-frame * 3.5}
                />
                <path
                  d="M 435 450 Q 485 520 480 795"
                  fill="none"
                  stroke="#F87171"
                  strokeWidth="9"
                  strokeDasharray="16 12"
                  strokeDashoffset={-frame * 3.5}
                />
              </g>
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={step === 1 ? 'rgba(239, 68, 68, 0.24)' : 'rgba(56, 189, 248, 0.2)'}
          beamColor={step === 1 ? 'rgba(248, 113, 113, 0.22)' : 'rgba(224, 242, 254, 0.24)'}
          particleColor={step === 1 ? '#FCA5A5' : '#E0F2FE'}
          vignette={step === 1 ? 0.6 : 0.44}
        />

        <StatBadge
          text={step === 1 ? 'Presión ×5 hacia adentro' : '+150 km/h de salida'}
          tone={step === 1 ? 'red' : 'yellow'}
          top={1522}
          delay={-4}
          fontSize={46}
        />
      </div>
    </MateoScope>
  );
};
