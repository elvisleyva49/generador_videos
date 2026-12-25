import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {SceneAtmosphere} from '../../shared/SceneAtmosphere';
import {
  ComicTChalla,
  ComicThanos,
  ComicYondu,
  HeroScope,
  StarHeroDefs,
} from '../components/StarHeroes';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.galaxy;
const INK = '#070A12';

export const Scene2Galaxy: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `sl2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const cut = frame >= 845 ? 3 : frame >= 605 ? 2 : frame >= 335 ? 1 : 0;

  const walkIn = clamp01(frame / 170);
  const walkStride = Math.sin(frame * 0.3) * 18 * (1 - clamp01((frame - 165) / 35));
  const dropCrate = clamp01((frame - 355) / 145);
  const talkPulse = Math.sin(frame * 0.22);
  const toastLift = clamp01((frame - 865) / 100);

  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#100A1B'}}>
        {/* CUT 0 (0..335): Ravager deck — T'Challa striding full-body & clasping Yondu's shoulder */}
        {cut === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <linearGradient id={`${gid}-deck`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#140C24" />
                  <stop offset="100%" stopColor="#3B1228" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-deck)`} />
              {/* Window to crimson nebula + bridge structural ribs */}
              <polygon points="85,505 995,505 1045,865 35,865" fill="#070B1A" stroke="#475569" strokeWidth="10" />
              <circle cx="765" cy="675" r="102" fill="#F59E0B" opacity="0.28" />
              <rect x="0" y="1365" width="1080" height="555" fill="#1E293B" stroke={INK} strokeWidth="5" />
              <line x1="120" y1="1365" x2="60" y2="1920" stroke="#334155" strokeWidth="3" />
              <line x1="960" y1="1365" x2="1020" y2="1920" stroke="#334155" strokeWidth="3" />

              {/* Full-body Yondu on right warmly greeting T'Challa */}
              <ellipse cx="755" cy="1430" rx="120" ry="18" fill="#020617" opacity="0.65" />
              <g transform="translate(605 705)">
                <ComicYondu
                  mood="warm"
                  leftArmPose={[24 - walkIn * 16, 285, -4 - walkIn * 28, 290 - walkIn * 18]}
                />
              </g>

              {/* Full-body T'Challa walking across deck with active front arm reaching over Yondu's shoulder */}
              <ellipse cx={275 + walkIn * 115} cy="1445" rx="125" ry="18" fill="#020617" opacity="0.68" />
              <g transform={`translate(${125 + walkIn * 115} 695) scale(1.06)`}>
                <ComicTChalla
                  mood="proud"
                  rimColor="#F59E0B"
                  gazeX={4}
                  stride={walkStride}
                  leftArmPose={[34, 326, 48, 412]}
                  rightArmPose={[278, 302, 312 + walkIn * 25, 320 - walkIn * 52]}
                  rightFront
                />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 1 (335..605): Alien twilight plaza — delivering supply crates to thankful alien family */}
        {cut === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <linearGradient id={`${gid}-dusk`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1B122B" />
                  <stop offset="100%" stopColor="#7C2D12" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1335" fill={`url(#${gid}-dusk)`} />
              <circle cx="820" cy="630" r="88" fill="#FDE047" opacity="0.65" />
              {/* Layered desert plaza archways & buildings */}
              <path d="M 75 1335 L 75 890 L 315 890 L 315 1335 L 250 1335 L 250 1070 Q 195 1015 140 1070 L 140 1335 Z" fill="#57534E" stroke={INK} strokeWidth="5" />
              <path d="M 760 1335 L 760 850 L 1010 850 L 1010 1335 Z" fill="#44403C" stroke={INK} strokeWidth="5" />
              <rect x="0" y="1335" width="1080" height="585" fill="#1C1917" stroke={INK} strokeWidth="5" />

              {/* Golden supply crate landing smoothly with cast shadow */}
              <ellipse cx="645" cy="1365" rx="95" ry="14" fill="#020617" opacity="0.6" />
              <g transform={`translate(562 ${1070 + dropCrate * 160})`}>
                <rect width="166" height="118" rx="10" fill="#CA8A04" stroke={INK} strokeWidth="5" />
                <rect x="18" y="34" width="130" height="16" fill="#FEF08A" />
              </g>

              {/* Sculpted thankful alien resident on right with arms, legs & boots */}
              <ellipse cx="835" cy="1390" rx="68" ry="14" fill="#020617" opacity="0.6" />
              <g transform="translate(765 985)">
                <rect x="34" y="215" width="24" height="145" fill="#1E293B" stroke={INK} strokeWidth="3.5" />
                <rect x="76" y="215" width="24" height="145" fill="#1E293B" stroke={INK} strokeWidth="3.5" />
                <rect x="26" y="348" width="38" height="24" rx="5" fill="#451A03" stroke={INK} strokeWidth="3" />
                <rect x="70" y="348" width="38" height="24" rx="5" fill="#451A03" stroke={INK} strokeWidth="3" />
                <path d="M 28 118 L -8 158 L -28 135" fill="none" stroke="#2DD4BF" strokeWidth="18" strokeLinecap="round" />
                <path d="M 108 118 L 132 182 L 122 232" fill="none" stroke="#2DD4BF" strokeWidth="18" strokeLinecap="round" />
                <circle cx="-28" cy="135" r="10" fill="#2DD4BF" stroke={INK} strokeWidth="3" />
                <circle cx="122" cy="232" r="10" fill="#2DD4BF" stroke={INK} strokeWidth="3" />
                <polygon points="24,102 112,102 104,225 32,225" fill="#0F766E" stroke={INK} strokeWidth="4" />
                <circle cx="68" cy="58" r="34" fill="#2DD4BF" stroke={INK} strokeWidth="4" />
              </g>

              {/* Heroic T'Challa standing full-body blasting right */}
              <ellipse cx="325" cy="1420" rx="125" ry="18" fill="#020617" opacity="0.65" />
              <g transform="translate(175 685) scale(1.04)">
                <ComicTChalla
                  mood="fierce"
                  rimColor="#FACC15"
                  gazeX={4}
                  stride={14}
                  leftArmPose={[22, 250, -14, 212]}
                  leftFront
                  rightArmPose={[292, 275, 352, 286]}
                  rightFront
                  blasterRight
                />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 2 & CUT 3 (605..1065): Space tavern — T'Challa convincing Thanos & raising peaceful toast */}
        {(cut === 2 || cut === 3) && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <radialGradient id={`${gid}-warmth`} cx="50%" cy="46%" r="55%">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#100B1C" />
              <circle cx="540" cy="890" r="480" fill={`url(#${gid}-warmth)`} />

              {/* T'Challa behind foreground table (waist neatly occluded at y=1142) */}
              <g transform={`translate(155 ${715 + talkPulse * 4})`}>
                <ComicTChalla
                  mood={cut === 3 ? 'warm' : 'focused'}
                  rimColor="#C084FC"
                  gazeX={4}
                  showLegs={false}
                  leftArmPose={[35, 325, 52, 412]}
                  rightArmPose={[290, 300 - talkPulse * 12, 344, 285 - toastLift * 28]}
                  rightFront
                />
              </g>

              {/* Towering Thanos listening & raising blue goblet on Cut 3 */}
              <g transform="translate(555 605) scale(1.06)">
                <ComicThanos gesture={cut === 3 ? toastLift : 0.15 + talkPulse * 0.1} />
                {cut === 3 && (
                  <g transform={`translate(${-30} ${315 - toastLift * 55})`}>
                    <polygon points="0,0 32,0 26,48 6,48" fill="#38BDF8" stroke={INK} strokeWidth="3.5" />
                  </g>
                )}
              </g>

              {/* Heavy beveled wooden-steel tavern booth table flush at waist */}
              <rect x="0" y="1160" width="1080" height="760" fill="#0B0E18" />
              <rect x="55" y="1135" width="970" height="48" rx="10" fill="#475569" stroke={INK} strokeWidth="5" />
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={cut >= 2 ? 'rgba(192, 132, 252, 0.25)' : 'rgba(250, 204, 21, 0.22)'}
          beamColor="rgba(253, 224, 71, 0.2)"
          particleColor="#FEF08A"
          vignette={0.54}
        />
      </div>
    </HeroScope>
  );
};
