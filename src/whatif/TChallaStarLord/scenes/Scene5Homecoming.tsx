import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {SceneAtmosphere} from '../../shared/SceneAtmosphere';
import {
  ComicTChaka,
  ComicTChalla,
  ComicYondu,
  HeroScope,
  StarHeroDefs,
} from '../components/StarHeroes';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.homecoming;
const INK = '#070A12';

export const Scene5Homecoming: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `sl5-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const cut = frame >= 690 ? 3 : frame >= 465 ? 2 : frame >= 260 ? 1 : 0;

  const confrontStep = clamp01(frame / 140);
  const forgiveClasp = clamp01((frame - 275) / 110);
  const descendShip = clamp01((frame - 475) / 180);
  const embraceSlide = clamp01((frame - 700) / 150);

  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0A1120'}}>
        {/* CUT 0 & CUT 1 (0..465): Starship cockpit window showing home Earth — forgiveness with Yondu */}
        {(cut === 0 || cut === 1) && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <radialGradient id={`${gid}-terra`} cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#93C5FD" />
                  <stop offset="65%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#0F172A" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#0B1121" />
              <polygon points="80,490 1000,490 1045,875 35,875" fill="#030712" stroke="#475569" strokeWidth="10" />
              <circle cx="540" cy="685" r={cut === 1 ? 108 : 75} fill={`url(#${gid}-terra)`} opacity={cut === 1 ? 0.96 : 0.65} />
              <rect x="0" y="1365" width="1080" height="555" fill="#1E293B" stroke={INK} strokeWidth="5" />

              <ellipse cx="725" cy="1430" rx="120" ry="18" fill="#020617" opacity="0.65" />
              <g transform="translate(575 705)">
                <ComicYondu mood={cut === 1 ? 'warm' : 'stern'} />
              </g>

              <ellipse cx={285 + confrontStep * 65 + forgiveClasp * 45} cy="1445" rx="125" ry="18" fill="#020617" opacity="0.68" />
              <g transform={`translate(${135 + confrontStep * 65 + forgiveClasp * 45} 695) scale(1.06)`}>
                <ComicTChalla
                  mood={cut === 1 ? 'warm' : 'fierce'}
                  rimColor={cut === 1 ? '#FDE047' : '#38BDF8'}
                  gazeX={4}
                  leftArmPose={[34, 328, 48, 415]}
                  rightArmPose={[295, 275, 345 + forgiveClasp * 30, 255 - forgiveClasp * 25]}
                  rightFront
                />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 2 (465..690): Royal Wakanda landing pad — multi-spire towers, multi-branch acacias & descending ship */}
        {cut === 2 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <linearGradient id={`${gid}-goldsky`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E1B4B" />
                  <stop offset="55%" stopColor="#B45309" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1350" fill={`url(#${gid}-goldsky)`} />
              <polygon points="0,1350 200,1140 420,1300 720,1110 1080,1260 1080,1350" fill="#451A03" opacity="0.52" />
              <polygon points="180,1350 235,880 290,1350" fill="#78350F" stroke={INK} strokeWidth="5" />
              <polygon points="780,1350 845,840 910,1350" fill="#92400E" stroke={INK} strokeWidth="5" />
              <rect x="0" y="1350" width="1080" height="570" fill="#1C1917" stroke={INK} strokeWidth="5" />

              {[110, 960].map((tx, idx) => (
                <g key={idx} transform={`translate(${tx} 1005)`}>
                  <path d="M -18 355 L -12 135 L -48 92 L -36 82 L -4 115 L 8 115 L 42 82 L 54 92 L 12 135 L 20 355 Z" fill="#451A03" stroke={INK} strokeWidth="4" />
                  <ellipse cx="-18" cy="84" rx="80" ry="26" fill="#14532D" stroke={INK} strokeWidth="3.8" />
                  <ellipse cx="18" cy="80" rx="84" ry="28" fill="#15803D" stroke={INK} strokeWidth="3.8" />
                </g>
              ))}

              <g transform={`translate(290 ${675 + descendShip * 285})`}>
                <ellipse cx="250" cy={390 - descendShip * 55} rx={120 + descendShip * 130} ry="22" fill="#020617" opacity="0.58" />
                <polygon points="40,260 250,95 460,260 390,335 110,335" fill="#7F1D1D" stroke={INK} strokeWidth="6" />
                <polygon points="175,155 325,155 290,220 210,220" fill="#38BDF8" stroke={INK} strokeWidth="4.5" />
                <rect x="135" y="332" width="24" height="44" fill="#64748B" stroke={INK} strokeWidth="3.5" />
                <rect x="341" y="332" width="24" height="44" fill="#64748B" stroke={INK} strokeWidth="3.5" />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 3 (690..934): Golden palace marble terrace — King T'Chaka & T'Challa embracing */}
        {cut === 3 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <linearGradient id={`${gid}-terrace`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#311042" />
                  <stop offset="55%" stopColor="#C2410C" />
                  <stop offset="100%" stopColor="#FBBF24" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1355" fill={`url(#${gid}-terrace)`} />
              <circle cx="540" cy="1080" r="195" fill="#FEF08A" opacity="0.58" />
              <rect x="0" y="1355" width="1080" height="565" fill="#292524" stroke={INK} strokeWidth="5" />

              <ellipse cx={690 - embraceSlide * 45} cy="1430" rx="125" ry="18" fill="#020617" opacity="0.62" />
              <g transform={`translate(${545 - embraceSlide * 45} 695)`}>
                <ComicTChaka reachLeft={embraceSlide} />
              </g>

              <ellipse cx={375 + embraceSlide * 55} cy="1435" rx="125" ry="18" fill="#020617" opacity="0.65" />
              <g transform={`translate(${225 + embraceSlide * 55} 705) scale(1.03)`}>
                <ComicTChalla
                  mood="warm"
                  rimColor="#FEF08A"
                  gazeX={4}
                  stride={(1 - embraceSlide) * 14}
                  leftArmPose={[35, 330, 48, 415]}
                  rightArmPose={[295 + embraceSlide * 25, 285, 345 + embraceSlide * 35, 280 - embraceSlide * 28]}
                  rightFront
                />
              </g>
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={cut >= 2 ? 'rgba(251, 191, 36, 0.28)' : 'rgba(96, 165, 250, 0.22)'}
          beamColor="rgba(254, 240, 138, 0.22)"
          particleColor="#FEF9C3"
          vignette={0.52}
        />
      </div>
    </HeroScope>
  );
};
