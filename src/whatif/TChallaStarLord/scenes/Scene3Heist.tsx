import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {SceneAtmosphere} from '../../shared/SceneAtmosphere';
import {
  ComicCollector,
  ComicNebula,
  ComicTChalla,
  EmbersOfGenesis,
  HeroScope,
  StarHeroDefs,
} from '../components/StarHeroes';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.heist;
const INK = '#070A12';

export const Scene3Heist: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `sl3-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const cut = frame >= 885 ? 3 : frame >= 610 ? 2 : frame >= 295 ? 1 : 0;

  const tivanPower = clamp01(frame / 190);
  const sneakX = interpolate(clamp01((frame - 295) / 260), [0, 1], [-85, 55]);
  const sneakStride = Math.sin(frame * 0.28) * 16;
  const grabReach = clamp01((frame - 635) / 150);
  const bloomLife = clamp01((frame - 905) / 245);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.16);

  const zoom = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#11091F'}}>
        {/* CUT 0 (0..295): Collector ruling Knowhere fortress flanked by illuminated relic vaults */}
        {cut === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <linearGradient id={`${gid}-hall`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#120926" />
                  <stop offset="100%" stopColor="#2E1065" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1350" fill={`url(#${gid}-hall)`} />
              {/* Gothic alien vault arches behind Collector */}
              <path d="M 240 1350 L 240 620 Q 540 410 840 620 L 840 1350" fill="none" stroke="#4C1D95" strokeWidth="14" opacity="0.65" />
              <rect x="0" y="1350" width="1080" height="570" fill="#1E1B4B" stroke={INK} strokeWidth="5" />

              {[120, 820].map((vx, i) => (
                <g key={i} transform={`translate(${vx} 640)`}>
                  <rect width="140" height="710" rx="12" fill="#090D1F" stroke="#7E22CE" strokeWidth="5" />
                  <rect x="18" y="45" width="104" height="520" fill="#1E1B4B" opacity="0.45" />
                  <circle cx="70" cy="260" r={30 + pulse * 8} fill="#FACC15" opacity="0.72" />
                </g>
              ))}

              <ellipse cx="540" cy="1428" rx="150" ry="20" fill="#020617" opacity="0.72" />
              <g transform={`translate(385 ${675 - tivanPower * 12}) scale(${1.05 + tivanPower * 0.05})`}>
                <ComicCollector blastOut={tivanPower * 0.65} />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 1 (295..610): Stealth infiltration — Nebula hacking terminal while masked Star-Lord moves forward */}
        {cut === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <linearGradient id={`${gid}-corridor`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#080E20" />
                  <stop offset="100%" stopColor="#1E1B4B" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1350" fill={`url(#${gid}-corridor)`} />
              <rect x="0" y="1350" width="1080" height="570" fill="#0F172A" stroke="#334155" strokeWidth="5" />

              {/* Security terminal console on right */}
              <g transform="translate(805 885)">
                <rect width="150" height="465" fill="#1E293B" stroke={INK} strokeWidth="5" />
                <rect x="18" y="30" width="114" height="90" fill="#064E3B" stroke="#34D399" strokeWidth="4" />
              </g>

              <ellipse cx="675" cy="1410" rx="115" ry="16" fill="#020617" opacity="0.65" />
              <g transform="translate(530 705)">
                <ComicNebula rightArmPose={[272, 260, 302 + Math.sin(frame * 0.4) * 8, 252]} />
              </g>

              <ellipse cx={295 + sneakX} cy="1430" rx="120" ry="18" fill="#020617" opacity="0.68" />
              <g transform={`translate(${145 + sneakX} 695)`}>
                <ComicTChalla
                  masked
                  rimColor="#38BDF8"
                  stride={sneakStride}
                  leftArmPose={[38, 330, 52, 412]}
                  rightArmPose={[278, 275, 308, 248]}
                  rightFront
                />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 2 (610..885): Full-body Star-Lord standing beside vault pedestal seizing glowing Embers */}
        {cut === 2 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
              </defs>

              <rect width="1080" height="1365" fill="#090D1D" />
              <rect x="0" y="1365" width="1080" height="555" fill="#0F172A" stroke="#334155" strokeWidth="5" />

              {/* Solid stone vault pedestal grounded on floor */}
              <rect x="520" y="1015" width="330" height="350" fill="#1E293B" stroke={INK} strokeWidth="6" />
              <rect x="490" y="985" width="390" height="40" rx="8" fill="#475569" stroke={INK} strokeWidth="5" />
              <rect
                x="535"
                y="625"
                width="300"
                height="360"
                fill="none"
                stroke="#EF4444"
                strokeWidth="6"
                strokeDasharray="16 14"
                opacity={1 - grabReach}
              />

              {/* Glowing Embers lifting cleanly from pedestal into Star-Lord's outstretched hand */}
              <EmbersOfGenesis x={615 - grabReach * 155} y={815 - grabReach * 15} size={125} />

              {/* Full-body Star-Lord planted beside vault pedestal */}
              <ellipse cx="325" cy="1430" rx="130" ry="18" fill="#020617" opacity="0.72" />
              <g transform={`translate(160 ${655}) scale(1.09)`}>
                <ComicTChalla
                  masked
                  rimColor="#FACC15"
                  stride={10}
                  leftArmPose={[36, 330, 50, 412]}
                  rightArmPose={[285, 255, 315 + grabReach * 35, 232 - grabReach * 15]}
                  rightFront
                />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 3 (885..1209): Barren desert world rejuvenating with green rivers & flourishing multi-branch trees */}
        {cut === 3 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <StarHeroDefs />
                <radialGradient id={`${gid}-planet`} cx="45%" cy="35%" r="65%">
                  <stop offset="0%" stopColor={bloomLife > 0.45 ? '#34D399' : '#B45309'} />
                  <stop offset="55%" stopColor={bloomLife > 0.45 ? '#065F46' : '#78350F'} />
                  <stop offset="100%" stopColor="#090D16" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#040814" />
              <circle cx="540" cy="1080" r="395" fill={`url(#${gid}-planet)`} stroke="#FACC15" strokeWidth="6" />
              {/* Blue river veins forming across planet surface */}
              <path d="M 380 860 Q 520 960 440 1180 T 610 1320" fill="none" stroke="#38BDF8" strokeWidth="14" strokeLinecap="round" opacity={bloomLife * 0.8} />

              <g opacity={0.9}>
                <EmbersOfGenesis x={490} y={495} size={100} />
                {[0, 1, 2, 3, 4].map((d) => (
                  <circle
                    key={d}
                    cx={510 + Math.sin(frame * 0.1 + d) * 45}
                    cy={615 + ((frame * 6 + d * 42) % 190)}
                    r="7"
                    fill="#FEF08A"
                  />
                ))}
              </g>

              {bloomLife > 0.25 &&
                [395, 540, 685].map((tx, i) => (
                  <g key={i} transform={`translate(${tx} 702) scale(${bloomLife})`}>
                    <rect x="-10" y="25" width="20" height="75" fill="#451A03" stroke={INK} strokeWidth="3" />
                    <ellipse cx="-14" cy="18" rx="28" ry="20" fill="#059669" stroke={INK} strokeWidth="3" />
                    <ellipse cx="14" cy="18" rx="28" ry="20" fill="#10B981" stroke={INK} strokeWidth="3" />
                  </g>
                ))}
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={cut === 3 ? 'rgba(52, 211, 153, 0.28)' : 'rgba(250, 204, 21, 0.24)'}
          beamColor="rgba(192, 132, 252, 0.22)"
          particleColor="#FEF08A"
          vignette={0.54}
        />
      </div>
    </HeroScope>
  );
};
