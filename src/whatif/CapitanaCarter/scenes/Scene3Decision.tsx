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
  HeroDefs,
  HeroScope,
} from '../components/Heroes';
import {SceneAtmosphere} from '../components/SceneAtmosphere';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.decision;
const INK = '#090D16';

export const Scene3Decision: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `cc3-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // 3 cuts synced to narration (local 0..1175):
  // Cut 0 (0..430): "Con el reactor perdiendo energía y los guardias desbordados, no había otro candidato posible."
  //   -> Dramatic dial gauge dropping to red zero + close-up Peggy locking eyes on open capsule!
  // Cut 1 (430..790): "Decidida a salvar el proyecto, Peggy corrió hacia la cámara abierta y ordenó a Howard activar los controles."
  //   -> Dynamic sprint inside lab, ordering Howard while he pulls heavy steel lever!
  // Cut 2 (790..1175): "Las compuertas se cerraron y la luz azul transformó su cuerpo."
  //   -> Tight chamber viewport: steel doors slam shut & electric sapphire Vita-Ray surges transform her silhouette!
  const cut = frame >= 790 ? 2 : frame >= 430 ? 1 : 0;
  const needleDrop = interpolate(clamp01(frame / 310), [0, 1], [-2.0, 0.72]);
  const resolveShift = clamp01((frame - 180) / 140);
  const runProgress = clamp01((frame - 430) / 220);
  const runX = interpolate(runProgress, [0, 1], [-195, 75]);
  const stride = Math.sin(frame * 0.42) * 30 * (1 - clamp01((frame - 640) / 40));
  const leverPull = clamp01((frame - 615) / 85);

  const doorClose = clamp01((frame - 795) / 80);
  const surge = clamp01((frame - 885) / 175);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.25);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0A1221'}}>
        {/* CUT 0 (0..495): Reactor gauge plunging to zero + close-up determined Peggy deciding */}
        {cut === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <linearGradient id={`${gid}-bg0`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#160B10" />
                  <stop offset="100%" stopColor="#081326" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-bg0)`} />

              {/* Large analog reactor power meter grounded on steel panel */}
              <g transform="translate(115 510)">
                <rect width="340" height="860" rx="18" fill="#1E293B" stroke={INK} strokeWidth="6" />
                <circle cx="170" cy="210" r="115" fill="#0B1120" stroke="#64748B" strokeWidth="6" />
                <path d="M 85 255 A 95 95 0 0 1 255 255" fill="none" stroke="#38BDF8" strokeWidth="14" opacity="0.45" />
                <path d="M 215 125 A 95 95 0 0 1 255 255" fill="none" stroke="#EF4444" strokeWidth="16" />
                <line
                  x1="170"
                  y1="210"
                  x2={170 + Math.cos(needleDrop) * 86}
                  y2={210 + Math.sin(needleDrop) * 86}
                  stroke="#EF4444"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <circle cx="170" cy="210" r="14" fill="#F8FAFC" stroke={INK} strokeWidth="4" />
              </g>

              {/* Dramatic medium close-up of Peggy glancing from gauge to capsule */}
              <g transform={`translate(${475 - resolveShift * 18} ${655 + Math.sin(frame * 0.14) * 3}) scale(1.42)`}>
                <ComicPeggyTorso rimColor="#F87171" />
                <ComicArm variant="ssr" d={`M 56 238 L ${32 - resolveShift * 8} 340 L ${28 + resolveShift * 14} 455`} />
                <ComicArm variant="ssr" d="M 244 238 L 265 455" />
                <ComicPeggyHead
                  mood="fierce"
                  rimColor="#F87171"
                  gazeX={-4 + resolveShift * 7}
                  headTilt={-3 + resolveShift * 6}
                />
              </g>

              {/* Steel floor / foreground console bezel occluding lower frame cleanly */}
              <rect x="0" y="1245" width="1080" height="675" fill="#090D16" stroke="#334155" strokeWidth="5" />
            </svg>
          </div>
        )}

        {/* CUT 1 (495..860): Peggy sprinting full-body into open chamber, Howard pulling lever */}
        {cut === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <linearGradient id={`${gid}-lab1`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0D1422" />
                  <stop offset="100%" stopColor="#1B2A42" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-lab1)`} />
              <rect x="0" y="1330" width="1080" height="590" fill="#1E293B" />

              {/* Open capsule */}
              <g transform="translate(360 715)">
                <rect x="20" y="595" width="320" height="44" fill="#0F172A" stroke={INK} strokeWidth="4" />
                <rect x="55" y="100" width="250" height="495" rx="80" fill="#091528" stroke="#64748B" strokeWidth="12" />
                <rect x="18" y="170" width="44" height="390" fill="#475569" stroke={INK} strokeWidth="4" />
                <rect x="298" y="170" width="44" height="390" fill="#475569" stroke={INK} strokeWidth="4" />
              </g>

              {/* Howard Stark at console pulling master lever */}
              <g transform="translate(745 730)">
                <ComicHoward leftArmD={`M 54 236 L 22 280 L ${8 - leverPull * 24} ${272 + leverPull * 48}`} />
                <rect x="-15" y="340" width="95" height="335" fill="#334155" stroke={INK} strokeWidth="4" />
                <line x1="32" y1="340" x2={8 - leverPull * 24} y2={272 + leverPull * 48} stroke="#EF4444" strokeWidth="12" strokeLinecap="round" />
              </g>

              {/* Peggy sprinting into open capsule */}
              <ellipse cx={540 + runX} cy="1418" rx="115" ry="18" fill="#020617" opacity="0.6" />
              <g transform={`translate(${390 + runX} 695)`}>
                <ComicPeggyLegs stride={stride} />
                <ComicPeggyTorso />
                <ComicArm variant="ssr" d={`M 56 238 L 28 320 L ${46 - stride * 0.5} 400`} />
                <ComicArm variant="ssr" d="M 244 238 L 295 222 L 342 208" />
                <ComicHand cx={46 - stride * 0.5} cy={404} />
                <ComicHand cx={346} cy={206} />
                <ComicPeggyHead mood="fierce" gazeX={4} headTilt={4} />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 2 (860..1182): Gates seal & explosive sapphire Vita-Ray beam transforms Peggy inside */}
        {cut === 2 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <radialGradient id={`${gid}-surge`} cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                  <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.78" />
                  <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#040A17" />
              <rect x="0" y="1360" width="1080" height="560" fill="#0F172A" />
              <circle cx="540" cy="980" r={240 + surge * 310 + pulse * 35} fill={`url(#${gid}-surge)`} />

              <g transform="translate(275 565)">
                <rect width="530" height="820" rx="140" fill="#091B36" stroke="#64748B" strokeWidth="14" />
                <g transform={`translate(132 ${128 - surge * 14}) scale(${0.88 + surge * 0.08})`}>
                  <ComicPeggyLegs />
                  <ComicPeggyTorso />
                  <ComicPeggyHead mood="fierce" />
                </g>
                <rect x="75" y="95" width="380" height="640" rx="100" fill="#38BDF8" opacity={0.22 + surge * 0.5} />
                <rect x="10" y="65" width={215 * doorClose} height="695" fill="#475569" stroke={INK} strokeWidth="5" />
                <rect x={520 - 215 * doorClose} y="65" width={215 * doorClose} height="695" fill="#475569" stroke={INK} strokeWidth="5" />
              </g>
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={cut === 0 ? 'rgba(239, 68, 68, 0.22)' : 'rgba(56, 189, 248, 0.34)'}
          beamColor="rgba(125, 211, 252, 0.26)"
          particleColor="#BAE6FD"
          vignette={0.56}
        />
      </div>
    </HeroScope>
  );
};
