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

const SCENE_DURATION = SCENE_DURATIONS.hook;
const INK = '#090D16';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `cc1-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // 3 distinct camera setups synced cleanly to narration (0..1300):
  // Cut 0 (0..640): "En 1943, la agente Peggy Carter presenciaba la prueba secreta que crearía al primer supersoldado." -> Wide SSR laboratory Cathedral
  // Cut 1 (640..920): "En nuestra realidad subió a la cabina de observación," -> Angled upper observation booth glass gallery overlooking lab
  // Cut 2 (920..1300): "pero aquí prefirió quedarse abajo, justo al lado de Steve." -> Dynamic medium-close downstairs two-shot by glowing capsule
  const cut = frame >= 920 ? 2 : frame >= 640 ? 1 : 0;
  const stepCloser = clamp01((frame - 930) / 85);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.14);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.055], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0A0F1A'}}>
        {/* CUT 0 (0..640): Wide establishing shot — 1943 secret SSR laboratory */}
        {cut === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <linearGradient id={`${gid}-wall`} x1="0" y1="0" x2="0.15" y2="1">
                  <stop offset="0%" stopColor="#0D1322" />
                  <stop offset="62%" stopColor="#1A2438" />
                  <stop offset="100%" stopColor="#080C15" />
                </linearGradient>
                <radialGradient id={`${gid}-vita`} cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-wall)`} />
              {[150, 540, 930].map((rx) => (
                <rect key={rx} x={rx - 14} y="420" width="28" height="920" fill="#070A12" />
              ))}

              {/* Upper glass observation booth with witnesses */}
              <g transform="translate(80 480)">
                <rect width="920" height="180" rx="8" fill="#080E1A" stroke={INK} strokeWidth="5" />
                {[180, 295, 675, 790].map((wx, idx) => (
                  <g key={idx} opacity="0.55">
                    <circle cx={wx} cy="92" r="24" fill="#64748B" stroke={INK} strokeWidth="3" />
                    <polygon points={`${wx - 34},176 ${wx - 24},122 ${wx + 24},122 ${wx + 34},176`} fill="#475569" stroke={INK} strokeWidth="3" />
                  </g>
                ))}
                <polygon points="28,6 175,6 95,174 10,174" fill="#BAE6FD" opacity="0.1" />
                <rect y="172" width="920" height="22" fill="#334155" stroke={INK} strokeWidth="4" />
              </g>

              {/* Grounded steel lab floor */}
              <rect x="0" y="1330" width="1080" height="590" fill="#1E293B" />
              <line x1="0" y1="1330" x2="1080" y2="1330" stroke="#94A3B8" strokeWidth="4" />

              {/* Open Vita-Ray Capsule */}
              <g transform="translate(360 715)">
                <ellipse cx="180" cy="340" rx={235 + pulse * 24} ry={275 + pulse * 20} fill={`url(#${gid}-vita)`} />
                <rect x="20" y="595" width="320" height="44" fill="#0F172A" stroke={INK} strokeWidth="4" />
                <rect x="55" y="100" width="250" height="495" rx="80" fill="#091528" stroke="#64748B" strokeWidth="12" />
                <rect x="18" y="170" width="44" height="390" fill="#475569" stroke={INK} strokeWidth="4" />
                <rect x="298" y="170" width="44" height="390" fill="#475569" stroke={INK} strokeWidth="4" />
              </g>

              {/* Full-body Steve & Agent Peggy standing on steel floor */}
              <ellipse cx="265" cy="1410" rx="105" ry="18" fill="#020617" opacity="0.6" />
              <g transform="translate(115 730)">
                <ComicSteve />
              </g>
              <ellipse cx="795" cy="1420" rx="115" ry="18" fill="#020617" opacity="0.6" />
              <g transform="translate(645 695)">
                <ComicPeggyLegs />
                <ComicPeggyTorso />
                <ComicArm variant="ssr" d="M 56 238 L 32 330 L 50 412" />
                <ComicArm variant="ssr" d="M 244 238 L 268 330 L 250 412" />
                <ComicHand cx={50} cy={416} />
                <ComicHand cx={250} cy={416} />
                <ComicPeggyHead mood="focused" gazeX={-4} />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 1 (640..920): Angled interior view inside upper observation booth — showing witnesses & vacant glass railing */}
        {cut === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <linearGradient id={`${gid}-booth`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#09101D" />
                  <stop offset="100%" stopColor="#162135" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-booth)`} />
              {/* Lower laboratory glow visible far below through angled booth window */}
              <polygon points="80,710 1000,710 1000,1310 80,1310" fill="#071B30" stroke="#64748B" strokeWidth="10" />
              <ellipse cx="540" cy="1120" rx="220" ry="180" fill="#38BDF8" opacity="0.24" />
              {/* Tiny capsule silhouette far below */}
              <rect x="465" y="965" width="150" height="310" rx="45" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />

              {/* Two uniformed military witnesses looking down from booth */}
              {[620, 825].map((ox, i) => (
                <g key={i} transform={`translate(${ox} 775)`}>
                  <polygon points="25,180 175,180 190,515 10,515" fill="#3F4428" stroke={INK} strokeWidth="4" />
                  <rect x="82" y="138" width="36" height="44" fill="#D9A17E" stroke={INK} strokeWidth="3.5" />
                  <polygon points="56,74 144,74 146,118 122,148 78,148 54,118" fill="#D9A17E" stroke={INK} strokeWidth="4" />
                  <polygon points="52,82 148,82 136,48 64,48" fill="#334155" stroke={INK} strokeWidth="3.5" />
                  <circle cx="84" cy="102" r="4" fill={INK} />
                  <circle cx="116" cy="102" r="4" fill={INK} />
                  <line x1="88" y1="128" x2="112" y2="128" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
                </g>
              ))}

              {/* Diagonal glass reflection & foreground metallic observation desk rail occluding waists naturally */}
              <polygon points="80,710 350,710 150,1310 80,1310" fill="#FFFFFF" opacity="0.06" />
              <rect x="0" y="1290" width="1080" height="630" fill="#0B111C" stroke={INK} strokeWidth="5" />
              <rect x="60" y="1272" width="960" height="36" fill="#334155" stroke={INK} strokeWidth="4" />
            </svg>
          </div>
        )}

        {/* CUT 2 (920..1300): Dynamic medium two-shot downstairs — Peggy standing firm right beside Steve */}
        {cut === 2 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <linearGradient id={`${gid}-lowbg`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#08111F" />
                  <stop offset="100%" stopColor="#0C2240" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-lowbg)`} />
              {/* Diagonal comic speed-panel energy behind capsule */}
              <polygon points="0,420 1080,680 1080,1380 0,1380" fill="#0F2C4C" opacity="0.48" />
              <rect x="0" y="1380" width="1080" height="540" fill="#1E293B" />

              {/* Glowing capsule framing both heroes */}
              <rect x="690" y="575" width="320" height="795" rx="90" fill="#082F49" stroke="#38BDF8" strokeWidth="10" opacity="0.7" />

              {/* Grounded shadows */}
              <ellipse cx="325" cy="1465" rx="135" ry="20" fill="#020617" opacity="0.6" />
              <ellipse cx="645" cy="1465" rx="145" ry="22" fill="#020617" opacity="0.6" />

              {/* Full-body Steve & Agent Peggy standing close together */}
              <g transform="translate(155 710) scale(1.12)">
                <ComicSteve />
              </g>
              <g transform={`translate(${495 - stepCloser * 28} 668) scale(1.15)`}>
                <ComicPeggyLegs />
                <ComicPeggyTorso />
                <ComicArm variant="ssr" d="M 56 238 L 28 315 L 48 408" />
                <ComicArm variant="ssr" d="M 244 238 L 270 330 L 252 414" />
                <ComicHand cx={48} cy={412} />
                <ComicHand cx={252} cy={416} />
                <ComicPeggyHead mood="focused" rimColor="#38BDF8" gazeX={-4} />
              </g>
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor="rgba(56, 189, 248, 0.24)"
          beamColor="rgba(186, 230, 253, 0.22)"
          particleColor="#E0F2FE"
          vignette={0.56}
        />
      </div>
    </HeroScope>
  );
};
