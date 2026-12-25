import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01, seeded, TAU} from '../../../shared/anim';
import {SceneAtmosphere} from '../../shared/SceneAtmosphere';
import {
  ComicTChalla,
  HeroScope,
  StarHeroDefs,
} from '../components/StarHeroes';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.epilogue;
const INK = '#070A12';

const COSMIC_STARS = Array.from({length: 34}, (_, idx) => ({
  x: seeded(idx * 5.3 + 4) * 1080,
  y: seeded(idx * 9.1 + 7) * 1920,
  r: 1.6 + seeded(idx * 3.9 + 2) * 3.2,
  phase: seeded(idx * 4.7 + 1) * TAU,
}));

export const Scene6Epilogue: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `sl6-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const cut = frame >= 275 ? 1 : 0;

  const starReveal = clamp01(frame / 190);
  const cosmicPull = clamp01((frame - 285) / 290);
  const galaxySpin = frame * 0.28;

  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#050814'}}>
        {/* CUT 0 (0..275): Heroic T'Challa on marble terrace against rising stars */}
        {cut === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <linearGradient id={`${gid}-twilight`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#040714" />
                  <stop offset="65%" stopColor="#2E1065" />
                  <stop offset="100%" stopColor="#B45309" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1365" fill={`url(#${gid}-twilight)`} />
              {COSMIC_STARS.slice(0, 22).map((s, idx) => (
                <circle
                  key={idx}
                  cx={s.x}
                  cy={s.y * 0.65}
                  r={s.r}
                  fill="#FEF9C3"
                  opacity={0.4 + starReveal * 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.06 + s.phase))}
                />
              ))}
              <rect x="0" y="1365" width="1080" height="555" fill="#1C1917" stroke={INK} strokeWidth="5" />

              <ellipse cx="540" cy="1430" rx="135" ry="18" fill="#020617" opacity="0.65" />
              <g transform={`translate(378 ${675 - starReveal * 10}) scale(1.08)`}>
                <ComicTChalla
                  mood="proud"
                  rimColor="#FDE047"
                  headTilt={-3}
                  leftArmPose={[30, 330, 45, 412]}
                  rightArmPose={[285, 280, 315, 245 - starReveal * 25]}
                  rightFront
                />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 1 (275..675): Cosmic Observer finale — ethereal Watcher silhouette over spinning spiral galaxy */}
        {cut === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <radialGradient id={`${gid}-gal`} cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.92" />
                  <stop offset="38%" stopColor="#A855F7" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#050814" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`${gid}-watcher`} x1="0.5" y1="0" x2="0.5" y2="1">
                  <stop offset="0%" stopColor="#E0E7FF" stopOpacity="0.48" />
                  <stop offset="48%" stopColor="#818CF8" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.06" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill="#030612" />
              {COSMIC_STARS.map((s, idx) => (
                <circle
                  key={idx}
                  cx={s.x}
                  cy={s.y}
                  r={s.r * (0.9 + cosmicPull * 0.35)}
                  fill={idx % 3 === 0 ? '#E9D5FF' : '#FEF9C3'}
                  opacity={0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame * 0.05 + s.phase))}
                />
              ))}

              <g opacity={0.36 + cosmicPull * 0.58}>
                <polygon points="150,1745 315,745 765,745 930,1745" fill={`url(#${gid}-watcher)`} stroke="#818CF8" strokeWidth="2.5" />
                <ellipse cx="540" cy="645" rx="92" ry="116" fill={`url(#${gid}-watcher)`} stroke="#A5B4FC" strokeWidth="2.5" />
                <polygon points="484,626 520,635 516,648 488,644" fill="#E0E7FF" opacity="0.9" />
                <polygon points="596,626 560,635 564,648 592,644" fill="#E0E7FF" opacity="0.9" />
              </g>

              <path d="M 75 1300 Q 540 1120 1005 1290" fill="none" stroke="#FACC15" strokeWidth="6" strokeDasharray="16 12" opacity={0.55 + cosmicPull * 0.4} />
              <path d="M 540 1195 Q 725 1085 985 980" fill="none" stroke="#C084FC" strokeWidth="5" strokeDasharray="14 10" opacity={0.4 + cosmicPull * 0.55} />
              <path d="M 540 1195 Q 350 1095 100 1015" fill="none" stroke="#38BDF8" strokeWidth="5" strokeDasharray="14 10" opacity={0.4 + cosmicPull * 0.55} />

              <g transform={`translate(540 1445) rotate(${galaxySpin})`}>
                <ellipse cx="0" cy="0" rx="235" ry="155" fill={`url(#${gid}-gal)`} />
                <ellipse cx="0" cy="0" rx="195" ry="62" fill="none" stroke="#FEF08A" strokeWidth="4" opacity="0.6" />
                <ellipse cx="0" cy="0" rx="195" ry="62" fill="none" stroke="#C084FC" strokeWidth="4" opacity="0.6" transform="rotate(60)" />
                <ellipse cx="0" cy="0" rx="195" ry="62" fill="none" stroke="#38BDF8" strokeWidth="4" opacity="0.6" transform="rotate(120)" />
                <circle cx="0" cy="0" r="36" fill="#FEF9C3" />
              </g>
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={cut === 1 ? 'rgba(168, 85, 247, 0.34)' : 'rgba(250, 204, 21, 0.25)'}
          beamColor="rgba(165, 180, 252, 0.24)"
          particleColor="#FEF9C3"
          vignette={0.5}
        />
      </div>
    </HeroScope>
  );
};
