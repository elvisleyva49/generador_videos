import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {
  ComicArm,
  ComicHand,
  ComicHoward,
  ComicPeggyHead,
  ComicPeggyLegs,
  ComicPeggyTorso,
  ComicShield,
  EnergyCube,
  HeroDefs,
  HeroScope,
} from '../components/Heroes';
import {SceneAtmosphere} from '../components/SceneAtmosphere';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.debut;
const INK = '#090D16';

export const Scene4Debut: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `cc4-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // 4 fast dramatic transitions across local 0..1165:
  // Cut 0 (0..155): "Emergió con fuerza sobrehumana," -> Heroic low-angle emergence from steamy capsule
  // Cut 1 (155..490): "pero el mando militar le prohibió ir al combate y la relegó a una oficina." -> Heated briefing clash
  // Cut 2 (490..810): "Cuando interceptaron la ruta de un cubo de energía capaz de decidir la guerra," -> Desk dossier & glowing cube route
  // Cut 3 (810..1165): "Howard le entregó en secreto un traje táctico y un escudo circular de metal." -> Hangar secret handover
  const cut = frame >= 810 ? 3 : frame >= 490 ? 2 : frame >= 155 ? 1 : 0;
  const stepOut = clamp01(frame / 110);
  const fistSlam = clamp01((frame - 195) / 45);
  const peggyDefiance = clamp01((frame - 280) / 110);
  const leanIn = clamp01((frame - 490) / 145);
  const shieldLift = clamp01((frame - 860) / 125);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0D131F'}}>
        {/* CUT 0 (0..180): Steaming capsule reveal — transformed Peggy tall & commanding */}
        {cut === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <radialGradient id={`${gid}-steam`} cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#081221" />
              <rect x="0" y="1360" width="1080" height="560" fill="#1E293B" />
              <rect x="370" y="655" width="340" height="705" rx="90" fill="#0B223F" stroke="#64748B" strokeWidth="12" />
              <circle cx="540" cy="1120" r="270" fill={`url(#${gid}-steam)`} />

              <ellipse cx="540" cy="1448" rx="140" ry="20" fill="#020617" opacity="0.6" />
              <g transform={`translate(378 ${665 - stepOut * 20}) scale(${1.05 + stepOut * 0.05})`}>
                <ComicPeggyLegs heroSuit stride={(1 - stepOut) * 16} />
                <ComicPeggyTorso heroSuit />
                <ComicArm variant="navy" d="M 46 234 L 22 330 L 42 426" />
                <ComicArm variant="navy" d="M 254 234 L 278 330 L 258 426" />
                <ComicHand cx={42} cy={430} gloved />
                <ComicHand cx={258} cy={430} gloved />
                <ComicPeggyHead mood="fierce" />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 1 (180..455): War-room clash — Stern Commander blocking Peggy from combat */}
        {cut === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <linearGradient id={`${gid}-war`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1B1613" />
                  <stop offset="100%" stopColor="#2B221D" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-war)`} />
              {/* Military wall map */}
              <rect x="140" y="495" width="800" height="390" fill="#1E293B" stroke="#451A03" strokeWidth="10" />
              <path d="M 240 620 Q 420 560 610 670 T 860 600" fill="none" stroke="#EF4444" strokeWidth="5" strokeDasharray="12 10" />

              {/* Stern Commander on left shouting/slamming hand on foreground war table */}
              <g transform="translate(115 735)">
                <polygon points="45,215 245,215 235,510 55,510" fill="#4E5332" stroke={INK} strokeWidth="4.5" />
                <rect x="122" y="150" width="46" height="65" fill="#E6B28D" stroke={INK} strokeWidth="3.5" />
                <polygon points="94,76 196,76 196,132 164,164 126,164 94,132" fill="#E6B28D" stroke={INK} strokeWidth="4" />
                <polygon points="90,82 96,42 194,42 200,82" fill="#475569" stroke={INK} strokeWidth="3.5" />
                <path d="M 112 96 L 138 104 M 178 96 L 152 104" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
                <circle cx="122" cy="108" r="4" fill={INK} />
                <circle cx="166" cy="108" r="4" fill={INK} />
                <rect x="128" y="134" width="34" height="12" fill="#7F1D1D" stroke={INK} strokeWidth="2.5" />
                <ComicArm variant="ssr" d="M 55 240 L 28 360 L 45 480" />
                <ComicArm variant="ssr" d={`M 235 240 L 295 315 L 275 ${395 + fistSlam * 60}`} />
                <ComicHand cx={275} cy={395 + fistSlam * 60} />
              </g>

              {/* Peggy on right reacting & clenching fists behind table */}
              <g transform={`translate(${615 - peggyDefiance * 12} 720)`}>
                <ComicPeggyTorso />
                <ComicArm variant="ssr" d={`M 56 238 L 28 345 L ${42 - peggyDefiance * 10} ${495 - peggyDefiance * 45}`} />
                <ComicArm variant="ssr" d="M 244 238 L 270 345 L 258 495" />
                <ComicPeggyHead mood="fierce" rimColor="#F59E0B" gazeX={-4} headTilt={-peggyDefiance * 4} />
              </g>

              {/* Solid foreground oak briefing table occluding both at waist cleanly */}
              <rect x="0" y="1175" width="1080" height="745" fill="#1A120D" />
              <rect x="40" y="1150" width="1000" height="46" fill="#78350F" stroke={INK} strokeWidth="5" />
            </svg>
          </div>
        )}

        {/* CUT 2 (455..760): Office desk with green lamp — discovering intercepted Energy Cube route! */}
        {cut === 2 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <radialGradient id={`${gid}-lamp`} cx="50%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#121821" />
              {/* Green banker's lamp casting pool of light */}
              <g transform="translate(765 785)">
                <ellipse cx="45" cy="180" rx="280" ry="260" fill={`url(#${gid}-lamp)`} />
                <polygon points="0,70 90,70 110,10 -20,10" fill="#15803D" stroke={INK} strokeWidth="4" />
                <rect x="38" y="70" width="14" height="320" fill="#D97706" stroke={INK} strokeWidth="3.5" />
              </g>

              {/* Peggy leaning intently over secret route dossier */}
              <g transform={`translate(385 ${700 - leanIn * 14}) scale(${1.04 + leanIn * 0.04})`}>
                <ComicPeggyTorso />
                <ComicArm variant="ssr" d={`M 56 238 L 30 355 L ${75 + leanIn * 15} ${445 + leanIn * 12}`} />
                <ComicArm variant="ssr" d={`M 244 238 L 270 355 L ${225 - leanIn * 12} ${445 + leanIn * 12}`} />
                <ComicPeggyHead mood="focused" rimColor="#38BDF8" headTilt={3 + leanIn * 5} />
              </g>

              {/* Foreground office desk occluding waist + Glowing Energy Cube intel dossier on top */}
              <rect x="0" y="1185" width="1080" height="735" fill="#1B130E" />
              <rect x="40" y="1165" width="1000" height="40" fill="#78350F" stroke={INK} strokeWidth="4" />
              <g transform="translate(275 1215)">
                <rect width="530" height="235" rx="8" fill="#FEF3C7" stroke={INK} strokeWidth="4.5" />
                <path d="M 55 155 Q 190 65 320 140 T 475 95" fill="none" stroke="#EF4444" strokeWidth="6" strokeDasharray="12 10" />
                <EnergyCube x={365} y={62} size={82} />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 3 (760..1085): Shadowy hangar — Howard handing Peggy the tactical suit & clean circular shield */}
        {cut === 3 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <linearGradient id={`${gid}-cone`} x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill="#0B111C" />
              <polygon points="390,340 690,340 940,1450 140,1450" fill={`url(#${gid}-cone)`} />
              <rect x="0" y="1380" width="1080" height="540" fill="#1E293B" />

              {/* Howard Stark standing full-body on right beside open steel crate */}
              <ellipse cx="770" cy="1430" rx="115" ry="18" fill="#020617" opacity="0.6" />
              <g transform="translate(650 755)">
                <ComicHoward variant="trench" leftArmD="M 54 236 L -12 280 L -45 280" />
              </g>

              {/* Peggy geared up in tactical navy/red suit raising clean emblem-free shield! */}
              <ellipse cx="375" cy="1458" rx="135" ry="20" fill="#020617" opacity="0.62" />
              <g transform="translate(215 668) scale(1.08)">
                <ComicPeggyLegs heroSuit />
                <ComicPeggyTorso heroSuit rimColor="#FDE047" />
                <ComicArm variant="navy" d="M 46 234 L 22 330 L 42 426" />
                <ComicHand cx={42} cy={430} gloved />
                <ComicArm variant="navy" d={`M 254 234 L 308 ${315 - shieldLift * 55} L 286 ${345 - shieldLift * 85}`} />
                <ComicShield cx={288} cy={345 - shieldLift * 85} r={98} />
                <ComicPeggyHead mood="fierce" rimColor="#FDE047" gazeX={4} />
              </g>
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={cut === 2 ? 'rgba(56, 189, 248, 0.25)' : 'rgba(253, 224, 71, 0.18)'}
          beamColor="rgba(254, 240, 138, 0.22)"
          particleColor="#FEF3C7"
          vignette={0.56}
        />
      </div>
    </HeroScope>
  );
};
