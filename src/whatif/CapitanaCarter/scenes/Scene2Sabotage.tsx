import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {
  ComicArm,
  ComicHand,
  ComicPeggyHead,
  ComicPeggyLegs,
  ComicPeggyTorso,
  ComicSteve,
  HeroDefs,
  HeroScope,
} from '../components/Heroes';
import {SceneAtmosphere} from '../components/SceneAtmosphere';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.sabotage;
const INK = '#090D16';

export const Scene2Sabotage: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `cc2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // 3 dramatic cuts synced to narration (local 0..965):
  // Cut 0 (0..540): "Entre los testigos... espía enemigo. Al ver a Peggy abajo, temió ser descubierto antes de tiempo"
  //   -> Tight cel-shaded close-up of spy shifting gaze down, raising detonator, and pressing red button!
  // Cut 1 (540..805): "y detonó el laboratorio. La explosión sacudió el recinto y un disparo hirió a Steve"
  //   -> Dynamic comic explosion shattering upper booth & gunfire burst striking Steve!
  // Cut 2 (805..965): "antes de entrar a la cápsula."
  //   -> Floor-level dramatic shot: Steve wounded on concrete floor while Peggy rushes beside him!
  const cut = frame >= 805 ? 2 : frame >= 540 ? 1 : 0;
  const spyScan = interpolate(clamp01(frame / 210), [0, 1], [-8, 8]);
  const raiseTrigger = interpolate(clamp01((frame - 165) / 160), [0, 1], [58, 0]);
  const thumbPress = clamp01((frame - 355) / 115);
  const boom = clamp01((frame - 545) / 48);
  const shakeX =
    cut === 1 && frame < 750
      ? Math.sin(frame * 2.8) * (1 - clamp01((frame - 610) / 140)) * 15
      : 0;
  const rushLean = clamp01((frame - 805) / 65);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.055], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#120A0D'}}>
        {/* CUT 0 (0..525): Tight comic close-up on the hidden enemy spy inside upper booth */}
        {cut === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <linearGradient id={`${gid}-noir`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#080B14" />
                  <stop offset="65%" stopColor="#1A1118" />
                  <stop offset="100%" stopColor="#2D1214" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-noir)`} />
              {/* Angled booth glass frame behind spy */}
              <polygon points="0,480 1080,620 1080,1240 0,1180" fill="#0B1324" stroke="#334155" strokeWidth="8" />

              {/* Half-lit spy silhouette in trench coat & hat scanning downward & arming trigger */}
              <g transform={`translate(${270 + spyScan} 595)`}>
                <polygon points="65,310 475,310 535,760 5,760" fill="#1E293B" stroke={INK} strokeWidth="5" />
                <polygon points="275,312 472,312 532,756 260,756" fill="rgba(5, 8, 16, 0.52)" />
                {/* Face shadowed under brimmed hat */}
                <polygon points="180,130 360,130 368,235 320,305 220,305 172,235" fill="#D2956E" stroke={INK} strokeWidth="5" />
                <polygon points="175,130 365,130 365,195 175,180" fill="rgba(8, 12, 22, 0.65)" />
                {/* Menacing narrowed eyes tracking Peggy below */}
                <polygon points="208,195 252,204 246,216 212,212" fill="#FFFFFF" />
                <polygon points="332,195 288,204 294,216 328,212" fill="#FFFFFF" />
                <circle cx={230 + spyScan * 0.45} cy="208" r="5" fill="#090D16" />
                <circle cx={310 + spyScan * 0.45} cy="208" r="5" fill="#090D16" />
                {/* Classic fedora hat */}
                <polygon points="145,148 395,148 355,68 185,68" fill="#111827" stroke={INK} strokeWidth="5" />
                <line x1="115" y1="148" x2="425" y2="148" stroke={INK} strokeWidth="14" strokeLinecap="round" />

                {/* Hand raising & gripping glowing red detonator trigger */}
                <g transform={`translate(350 ${475 + raiseTrigger + thumbPress * 18})`}>
                  <rect x="0" y="30" width="90" height="145" rx="12" fill="#334155" stroke={INK} strokeWidth="4.5" />
                  <circle cx="45" cy="22" r="24" fill={thumbPress > 0.4 ? '#EF4444' : '#B91C1C'} stroke={INK} strokeWidth="4" />
                  {thumbPress > 0.4 && <circle cx="45" cy="22" r="56" fill="rgba(239, 68, 68, 0.45)" />}
                </g>
              </g>

              {/* Foreground booth railing occluding lower torso cleanly */}
              <rect x="0" y="1330" width="1080" height="590" fill="#090D16" stroke="#334155" strokeWidth="6" />
            </svg>
          </div>
        )}

        {/* CUT 1 (525..845): Fiery comic explosion shattering upper booth & gunshot striking Steve */}
        {cut === 1 && (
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
                <HeroDefs />
                <radialGradient id={`${gid}-boom`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.98" />
                  <stop offset="45%" stopColor="#F97316" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#170C0E" />
              <rect x="0" y="1340" width="1080" height="580" fill="#1E293B" />

              {/* Jagged comic blast & flying shards */}
              <circle cx="320" cy="640" r={110 + boom * 340} fill={`url(#${gid}-boom)`} />
              <polygon
                points="320,420 385,545 535,485 435,610 565,710 390,715 350,860 270,725 110,775 215,635 105,510 265,550"
                fill="#FDE047"
                stroke={INK}
                strokeWidth="5"
                opacity={1 - boom * 0.4}
              />

              {/* Red tracer line striking toward Steve */}
              <line x1="210" y1="620" x2="720" y2="1040" stroke="#F87171" strokeWidth="10" strokeDasharray="34 18" />

              {/* Full-body Steve reeling back from shoulder impact */}
              <ellipse cx="670" cy="1420" rx="125" ry="18" fill="#020617" opacity="0.6" />
              <g transform={`translate(510 ${740 + boom * 45}) rotate(${boom * 16} 150 450)`}>
                <ComicSteve />
                <circle cx="198" cy="245" r={18 + boom * 18} fill="#EF4444" stroke="#FEF08A" strokeWidth="4" />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 2 (845..1108): Dramatic floor-level shot — Steve wounded on floor, Peggy rushing beside him */}
        {cut === 2 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <linearGradient id={`${gid}-smoky`} x1="0" y1="0" x2="0.2" y2="1">
                  <stop offset="0%" stopColor="#140C10" />
                  <stop offset="65%" stopColor="#261317" />
                  <stop offset="100%" stopColor="#0C080A" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-smoky)`} />
              <rect x="0" y="1330" width="1080" height="590" fill="#1E293B" />

              {/* Smoking open capsule framed on far right */}
              <rect x="745" y="720" width="235" height="610" rx="65" fill="#0B1324" stroke="#475569" strokeWidth="10" />

              {/* Steve wounded on floor */}
              <ellipse cx="325" cy="1395" rx="185" ry="22" fill="#020617" opacity="0.65" />
              <g transform="translate(125 1165)">
                <ComicSteve wounded />
              </g>

              {/* Full-body Peggy leaning urgently next to wounded Steve looking at reactor */}
              <ellipse cx={615 - rushLean * 20} cy="1420" rx="115" ry="18" fill="#020617" opacity="0.6" />
              <g transform={`translate(${465 - rushLean * 20} 695)`}>
                <ComicPeggyLegs />
                <ComicPeggyTorso rimColor="#F97316" />
                <ComicArm variant="ssr" d="M 56 238 L 12 340 L -38 425" />
                <ComicArm variant="ssr" d="M 244 238 L 285 280 L 312 245" />
                <ComicHand cx={-40} cy={428} />
                <ComicHand cx={315} cy={242} />
                <ComicPeggyHead mood="shocked" rimColor="#F97316" gazeX={4} />
              </g>
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={cut === 0 ? 'rgba(239, 68, 68, 0.24)' : 'rgba(249, 115, 22, 0.28)'}
          beamColor="rgba(253, 186, 116, 0.22)"
          particleColor="#FDBA74"
          vignette={0.6}
        />
      </div>
    </HeroScope>
  );
};
