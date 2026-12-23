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

  // 5 lively micro-cuts (< 4 s per pose/beat!) synced strictly to narration (0..1460):
  // Cut 0 (0..320): "¿Qué pasaría si Peggy Carter hubiera tomado el suero en lugar de Steve?"
  //   -> Dramatic close two-shot in front of glowing blue capsule: Peggy turns toward capsule & lifts chin decisively!
  // Cut 1 (320..650): "En 1943, ella presenciaba la prueba secreta"
  //   -> Wide lab cathedral shot: Peggy & Steve walk across floor toward open capsule while witnesses watch above!
  // Cut 2 (650..855): "que crearía al primer supersoldado."
  //   -> Tight low-angle view of Vita-Ray capsule charging up with blue energy rings while Steve steps onto platform!
  // Cut 3 (855..1085): "En nuestra realidad subió a la cabina de observación,"
  //   -> Upper glass observation booth interior: officers lean over railing watching lab below; vacant spot left by Peggy!
  // Cut 4 (1085..1460): "pero aquí prefirió quedarse abajo, justo al lado de Steve."
  //   -> Dynamic downstairs two-shot: Peggy strides right up next to Steve raising a reassuring hand beside him!
  const cut =
    frame >= 1085 ? 4 : frame >= 855 ? 3 : frame >= 650 ? 2 : frame >= 320 ? 1 : 0;

  const hookTurn = clamp01(frame / 95);
  const walkX = interpolate(clamp01((frame - 320) / 280), [0, 1], [-120, 45]);
  const walkStride = Math.sin(frame * 0.28) * 24;
  const chargePulse = clamp01((frame - 650) / 140);
  const boothLean = Math.sin(frame * 0.08) * 6;
  const sideStep = clamp01((frame - 1095) / 120);
  const sideStride = Math.sin(frame * 0.24) * 18 * (1 - clamp01((frame - 1215) / 45));

  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.16);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.055], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0A0F1A'}}>
        {/* CUT 0 (0..320): Frame 0 direct hook — dynamic angled close shot with Peggy & Steve beside humming blue capsule */}
        {cut === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <radialGradient id={`${gid}-halo0`} cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#081221" />
              <polygon points="0,480 1080,340 1080,1420 0,1420" fill="#0F233F" opacity="0.52" />
              <circle cx="540" cy="940" r={310 + pulse * 30} fill={`url(#${gid}-halo0)`} />

              {/* Humming Vita-Ray capsule behind them */}
              <rect x="330" y="590" width="420" height="770" rx="120" fill="#091528" stroke="#38BDF8" strokeWidth="10" />
              <rect x="370" y="640" width="340" height="670" rx="90" fill="#0C2A4D" opacity="0.72" />

              {/* Foreground medium close-up of Peggy gesturing toward capsule & slim Steve looking up */}
              <g transform={`translate(${125} ${715}) scale(1.22)`}>
                <ComicSteve />
              </g>
              <g transform={`translate(${515 - hookTurn * 28} ${675}) scale(1.26)`}>
                <ComicPeggyLegs />
                <ComicPeggyTorso rimColor="#38BDF8" />
                <ComicArm variant="ssr" d={`M 56 238 L ${22 - hookTurn * 28} ${295 - hookTurn * 45} L ${-18 - hookTurn * 18} ${255 - hookTurn * 65}`} />
                <ComicArm variant="ssr" d="M 244 238 L 268 330 L 252 415" />
                <ComicHand cx={-18 - hookTurn * 18} cy={255 - hookTurn * 65} />
                <ComicPeggyHead mood="fierce" rimColor="#38BDF8" gazeX={-4} headTilt={-hookTurn * 4} />
              </g>

              <rect x="0" y="1365" width="1080" height="555" fill="#0B111C" stroke="#334155" strokeWidth="5" />
            </svg>
          </div>
        )}

        {/* CUT 1 (320..650): Wide SSR lab cathedral — Peggy and Steve walking across steel floor */}
        {cut === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <linearGradient id={`${gid}-wall1`} x1="0" y1="0" x2="0.15" y2="1">
                  <stop offset="0%" stopColor="#0D1322" />
                  <stop offset="62%" stopColor="#1A2438" />
                  <stop offset="100%" stopColor="#080C15" />
                </linearGradient>
              </defs>

              <rect width="1080" height="1920" fill={`url(#${gid}-wall1)`} />
              {[150, 540, 930].map((rx) => (
                <rect key={rx} x={rx - 14} y="420" width="28" height="920" fill="#070A12" />
              ))}

              {/* Upper glass observation booth */}
              <g transform="translate(80 480)">
                <rect width="920" height="180" rx="8" fill="#080E1A" stroke={INK} strokeWidth="5" />
                {[180, 295, 675, 790].map((wx, idx) => (
                  <g key={idx} opacity="0.55">
                    <circle cx={wx} cy="92" r="24" fill="#64748B" stroke={INK} strokeWidth="3" />
                    <polygon points={`${wx - 34},176 ${wx - 24},122 ${wx + 24},122 ${wx + 34},176`} fill="#475569" stroke={INK} strokeWidth="3" />
                  </g>
                ))}
                <rect y="172" width="920" height="22" fill="#334155" stroke={INK} strokeWidth="4" />
              </g>

              <rect x="0" y="1330" width="1080" height="590" fill="#1E293B" />

              {/* Open capsule at center */}
              <g transform="translate(360 715)">
                <rect x="20" y="595" width="320" height="44" fill="#0F172A" stroke={INK} strokeWidth="4" />
                <rect x="55" y="100" width="250" height="495" rx="80" fill="#091528" stroke="#64748B" strokeWidth="12" />
              </g>

              {/* Slim Steve & Agent Peggy actively striding across floor toward capsule */}
              <ellipse cx={275 + walkX * 0.7} cy="1410" rx="105" ry="18" fill="#020617" opacity="0.6" />
              <g transform={`translate(${125 + walkX * 0.7} 730)`}>
                <ComicSteve />
              </g>
              <ellipse cx={760 + walkX * 0.5} cy="1420" rx="115" ry="18" fill="#020617" opacity="0.6" />
              <g transform={`translate(${610 + walkX * 0.5} 695)`}>
                <ComicPeggyLegs stride={walkStride} />
                <ComicPeggyTorso />
                <ComicArm variant="ssr" d={`M 56 238 L 32 325 L ${48 - walkStride * 0.5} 408`} />
                <ComicArm variant="ssr" d={`M 244 238 L 268 325 L ${252 + walkStride * 0.5} 408`} />
                <ComicHand cx={48 - walkStride * 0.5} cy={412} />
                <ComicHand cx={252 + walkStride * 0.5} cy={412} />
                <ComicPeggyHead mood="focused" gazeX={-4} />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 2 (650..855): Tight low-angle charge-up of glowing Vita-Ray coils & Steve stepping up */}
        {cut === 2 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <radialGradient id={`${gid}-coil`} cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#06101E" />
              <rect x="0" y="1350" width="1080" height="570" fill="#1E293B" />

              {/* Huge glowing Vita-Ray chamber charging with animated electric ribs */}
              <circle cx="585" cy="960" r={270 + chargePulse * 95} fill={`url(#${gid}-coil)`} />
              <g transform="translate(365 565)">
                <rect x="0" y="760" width="440" height="48" fill="#0F172A" stroke={INK} strokeWidth="5" />
                <rect x="35" y="45" width="370" height="715" rx="120" fill="#091B36" stroke="#64748B" strokeWidth="14" />
                {[0, 1, 2, 3, 4].map((rib) => (
                  <rect
                    key={rib}
                    x="75"
                    y={150 + rib * 115 - ((frame * 4) % 90)}
                    width="290"
                    height="18"
                    rx="9"
                    fill="#7DD3FC"
                    opacity={0.35 + chargePulse * 0.5}
                  />
                ))}
              </g>

              {/* Slim Steve stepping close beside glowing door edge */}
              <ellipse cx="265" cy="1415" rx="115" ry="18" fill="#020617" opacity="0.6" />
              <g transform={`translate(${105 + chargePulse * 35} 715) scale(1.06)`}>
                <ComicSteve />
              </g>
            </svg>
          </div>
        )}

        {/* CUT 3 (855..1085): Interior upper observation booth — officers leaning & checking vacant railing */}
        {cut === 3 && (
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
              <polygon points="80,710 1000,710 1000,1310 80,1310" fill="#071B30" stroke="#64748B" strokeWidth="10" />
              <ellipse cx="540" cy="1120" rx="220" ry="180" fill="#38BDF8" opacity="0.24" />
              <rect x="465" y="965" width="150" height="310" rx="45" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />

              {[620, 825].map((ox, i) => (
                <g key={i} transform={`translate(${ox + (i === 0 ? boothLean : -boothLean)} 775)`}>
                  <polygon points="25,180 175,180 190,515 10,515" fill="#3F4428" stroke={INK} strokeWidth="4" />
                  <rect x="82" y="138" width="36" height="44" fill="#D9A17E" stroke={INK} strokeWidth="3.5" />
                  <polygon points="56,74 144,74 146,118 122,148 78,148 54,118" fill="#D9A17E" stroke={INK} strokeWidth="4" />
                  <polygon points="52,82 148,82 136,48 64,48" fill="#334155" stroke={INK} strokeWidth="3.5" />
                  <circle cx="84" cy="102" r="4" fill={INK} />
                  <circle cx="116" cy="102" r="4" fill={INK} />
                  <line x1="88" y1="128" x2="112" y2="128" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
                </g>
              ))}

              <polygon points="80,710 350,710 150,1310 80,1310" fill="#FFFFFF" opacity="0.06" />
              <rect x="0" y="1290" width="1080" height="630" fill="#0B111C" stroke={INK} strokeWidth="5" />
              <rect x="60" y="1272" width="960" height="36" fill="#334155" stroke={INK} strokeWidth="4" />
            </svg>
          </div>
        )}

        {/* CUT 4 (1085..1460): Dynamic downstairs two-shot — Peggy walks right beside Steve placing hand near his shoulder */}
        {cut === 4 && (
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
              <polygon points="0,420 1080,680 1080,1380 0,1380" fill="#0F2C4C" opacity="0.48" />
              <rect x="0" y="1380" width="1080" height="540" fill="#1E293B" />

              <rect x="690" y="575" width="320" height="795" rx="90" fill="#082F49" stroke="#38BDF8" strokeWidth="10" opacity="0.7" />

              <ellipse cx="315" cy="1465" rx="135" ry="20" fill="#020617" opacity="0.6" />
              <ellipse cx={675 - sideStep * 75} cy="1465" rx="145" ry="22" fill="#020617" opacity="0.6" />

              <g transform="translate(155 710) scale(1.12)">
                <ComicSteve />
              </g>
              <g transform={`translate(${530 - sideStep * 75} 668) scale(1.15)`}>
                <ComicPeggyLegs stride={sideStride} />
                <ComicPeggyTorso rimColor="#38BDF8" />
                <ComicArm variant="ssr" d={`M 56 238 L ${22 - sideStep * 35} ${310 - sideStep * 50} L ${36 - sideStep * 72} ${385 - sideStep * 135}`} />
                <ComicArm variant="ssr" d="M 244 238 L 270 330 L 252 414" />
                <ComicHand cx={36 - sideStep * 72} cy={385 - sideStep * 135} />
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
