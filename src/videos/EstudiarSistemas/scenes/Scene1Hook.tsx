import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {StatBadge} from '../../../shared/StatBadge';
import {CamilaArm, CamilaDefs, CamilaHand, CamilaHead, CamilaScope, CamilaTorso} from '../components/Camila';
import {SceneAtmosphere} from '../components/SceneAtmosphere';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.hook;

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (0..664):
  // 0-241: "¿Qué pasaría si decides estudiar Ingeniería de Sistemas?" -> Campus entrance, Camila walking in with backpack!
  // 241-425: "El primer día entras pensando en videojuegos o computadoras," -> Cuts into indoor lab: Camila holding game controller & looking at PC!
  // 425-664: "y sales viendo el mundo de otra forma." -> Cuts back out to campus terrace: Camila raises phone & city network lights up around!
  const step = frame >= 425 ? 2 : frame >= 241 ? 1 : 0;

  const walkBob = step === 0 ? Math.sin(frame * 0.25) * 9 : 0;
  const walkX =
    step === 0
      ? interpolate(frame, [0, 241], [-90, 40], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;
  const joyBob = step === 1 ? Math.sin(frame * 0.35) * 8 : 0;
  const worldGlow = clamp01((frame - 430) / 48);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#1E3A5F'}}>
      {/* BEAT 0 (0..241): Sunny university campus entrance — Camila walking in */}
      {step === 0 && (
        <CamilaScope>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <CamilaDefs />
              <linearGradient id="es1-sky" x1="0.1" y1="0" x2="0.4" y2="1">
                <stop offset="0%" stopColor="#0369A1" />
                <stop offset="48%" stopColor="#38BDF8" />
                <stop offset="82%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#FEF3C7" />
              </linearGradient>
              <radialGradient id="es1-sun-halo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.88" />
                <stop offset="45%" stopColor="#FDE047" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="es1-brick" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#9A3412" />
                <stop offset="55%" stopColor="#7C2D12" />
                <stop offset="100%" stopColor="#451A03" />
              </linearGradient>
              <linearGradient id="es1-roof" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#572410" />
                <stop offset="100%" stopColor="#2A0E05" />
              </linearGradient>
              <linearGradient id="es1-glass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E0F2FE" />
                <stop offset="65%" stopColor="#7DD3FC" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
              <linearGradient id="es1-lawn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id="es1-walk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#64748B" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <radialGradient id="es1-tree" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#4ADE80" />
                <stop offset="55%" stopColor="#16A34A" />
                <stop offset="100%" stopColor="#14532D" />
              </radialGradient>
            </defs>

            <rect width="1080" height="1340" fill="url(#es1-sky)" />
            <circle cx="850" cy="605" r="220" fill="url(#es1-sun-halo)" />
            <circle cx="850" cy="605" r="60" fill="#FEF9C3" />

            {/* Soft distant clouds */}
            <g opacity="0.55">
              <ellipse cx="210" cy="540" rx="115" ry="32" fill="#FFFFFF" />
              <ellipse cx="265" cy="524" rx="75" ry="34" fill="#FFFFFF" />
            </g>

            {/* Layered university brick building with pediment, trim, and glass reflections */}
            <rect x="130" y="640" width="820" height="680" rx="16" fill="url(#es1-brick)" stroke="#FDBA74" strokeOpacity="0.16" strokeWidth="3" />
            <rect x="130" y="965" width="820" height="18" fill="#451A03" opacity="0.5" />
            <polygon points="84,645 540,510 996,645" fill="url(#es1-roof)" stroke="#FDE68A" strokeOpacity="0.15" strokeWidth="3" />
            {/* Main shadowed arch entrance */}
            <rect x="415" y="975" width="250" height="345" rx="22" fill="#1E1B2E" stroke="#FDBA74" strokeOpacity="0.22" strokeWidth="4" />
            <rect x="435" y="995" width="210" height="325" rx="16" fill="#090D18" />

            {[200, 316, 694, 810].map((wx, i) => (
              <g key={i}>
                <rect x={wx} y="745" width="74" height="138" rx="14" fill="url(#es1-glass)" stroke="#1E293B" strokeWidth="5" />
                <line x1={wx + 14} y1="762" x2={wx + 58} y2="808" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
              </g>
            ))}

            {/* Volumetric trees + ground & walkway with soft cast shadow */}
            <rect x="0" y="1320" width="1080" height="600" fill="url(#es1-lawn)" />
            <polygon points="355,1320 725,1320 970,1920 110,1920" fill="url(#es1-walk)" />
            <ellipse cx={540 + walkX} cy="1420" rx="170" ry="30" fill="#020617" opacity="0.48" />
            <circle cx="110" cy="1115" r="118" fill="url(#es1-tree)" />
            <circle cx="970" cy="1095" r="126" fill="url(#es1-tree)" />

            {/* Camila walking toward campus with shaded backpack */}
            <g transform={`translate(${390 + walkX} ${885 + walkBob})`}>
              <CamilaTorso backpack />
              <CamilaArm d={`M 58 242 Q 25 340 ${38 - walkBob * 2} 430`} />
              <CamilaArm d={`M 242 242 Q 275 340 ${262 + walkBob * 2} 430`} />
              <CamilaHand cx={38 - walkBob * 2} cy={436} />
              <CamilaHand cx={262 + walkBob * 2} cy={436} />
              <CamilaHead mood="curious" gazeX={2} />
            </g>
          </svg>
        </div>
        </CamilaScope>
      )}

      {/* BEAT 1 (241..425): Indoor computer lab — Camila holding game controller & playing */}
      {step === 1 && (
        <CamilaScope>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <CamilaDefs />
              <linearGradient id="es1-lab-wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="65%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0B1120" />
              </linearGradient>
              <radialGradient id="es1-pc-glow" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="es1-desk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9A6444" />
                <stop offset="100%" stopColor="#5C3620" />
              </linearGradient>
            </defs>

            <rect width="1080" height="1920" fill="url(#es1-lab-wall)" />
            {/* Subtle architectural wall ribs */}
            {Array.from({length: 8}, (_, i) => (
              <line key={i} x1={90 + i * 130} y1="0" x2={90 + i * 130} y2="1380" stroke="#FFFFFF" strokeOpacity="0.035" strokeWidth="3" />
            ))}
            <rect x="0" y="1380" width="1080" height="540" fill="#070B14" />
            <rect x="60" y="1365" width="960" height="38" rx="10" fill="url(#es1-desk)" stroke="#FDBA74" strokeOpacity="0.18" strokeWidth="2" />

            {/* Desktop monitor casting cyan ambient glow */}
            <g transform="translate(520 790)">
              <ellipse cx="230" cy="175" rx="310" ry="260" fill="url(#es1-pc-glow)" />
              <rect width="460" height="330" rx="22" fill="#090F1D" stroke="#38BDF8" strokeWidth="5" />
              <rect x="18" y="18" width="424" height="294" rx="12" fill="#172554" />
              <rect x="52" y="246" width="356" height="44" fill="#15803D" />
              <rect x="130" y="190" width="46" height="46" rx="8" fill="#FACC15" transform={`translate(0 ${joyBob * 1.4})`} />
              <circle cx="290" cy="145" r="24" fill="#F87171" />
              <circle cx="345" cy="115" r="18" fill="#38BDF8" />
              {/* Diagonal glass sheen */}
              <polygon points="36,18 165,18 65,312 18,312" fill="#FFFFFF" opacity="0.05" />
              <rect x="200" y="330" width="60" height="145" fill="#334155" />
              <rect x="145" y="470" width="170" height="12" rx="6" fill="#475569" />
            </g>

            {/* Camila holding gamepad controller leaning toward monitor */}
            <g transform="translate(155 880)">
              <CamilaTorso />
              <CamilaArm d="M 58 242 Q 120 350 245 365" />
              <CamilaArm d="M 242 242 Q 290 325 320 355" />
              <rect x="235" y="338" width="110" height="54" rx="22" fill="#0F172A" stroke="#CBD5E1" strokeWidth="4" />
              <circle cx="265" cy="365" r="9" fill="#38BDF8" />
              <circle cx="315" cy="365" r="9" fill="#4ADE80" />
              <CamilaHand cx={238} cy={365} r={15} />
              <CamilaHand cx={336} cy={365} r={15} />
              <CamilaHead mood="happy" gazeX={5} headTilt={4} />
            </g>
          </svg>
        </div>
        </CamilaScope>
      )}

      {/* BEAT 2 (425..664): Campus overlook terrace — Camila lifts phone & sees the connected digital world! */}
      {step === 2 && (
        <CamilaScope>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <CamilaDefs />
              <linearGradient id="es1-city-sky" x1="0" y1="0" x2="0.2" y2="1">
                <stop offset="0%" stopColor="#08162B" />
                <stop offset="52%" stopColor="#1D4ED8" />
                <stop offset="86%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#FEF08A" />
              </linearGradient>
              <linearGradient id="es1-tower" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#090F1D" />
              </linearGradient>
            </defs>

            <rect width="1080" height="1360" fill="url(#es1-city-sky)" />
            {[
              {x: 60, w: 120, h: 420},
              {x: 205, w: 110, h: 520},
              {x: 750, w: 115, h: 480},
              {x: 890, w: 125, h: 390},
            ].map((b, i) => (
              <g key={i} transform={`translate(${b.x} ${1360 - b.h})`}>
                <rect width={b.w} height={b.h} rx="10" fill="url(#es1-tower)" stroke="#93C5FD" strokeOpacity="0.16" strokeWidth="2" />
                {[0, 1, 2, 3].map((r) => (
                  <rect key={r} x="18" y={28 + r * 62} width={b.w - 36} height="16" rx="4" fill="#FDE68A" opacity={0.18 + worldGlow * 0.48} />
                ))}
              </g>
            ))}
            <rect x="0" y="1360" width="1080" height="560" fill="#0B1220" />
            <ellipse cx="540" cy="1385" rx="220" ry="30" fill="#020617" opacity="0.55" />

            {/* Living golden & cyan connection arcs flying across real buildings */}
            <g opacity={worldGlow}>
              <path
                d="M 120 940 Q 540 620 950 960"
                fill="none"
                stroke="#FDE047"
                strokeWidth="5"
                strokeDasharray="12 10"
                strokeDashoffset={-frame * 2.1}
              />
              <path
                d="M 260 840 Q 540 660 810 880"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="5"
                strokeDasharray="10 10"
                strokeDashoffset={frame * 1.9}
              />
            </g>

            {/* Camila holding smartphone up, delighted */}
            <g transform="translate(390 885)">
              <CamilaTorso />
              <CamilaArm d="M 58 242 Q 40 340 72 440" />
              <CamilaArm d="M 242 242 Q 312 220 315 150" />
              <CamilaHand cx={72} cy={444} r={17} />
              <rect x="288" y="92" width="54" height="90" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
              <circle cx="315" cy="138" r="14" fill="#38BDF8" opacity={0.4 + worldGlow * 0.6} />
              <CamilaHead mood="amazed" gazeX={3} gazeY={-1} />
            </g>
          </svg>
        </div>
        </CamilaScope>
      )}

      <SceneAtmosphere
        idPrefix="es1-atm"
        glowColor={step === 1 ? 'rgba(56, 189, 248, 0.22)' : 'rgba(253, 224, 71, 0.2)'}
        beamColor={step === 1 ? 'rgba(125, 211, 252, 0.26)' : 'rgba(254, 240, 138, 0.3)'}
        particleColor={step === 1 ? '#BAE6FD' : '#FEF3C7'}
        vignette={step === 1 ? 0.62 : 0.45}
      />

      <StatBadge
        text={
          step === 2
            ? 'Ves el mundo distinto'
            : step === 1
              ? '¿Solo juegos y PC?'
              : 'Primer día en sistemas'
        }
        tone={step === 2 ? 'green' : 'yellow'}
        top={1522}
        delay={-4}
        fontSize={46}
      />
    </div>
  );
};
