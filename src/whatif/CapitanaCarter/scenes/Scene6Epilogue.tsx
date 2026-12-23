import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {
  ComicArm,
  ComicHand,
  ComicHoward,
  ComicIronArmor,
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

const SCENE_DURATION = SCENE_DURATIONS.epilogue;
const INK = '#090D16';

export const Scene6Epilogue: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `cc6-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // 3 epic final cuts synced cleanly to narration (local 0..1273):
  // Cut 0 (0..480): "Con ese cubo en manos aliadas, Howard construyó una enorme armadura de hierro para que Steve volviera a luchar a su lado."
  //   -> Hangar forge: Howard slots glowing cube into chest core of Iron Armor -> arc core blazes cyan!
  // Cut 1 (480..770): "Así, un solo paso convirtió a Peggy en leyenda,"
  //   -> Golden dawn horizon: full-body Captain Peggy raising shield proudly beside landed Iron Armor!
  // Cut 2 (770..1273): "porque en este vasto multiverso, basta una pequeña decisión para reescribir el destino de todo un mundo."
  //   -> Cosmic Observer finale: pulls up into deep starry multiverse cosmos where a translucent celestial Observer watches branching golden timeline arcs!
  const cut = frame >= 770 ? 2 : frame >= 480 ? 1 : 0;

  const cubeInsert = clamp01((frame - 80) / 140);
  const coreSurge = clamp01((frame - 225) / 120);
  const raiseShield = clamp01((frame - 500) / 110);
  const cosmicReveal = clamp01((frame - 785) / 110);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.2);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.055], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const stars = Array.from({length: 28}, (_, i) => ({
    x: ((i * 173 + 91) % 1000) + 40,
    y: ((i * 239 + 140) % 1480) + 220,
    r: 1.8 + (i % 4) * 1.1,
  }));

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0A101D'}}>
        {/* CUT 0 (0..480): Secret hangar forge — Howard installing cube into Iron Armor */}
        {cut === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <radialGradient id={`${gid}-core`} cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#0C1320" />
              <rect x="0" y="1390" width="1080" height="530" fill="#1E293B" />

              <ellipse cx="695" cy="1440" rx="165" ry="24" fill="#020617" opacity="0.62" />
              <g transform="translate(530 704)">
                <ComicIronArmor />
              </g>
              {coreSurge > 0.05 && (
                <circle cx="695" cy="1006" r={115 + coreSurge * 145 + pulse * 24} fill={`url(#${gid}-core)`} />
              )}

              <ellipse cx="305" cy="1430" rx="115" ry="18" fill="#020617" opacity="0.58" />
              <g transform="translate(185 755)">
                <ComicHoward
                  variant="lab"
                  rightArmD={`M 186 240 L 265 255 L ${295 + cubeInsert * 165} ${260 - cubeInsert * 30}`}
                />
                {cubeInsert < 0.92 && (
                  <EnergyCube x={295 + cubeInsert * 165} y={232 - cubeInsert * 30} size={46} />
                )}
              </g>
            </svg>
          </div>
        )}

        {/* CUT 1 (480..770): Golden dawn battlefield — Peggy raising shield beside landed Iron Armor */}
        {cut === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <linearGradient id={`${gid}-dawn`} x1="0" y1="0" x2="0.15" y2="1">
                  <stop offset="0%" stopColor="#091529" />
                  <stop offset="48%" stopColor="#1D3F68" />
                  <stop offset="82%" stopColor="#EA580C" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#FEF08A" stopOpacity="0.78" />
                </linearGradient>
                <radialGradient id={`${gid}-sun`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.92" />
                  <stop offset="45%" stopColor="#FDE047" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1310" fill={`url(#${gid}-dawn)`} />
              <circle cx="540" cy="960" r="280" fill={`url(#${gid}-sun)`} />
              <circle cx="540" cy="960" r="66" fill="#FEF08A" />

              <rect x="0" y="1285" width="1080" height="45" fill="#14532D" />
              {[110, 965].map((tx, i) => (
                <g key={i} transform={`translate(${tx} 855)`}>
                  <rect x="-18" y="210" width="36" height="235" fill="#451A03" stroke={INK} strokeWidth="3.5" />
                  <polygon points="0,35 -95,215 95,215" fill="#15803D" stroke={INK} strokeWidth="4" />
                  <polygon points="0,95 -110,255 110,255" fill="#16A34A" stroke={INK} strokeWidth="4" />
                </g>
              ))}

              <rect x="0" y="1318" width="1080" height="602" fill="#1E293B" />

              <ellipse cx="368" cy="1440" rx="135" ry="22" fill="#020617" opacity="0.6" />
              <g transform="translate(208 666) scale(1.06)">
                <ComicPeggyLegs heroSuit />
                <ComicPeggyTorso heroSuit rimColor="#FEF08A" />
                <ComicArm variant="navy" d="M 46 234 L 18 330 L 42 426" />
                <ComicHand cx={42} cy={430} gloved />
                <ComicArm variant="navy" d={`M 254 234 L 295 ${325 - raiseShield * 80} L 285 ${355 - raiseShield * 120}`} />
                <ComicShield cx={286} cy={350 - raiseShield * 120} r={96} />
                <ComicPeggyHead mood="proud" rimColor="#FEF08A" />
              </g>

              <ellipse cx="725" cy="1440" rx="165" ry="24" fill="#020617" opacity="0.62" />
              <g transform="translate(560 704)">
                <ComicIronArmor />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 2 (770..1273): Cosmic Observer finale — ethereal Watcher silhouette among multiverse timeline arcs */}
        {cut === 2 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <linearGradient id={`${gid}-cosmos`} x1="0" y1="0" x2="0.2" y2="1">
                  <stop offset="0%" stopColor="#03050F" />
                  <stop offset="48%" stopColor="#12143B" />
                  <stop offset="85%" stopColor="#1E2B58" />
                  <stop offset="100%" stopColor="#070B19" />
                </linearGradient>
                <radialGradient id={`${gid}-planet`} cx="45%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="55%" stopColor="#1D4ED8" />
                  <stop offset="100%" stopColor="#090F24" />
                </radialGradient>
                <radialGradient id={`${gid}-cloak`} cx="50%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity="0.48" />
                  <stop offset="60%" stopColor="#1E1B4B" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#050714" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-cosmos)`} />

              {/* Starfield */}
              {stars.map((s, idx) => (
                <circle
                  key={idx}
                  cx={s.x}
                  cy={s.y}
                  r={s.r}
                  fill="#FFFFFF"
                  opacity={0.35 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.08 + idx))}
                />
              ))}

              {/* Towering Celestial Cosmic Observer silhouette watching from the cosmos */}
              <g opacity={0.3 + cosmicReveal * 0.7}>
                <path
                  d="M 140 1640 L 295 790 L 420 690 L 660 690 L 785 790 L 940 1640 Z"
                  fill={`url(#${gid}-cloak)`}
                  stroke="#818CF8"
                  strokeOpacity="0.32"
                  strokeWidth="4"
                />
                {/* Ethereal head & piercing white cosmic eyes */}
                <path
                  d="M 445 645 C 445 530 635 530 635 645 C 635 720 595 770 540 780 C 485 770 445 720 445 645 Z"
                  fill="rgba(49, 46, 129, 0.55)"
                  stroke="#A5B4FC"
                  strokeOpacity="0.48"
                  strokeWidth="3.5"
                />
                {/* Intense white cosmic eyes */}
                <polygon points="478,638 518,648 512,660 480,656" fill="#FFFFFF" opacity="0.95" />
                <polygon points="602,638 562,648 568,660 600,656" fill="#FFFFFF" opacity="0.95" />
              </g>

              {/* Glowing branching multiverse timeline threads arcing over alternate Earth */}
              <path
                d="M 90 1320 Q 540 1120 990 1280"
                fill="none"
                stroke="#FDE047"
                strokeWidth="5"
                strokeDasharray="16 10"
                strokeDashoffset={-frame * 2.2}
                opacity="0.88"
              />
              <path
                d="M 540 1220 Q 750 1060 990 1020"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="4.5"
                strokeDasharray="12 10"
                strokeDashoffset={-frame * 2.6}
                opacity="0.85"
              />
              <path
                d="M 90 1140 Q 320 1080 540 1220"
                fill="none"
                stroke="#A78BFA"
                strokeWidth="4"
                strokeDasharray="10 10"
                strokeDashoffset={frame * 2.0}
                opacity="0.72"
              />

              {/* Luminous Earth globe framed cleanly at bottom center */}
              <circle cx="540" cy="1445" r="185" fill={`url(#${gid}-planet)`} stroke="#7DD3FC" strokeOpacity="0.5" strokeWidth="4" />
              <path d="M 435 1390 Q 495 1345 555 1395 Q 525 1455 460 1445 Z" fill="#22C55E" opacity="0.55" />
              <path d="M 575 1445 Q 635 1425 665 1485 Q 605 1530 565 1495 Z" fill="#16A34A" opacity="0.55" />
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={
            cut === 2
              ? 'rgba(129, 140, 248, 0.25)'
              : cut === 0
                ? 'rgba(56, 189, 248, 0.28)'
                : 'rgba(253, 224, 71, 0.24)'
          }
          beamColor={cut === 2 ? 'rgba(165, 180, 252, 0.18)' : 'rgba(254, 240, 138, 0.26)'}
          particleColor={cut === 2 ? '#E0E7FF' : '#FEF3C7'}
          vignette={0.5}
        />
      </div>
    </HeroScope>
  );
};
