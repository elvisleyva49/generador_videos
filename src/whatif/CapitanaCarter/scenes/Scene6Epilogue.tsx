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

  // 2 epic final cuts synced cleanly to narration (local 0..953):
  // Cut 0 (0..495): "Con ese cubo en manos aliadas, Howard construyó una enorme armadura de hierro para que Steve volviera a luchar a su lado."
  //   -> Hangar workshop: Howard slots glowing cyan Energy Cube into Iron Armor chest core, sparks & power flaring!
  // Cut 1 (495..953): "Así, un solo paso distinto convirtió a Peggy en la primera heroína de un universo nuevo."
  //   -> Golden dawn horizon: full-body Peggy with emblem-free shield standing proudly beside the landed Iron Armor!
  const cut = frame >= 495 ? 1 : 0;
  const cubeInsert = clamp01((frame - 90) / 145);
  const coreSurge = clamp01((frame - 245) / 120);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.2);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.055], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0E1726'}}>
        {/* CUT 0 (0..495): Secret hangar forge — Howard installing glowing Energy Cube into towering Iron Armor */}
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

              {/* Iron Armor anchored on workshop steel pad */}
              <ellipse cx="695" cy="1440" rx="165" ry="24" fill="#020617" opacity="0.62" />
              <g transform="translate(530 704)">
                <ComicIronArmor />
              </g>
              {coreSurge > 0.05 && (
                <circle cx="695" cy="1006" r={115 + coreSurge * 145 + pulse * 24} fill={`url(#${gid}-core)`} />
              )}

              {/* Howard Stark installing cube cleanly into armor chest */}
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

        {/* CUT 1 (495..953): Golden comic dawn vista — both heroes grounded side by side */}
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

              {/* Horizon treeline & soil strip — complete angular comic trees with bark trunks */}
              <rect x="0" y="1285" width="1080" height="45" fill="#14532D" />
              {[110, 965].map((tx, i) => (
                <g key={i} transform={`translate(${tx} 855)`}>
                  <rect x="-18" y="210" width="36" height="235" fill="#451A03" stroke={INK} strokeWidth="3.5" />
                  <polygon points="0,35 -95,215 95,215" fill="#15803D" stroke={INK} strokeWidth="4" />
                  <polygon points="0,95 -110,255 110,255" fill="#16A34A" stroke={INK} strokeWidth="4" />
                </g>
              ))}

              <rect x="0" y="1318" width="1080" height="602" fill="#1E293B" />

              {/* Captain Peggy standing proudly full-body with emblem-free shield */}
              <ellipse cx="368" cy="1440" rx="135" ry="22" fill="#020617" opacity="0.6" />
              <g transform="translate(208 666) scale(1.06)">
                <ComicPeggyLegs heroSuit />
                <ComicPeggyTorso heroSuit rimColor="#FEF08A" />
                <ComicArm variant="navy" d="M 46 234 L 18 330 L 42 426" />
                <ComicHand cx={42} cy={430} gloved />
                <ComicArm variant="navy" d="M 254 234 L 284 325 L 278 355" />
                <ComicShield cx={280} cy={350} r={96} />
                <ComicPeggyHead mood="proud" rimColor="#FEF08A" />
              </g>

              {/* Massive Iron Armor standing cleanly grounded beside Peggy */}
              <ellipse cx="725" cy="1440" rx="165" ry="24" fill="#020617" opacity="0.62" />
              <g transform="translate(560 704)">
                <ComicIronArmor />
              </g>
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={cut === 0 ? 'rgba(56, 189, 248, 0.28)' : 'rgba(253, 224, 71, 0.24)'}
          beamColor={cut === 0 ? 'rgba(186, 230, 253, 0.24)' : 'rgba(254, 240, 138, 0.28)'}
          particleColor="#FEF3C7"
          vignette={0.48}
        />
      </div>
    </HeroScope>
  );
};
