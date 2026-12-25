import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {SceneAtmosphere} from '../../shared/SceneAtmosphere';
import {
  ComicCollector,
  ComicTChalla,
  ComicYondu,
  EmbersOfGenesis,
  HeroScope,
  StarHeroDefs,
} from '../components/StarHeroes';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.betrayal;
const INK = '#070A12';

export const Scene4Betrayal: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `sl4-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const cut =
    frame >= 975 ? 4 : frame >= 735 ? 3 : frame >= 440 ? 2 : frame >= 240 ? 1 : 0;

  const haltX = interpolate(clamp01(frame / 170), [0, 1], [-120, 40]);
  const beaconPulse = 0.5 + 0.5 * Math.sin(frame * 0.2);
  const hideArm = clamp01((frame - 455) / 150);
  const dodgeLeap = clamp01((frame - 745) / 165);
  const blastSweep = clamp01((frame - 740) / 140);
  const jetClimb = clamp01((frame - 985) / 195);

  const zoom = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#10081B'}}>
        {/* CUT 0 (0..240): Discovering sleek paneled Wakandan Royal Talon Fighter inside vault bay */}
        {cut === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <linearGradient id={`${gid}-vault`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0E091E" />
                  <stop offset="100%" stopColor="#261347" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1355" fill={`url(#${gid}-vault)`} />
              <rect x="0" y="1355" width="1080" height="565" fill="#1E1B4B" stroke={INK} strokeWidth="5" />
              <line x1="120" y1="1355" x2="50" y2="1920" stroke="#312E81" strokeWidth="3" />
              <line x1="960" y1="1355" x2="1030" y2="1920" stroke="#312E81" strokeWidth="3" />

              {/* Detailed Wakandan Royal Talon Fighter on heavy floor display cradle */}
              <g transform="translate(465 765)">
                <ellipse cx="220" cy="605" rx="220" ry="20" fill="#020617" opacity="0.7" />
                <rect x="115" y="455" width="210" height="135" fill="#334155" stroke={INK} strokeWidth="5" />
                <polygon points="35,380 220,170 445,320 350,455 110,455" fill="#4C1D95" stroke={INK} strokeWidth="5.5" />
                <polygon points="150,215 288,242 248,320 136,304" fill="#38BDF8" stroke={INK} strokeWidth="4" />
                <line x1="168" y1="234" x2="225" y2="245" stroke="#E0F2FE" strokeWidth="3" />
                <polygon points="14,348 112,328 96,435 8,425" fill="#EAB308" stroke={INK} strokeWidth="4" />
                <polygon points="466,348 368,328 384,435 472,425" fill="#EAB308" stroke={INK} strokeWidth="4" />
              </g>

              <ellipse cx={275 + haltX} cy="1430" rx="125" ry="18" fill="#020617" opacity="0.68" />
              <g transform={`translate(${125 + haltX} 695)`}>
                <ComicTChalla
                  mood="shocked"
                  rimColor="#C084FC"
                  gazeX={4}
                  stride={14}
                  leftArmPose={[32, 325, 44, 412]}
                  rightArmPose={[278, 295, 325, 270]}
                  rightFront
                />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 1 (240..440): Close-up unmasked T'Challa activating holographic distress beacon above metal console */}
        {cut === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <radialGradient id={`${gid}-holo`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.92" />
                  <stop offset="55%" stopColor="#9333EA" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#0B0718" />
              <circle cx="695" cy="940" r={220 + beaconPulse * 35} fill={`url(#${gid}-holo)`} />
              <circle cx="695" cy="940" r={112 + beaconPulse * 28} fill="none" stroke="#C084FC" strokeWidth="6" strokeDasharray="16 12" />
              <circle cx="695" cy="940" r="56" fill="#A855F7" stroke="#FEF9C3" strokeWidth="4" />

              <g transform="translate(155 660) scale(1.22)">
                <ComicTChalla
                  mood="shocked"
                  rimColor="#C084FC"
                  gazeX={4}
                  headTilt={4}
                  showLegs={false}
                  leftArmPose={[34, 335, 48, 422]}
                  rightArmPose={[295, 245, 352, 232]}
                  rightFront
                />
              </g>

              {/* Foreground metal cockpit rail flush at waist */}
              <rect x="0" y="1195" width="1080" height="725" fill="#070A14" />
              <rect x="0" y="1175" width="1080" height="32" fill="#312E81" stroke={INK} strokeWidth="5" />
            </svg>
          </div>
        )}

        {/* CUT 2 (440..735): Crimson flashback — Yondu turning away hiding purple beacon behind coat */}
        {cut === 2 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <linearGradient id={`${gid}-flash`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1E070D" />
                  <stop offset="100%" stopColor="#3B0A18" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1355" fill={`url(#${gid}-flash)`} />
              <rect x="0" y="1355" width="1080" height="565" fill="#18181B" stroke={INK} strokeWidth="5" />

              <circle
                cx={685 - hideArm * 42}
                cy={955 + hideArm * 65}
                r={24 * (1 - hideArm * 0.6)}
                fill="#C084FC"
                stroke="#FDE047"
                strokeWidth="3.5"
              />

              <ellipse cx="540" cy="1425" rx="135" ry="18" fill="#020617" opacity="0.68" />
              <g transform={`translate(${385 + hideArm * 15} 695) scale(1.06)`}>
                <ComicYondu
                  mood="stern"
                  rightFront
                  rightArmPose={[285 - hideArm * 32, 265 + hideArm * 55, 295 - hideArm * 65, 245 + hideArm * 95]}
                />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 3 (735..975): High-speed vault battle — Star-Lord jet-leaping cleanly above Collector blast */}
        {cut === 3 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
              </defs>

              <rect width="1080" height="1355" fill="#140A24" />
              <rect x="0" y="1355" width="1080" height="565" fill="#1E1B4B" stroke={INK} strokeWidth="5" />

              <ellipse cx="775" cy="1415" rx="125" ry="18" fill="#020617" opacity="0.68" />
              <g transform="translate(645 695)">
                <ComicCollector blastOut={1} />
              </g>

              {/* Golden laser blast slicing cleanly underneath leaping hero */}
              <line
                x1="735"
                y1="1005"
                x2={735 - blastSweep * 690}
                y2={1005 + blastSweep * 295}
                stroke="#FACC15"
                strokeWidth="18"
                strokeLinecap="round"
              />

              {/* Hero leaping high with strict front-rendered arm clutching Embers */}
              <g transform={`translate(${120 + dodgeLeap * 140} ${635 - dodgeLeap * 40}) rotate(${-18 + dodgeLeap * 10} 150 320)`}>
                <ComicTChalla
                  masked
                  rimColor="#FACC15"
                  stride={24}
                  jetBoots
                  leftArmPose={[22, 180, 6, 142]}
                  leftFront
                  rightArmPose={[285, 275, 315, 245]}
                  rightFront
                />
                <EmbersOfGenesis x={285} y={185} size={84} />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 4 (975..1217): Jet boots roaring blue plasma up into waiting Ravager boarding bay */}
        {cut === 4 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
              </defs>

              <rect width="1080" height="1920" fill="#060A18" />
              <polygon points="220,460 860,460 760,645 320,645" fill="#7F1D1D" stroke={INK} strokeWidth="6" />
              <polygon points="355,645 725,645 645,745 435,745" fill="#38BDF8" opacity="0.48" />

              <g transform={`translate(390 ${955 - jetClimb * 230}) scale(${1.05 - jetClimb * 0.14})`}>
                <ComicTChalla
                  masked
                  rimColor="#38BDF8"
                  stride={10}
                  jetBoots
                  leftArmPose={[30, 305, 86, 282]}
                  leftFront
                  rightArmPose={[270, 305, 214, 282]}
                  rightFront
                />
                <EmbersOfGenesis x={102} y={222} size={96} />
              </g>

              <rect x="0" y="1480" width="1080" height="440" fill="#0F172A" stroke="#334155" strokeWidth="5" />
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={cut === 3 ? 'rgba(250, 204, 21, 0.28)' : 'rgba(168, 85, 247, 0.26)'}
          beamColor="rgba(233, 213, 255, 0.2)"
          particleColor="#FDE047"
          vignette={0.56}
        />
      </div>
    </HeroScope>
  );
};
