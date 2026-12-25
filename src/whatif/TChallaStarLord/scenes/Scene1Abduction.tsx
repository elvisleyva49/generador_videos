import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {SceneAtmosphere} from '../../shared/SceneAtmosphere';
import {
  ComicTChalla,
  ComicYoungTChalla,
  HeroScope,
  StarHeroDefs,
} from '../components/StarHeroes';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.hook;
const INK = '#070A12';

export const Scene1Abduction: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `sl1-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const cut = frame >= 928 ? 3 : frame >= 705 ? 2 : frame >= 325 ? 1 : 0;

  const armAim = clamp01(frame / 135);
  const helmetSnap = frame >= 155;
  const shipFly = interpolate(clamp01((frame - 325) / 360), [0, 1], [-220, 440]);
  const radarLock = clamp01((frame - 705) / 180);
  const abductLift = clamp01((frame - 928) / 215) * 205;
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.16);

  const zoom = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#050814'}}>
        {/* CUT 0 (0..325): Frame 0 cosmic hero reveal on detailed starship catwalk */}
        {cut === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <radialGradient id={`${gid}-neb`} cx="55%" cy="44%" r="60%">
                  <stop offset="0%" stopColor="#7E22CE" stopOpacity="0.68" />
                  <stop offset="48%" stopColor="#1D4ED8" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#050814" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`${gid}-deck`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E293B" />
                  <stop offset="100%" stopColor="#090D18" />
                </linearGradient>
              </defs>

              {/* Plane 1: Far cosmic vista + ringed gas giant + dust lanes */}
              <rect width="1080" height="1920" fill="#040712" />
              <circle cx="540" cy="860" r={450 + pulse * 30} fill={`url(#${gid}-neb)`} />
              {[
                [125, 490],
                [270, 390],
                [830, 460],
                [920, 660],
                [195, 760],
                [770, 845],
                [420, 455],
              ].map(([sx, sy], i) => (
                <circle key={i} cx={sx} cy={sy} r={2.2 + (i % 2) * 2} fill="#FEF9C3" opacity={0.6 + pulse * 0.35} />
              ))}
              <circle cx="815" cy="635" r="108" fill="#1E1B4B" stroke="#8B5CF6" strokeWidth="4" />
              <path d="M 730 570 Q 825 605 895 575" fill="none" stroke="#6D28D9" strokeWidth="14" opacity="0.45" />
              <ellipse cx="815" cy="635" rx="195" ry="36" fill="none" stroke="#FACC15" strokeWidth="5" opacity="0.6" transform="rotate(-18 815 635)" />

              {/* Plane 2: Distant hangar ribs + ship gantry */}
              <polygon points="85,1395 140,780 185,780 165,1395" fill="#0F172A" stroke={INK} strokeWidth="4" opacity="0.7" />
              <polygon points="995,1395 940,780 895,780 915,1395" fill="#0F172A" stroke={INK} strokeWidth="4" opacity="0.7" />

              {/* Plane 3: Textured metallic catwalk floor + recessed grating + contact shadow */}
              <rect x="0" y="1395" width="1080" height="525" fill={`url(#${gid}-deck)`} stroke="#475569" strokeWidth="5" />
              <line x1="0" y1="1450" x2="1080" y2="1450" stroke="#334155" strokeWidth="3" />
              <line x1="160" y1="1395" x2="80" y2="1920" stroke="#334155" strokeWidth="3" />
              <line x1="920" y1="1395" x2="1000" y2="1920" stroke="#334155" strokeWidth="3" />
              <ellipse cx="540" cy="1442" rx="165" ry="22" fill="#020617" opacity="0.78" />

              <g transform={`translate(362 ${636 - armAim * 10}) scale(${1.08 + armAim * 0.04})`}>
                <ComicTChalla
                  mood="fierce"
                  masked={helmetSnap}
                  rimColor="#38BDF8"
                  gazeX={4}
                  stride={14}
                  jetBoots
                  leftArmPose={[32, 325, 44, 412]}
                  rightArmPose={[290, 285 - armAim * 46, 344, 252 - armAim * 64]}
                  rightFront
                  blasterRight
                />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 1 (325..705): 1988 Ravager warship swooping over detailed cloud-swirled Earth */}
        {cut === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <radialGradient id={`${gid}-earth`} cx="42%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#93C5FD" />
                  <stop offset="44%" stopColor="#1D4ED8" />
                  <stop offset="85%" stopColor="#0B1B42" />
                  <stop offset="100%" stopColor="#040814" />
                </radialGradient>
                <linearGradient id={`${gid}-beam1`} x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="#FDE047" stopOpacity="0.68" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill="#030610" />
              {/* Distant atmospheric glow & stars */}
              {[
                [130, 380],
                [460, 290],
                [890, 440],
                [950, 760],
                [110, 820],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="3" fill="#FEF9C3" opacity="0.7" />
              ))}
              <circle cx="540" cy="1440" r="578" fill="#38BDF8" opacity="0.16" />
              <circle cx="540" cy="1440" r="560" fill={`url(#${gid}-earth)`} stroke="#60A5FA" strokeWidth="5" />
              {/* Continent & sweeping atmospheric cloud bands */}
              <path d="M 380 1085 Q 555 1045 675 1150 L 635 1375 L 515 1445 L 430 1285 Z" fill="#15803D" stroke={INK} strokeWidth="4" />
              <path d="M 240 1160 Q 480 1120 790 1215" fill="none" stroke="#F8FAFC" strokeWidth="18" strokeLinecap="round" opacity="0.32" />
              <path d="M 310 1310 Q 590 1265 825 1335" fill="none" stroke="#F8FAFC" strokeWidth="14" strokeLinecap="round" opacity="0.26" />

              {/* Paneled armored Ravager Cruiser */}
              <g transform={`translate(${shipFly} 605)`}>
                <polygon points="185,155 60,585 405,585" fill={`url(#${gid}-beam1)`} />
                <polygon points="20,128 190,48 365,106 300,175 62,175" fill="#7F1D1D" stroke={INK} strokeWidth="5" />
                <polygon points="145,58 295,95 265,148 90,148" fill="#991B1B" stroke={INK} strokeWidth="3.2" />
                <polygon points="135,76 255,82 220,128 115,122" fill="#38BDF8" stroke={INK} strokeWidth="4" />
                <line x1="150" y1="88" x2="215" y2="92" stroke="#E0F2FE" strokeWidth="3" />
                <rect x="8" y="106" width="54" height="36" rx="8" fill="#F59E0B" stroke={INK} strokeWidth="3.5" />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 2 (705..928): Tactical radar confusing Missouri with Wakanda Vibranium dome */}
        {cut === 2 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <radialGradient id={`${gid}-dome`} cx="50%" cy="65%" r="55%">
                  <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.92" />
                  <stop offset="50%" stopColor="#9333EA" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#4C1D95" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#070512" />
              {/* Cockpit console metal bezel & HUD grid */}
              <rect x="95" y="485" width="890" height="845" rx="32" fill="#090E22" stroke="#475569" strokeWidth="12" />
              <rect x="115" y="505" width="850" height="805" rx="22" fill="none" stroke="#334155" strokeWidth="3" />
              <circle cx="540" cy="910" r="325" fill="none" stroke="#9333EA" strokeWidth="4" strokeDasharray="16 14" opacity="0.6" />
              <circle cx="540" cy="910" r="205" fill="none" stroke="#38BDF8" strokeWidth="3.5" opacity="0.55" />

              {/* Multi-spired golden Wakandan citadel */}
              <g transform="translate(260 660)">
                <ellipse cx="280" cy="360" rx="260" ry="30" fill="#1E1B4B" stroke="#4C1D95" strokeWidth="4" />
                <polygon points="140,350 185,175 230,350" fill="#B45309" stroke={INK} strokeWidth="4" />
                <polygon points="235,350 280,98 325,350" fill="#FACC15" stroke={INK} strokeWidth="4.5" />
                <polygon points="280,98 325,350 280,350" fill="#A16207" opacity="0.5" />
                <polygon points="335,350 380,190 425,350" fill="#B45309" stroke={INK} strokeWidth="4" />
                <circle cx="280" cy="280" r={168 + pulse * 24} fill={`url(#${gid}-dome)`} />
              </g>

              {/* Precision locking targeting reticle */}
              <g transform={`scale(${1.35 - radarLock * 0.35})`} style={{transformOrigin: '540px 910px'}}>
                <rect x="440" y="810" width="200" height="200" fill="none" stroke="#EF4444" strokeWidth="7" strokeDasharray="34 26" />
                <line x1="540" y1="775" x2="540" y2="835" stroke="#EF4444" strokeWidth="6" />
                <line x1="540" y1="985" x2="540" y2="1045" stroke="#EF4444" strokeWidth="6" />
                <line x1="405" y1="910" x2="465" y2="910" stroke="#EF4444" strokeWidth="6" />
                <line x1="615" y1="910" x2="675" y2="910" stroke="#EF4444" strokeWidth="6" />
              </g>

              <rect x="0" y="1380" width="1080" height="540" fill="#060811" />
            </svg>
          </div>
        )}

        {/* CUT 3 (928..1163): 3-plane Wakanda savanna night — Young T'Challa abducted */}
        {cut === 3 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <linearGradient id={`${gid}-sky3`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#040714" />
                  <stop offset="65%" stopColor="#2E1065" />
                  <stop offset="100%" stopColor="#4C1D95" />
                </linearGradient>
                <linearGradient id={`${gid}-tractor`} x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.16" />
                </linearGradient>
              </defs>

              {/* Plane 1: Night sky & distant jagged Wakandan mountain ridge */}
              <rect width="1080" height="1365" fill={`url(#${gid}-sky3)`} />
              <polygon points="0,1365 180,1080 390,1260 660,1020 920,1240 1080,1110 1080,1365" fill="#1E1B4B" opacity="0.72" />
              <rect x="0" y="1350" width="1080" height="570" fill="#142318" stroke={INK} strokeWidth="5" />

              {/* Plane 2: Natural multi-branch acacias with tapered bark trunks & layered canopies */}
              {[145, 925].map((tx, idx) => (
                <g key={idx} transform={`translate(${tx} 975)`}>
                  <path d="M -22 390 L -14 145 L -58 95 L -44 85 L -4 125 L 12 125 L 48 85 L 62 95 L 14 145 L 24 390 Z" fill="#451A03" stroke={INK} strokeWidth="4" />
                  <ellipse cx="-24" cy="86" rx="88" ry="30" fill="#064E3B" stroke={INK} strokeWidth="3.8" />
                  <ellipse cx="24" cy="82" rx="92" ry="32" fill="#047857" stroke={INK} strokeWidth="3.8" />
                  <ellipse cx="0" cy="64" rx="74" ry="26" fill="#059669" stroke={INK} strokeWidth="3.4" />
                </g>
              ))}

              {/* Ravager hull & bright tractor beam */}
              <polygon points="325,485 755,485 665,575 415,575" fill="#7F1D1D" stroke={INK} strokeWidth="5" />
              <polygon points="415,575 665,575 765,1370 315,1370" fill={`url(#${gid}-tractor)`} />

              <ellipse cx="540" cy="1405" rx={115 - abductLift * 0.25} ry="16" fill="#020617" opacity="0.65" />
              <g transform={`translate(390 835) rotate(${-4 + pulse * 5} 150 280)`}>
                <ComicYoungTChalla lift={abductLift} />
              </g>
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={cut >= 2 ? 'rgba(168, 85, 247, 0.28)' : 'rgba(56, 189, 248, 0.24)'}
          beamColor="rgba(186, 230, 253, 0.2)"
          particleColor="#FDE047"
          vignette={0.54}
        />
      </div>
    </HeroScope>
  );
};
