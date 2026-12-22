import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {StatBadge} from '../../../shared/StatBadge';
import {CamilaHead, CamilaTorso} from '../components/Camila';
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
  const walkX = step === 0 ? interpolate(frame, [0, 241], [-90, 40], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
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
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <linearGradient id="es1-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0284C7" />
                <stop offset="60%" stopColor="#7DD3FC" />
                <stop offset="100%" stopColor="#FEF3C7" />
              </linearGradient>
            </defs>
            <rect width="1080" height="1320" fill="url(#es1-sky)" />
            <circle cx="850" cy="610" r="64" fill="#FEF08A" />
            {/* University brick building */}
            <rect x="130" y="640" width="820" height="680" rx="18" fill="#7C2D12" />
            <polygon points="90,640 540,515 990,640" fill="#431407" />
            <rect x="430" y="990" width="220" height="330" rx="16" fill="#0F172A" />
            {/* Campus arches & windows */}
            {[200, 320, 700, 820].map((wx, i) => (
              <rect key={i} x={wx} y="750" width="70" height="130" rx="12" fill="#BAE6FD" opacity="0.82" />
            ))}
            {/* Green campus trees & walkway */}
            <circle cx="110" cy="1120" r="110" fill="#15803D" />
            <circle cx="970" cy="1100" r="120" fill="#16A34A" />
            <rect x="0" y="1320" width="1080" height="600" fill="#334155" />
            <polygon points="360,1320 720,1320 960,1920 120,1920" fill="#475569" />

            {/* Camila walking toward entrance with mustard backpack */}
            <g transform={`translate(${390 + walkX} ${885 + walkBob})`}>
              {/* Mustard backpack behind shoulders */}
              <rect x="42" y="196" width="216" height="230" rx="36" fill="#D97706" />
              <CamilaTorso backpack />
              {/* Swinging walking arms */}
              <path d={`M 58 242 Q 25 340 ${38 - walkBob * 2} 430`} fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              <path d={`M 242 242 Q 275 340 ${262 + walkBob * 2} 430`} fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              <circle cx={38 - walkBob * 2} cy="436" r="18" fill="#F0BA92" />
              <circle cx={262 + walkBob * 2} cy="436" r="18" fill="#F0BA92" />
              <CamilaHead mood="curious" gazeX={2} />
            </g>
          </svg>
        </div>
      )}

      {/* BEAT 1 (241..425): Indoor computer lab — Camila playing/testing game controller & PC */}
      {step === 1 && (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <rect width="1080" height="1920" fill="#1E293B" />
            <rect x="0" y="1380" width="1080" height="540" fill="#0F172A" />
            <rect x="60" y="1365" width="960" height="36" rx="10" fill="#7C4D32" />

            {/* Desktop monitor showing pixel/arcade game world */}
            <g transform="translate(520 790)">
              <rect width="460" height="330" rx="22" fill="#0B1120" stroke="#38BDF8" strokeWidth="6" />
              <rect x="18" y="18" width="424" height="294" rx="12" fill="#172554" />
              {/* Game character jumping over blocks */}
              <rect x="52" y="246" width="356" height="44" fill="#16A34A" />
              <rect x="130" y="190" width="46" height="46" rx="8" fill="#FACC15" transform={`translate(0 ${joyBob * 1.4})`} />
              <circle cx="290" cy="145" r="24" fill="#F87171" />
              <circle cx="345" cy="115" r="18" fill="#38BDF8" />
              <rect x="200" y="330" width="60" height="145" fill="#334155" />
              <rect x="145" y="470" width="170" height="12" rx="6" fill="#475569" />
            </g>

            {/* Camila holding game controller leaning toward monitor */}
            <g transform="translate(155 880)">
              <CamilaTorso />
              <path d="M 58 242 Q 120 350 245 365" fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              <path d="M 242 242 Q 290 325 320 355" fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              {/* Gamepad controller in hands */}
              <rect x="235" y="338" width="110" height="54" rx="22" fill="#0F172A" stroke="#CBD5E1" strokeWidth="4" />
              <circle cx="265" cy="365" r="9" fill="#38BDF8" />
              <circle cx="315" cy="365" r="9" fill="#4ADE80" />
              <CamilaHead mood="happy" gazeX={5} headTilt={4} />
            </g>
          </svg>
        </div>
      )}

      {/* BEAT 2 (425..664): Campus overlook terrace — Camila lifts phone & sees the connected digital world! */}
      {step === 2 && (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <linearGradient id="es1-city-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F2942" />
                <stop offset="55%" stopColor="#1D4ED8" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
            <rect width="1080" height="1360" fill="url(#es1-city-sky)" />
            {[
              {x: 60, w: 120, h: 420},
              {x: 205, w: 110, h: 520},
              {x: 750, w: 115, h: 480},
              {x: 890, w: 125, h: 390},
            ].map((b, i) => (
              <rect key={i} x={b.x} y={1360 - b.h} width={b.w} height={b.h} rx="10" fill="#0B1324" />
            ))}
            <rect x="0" y="1360" width="1080" height="560" fill="#0F172A" />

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
                d="M 255 840 Q 540 690 805 880"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="4.5"
                strokeDasharray="10 10"
                strokeDashoffset={frame * 1.9}
              />
            </g>

            {/* Camila holding up her glowing smartphone & smiling amazed */}
            <g transform="translate(390 875)">
              <CamilaTorso />
              <path d="M 58 242 Q 40 340 65 445" fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              <path d={`M 242 242 Q 305 265 ${340} ${205 - worldGlow * 25}`} fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              <rect
                x="320"
                y={135 - worldGlow * 25}
                width="48"
                height="78"
                rx="10"
                fill="#0F172A"
                stroke="#38BDF8"
                strokeWidth="4"
              />
              <circle cx="344" cy={174 - worldGlow * 25} r={14 + Math.sin(frame / 8) * 3} fill="#38BDF8" opacity="0.55" />
              <CamilaHead mood="amazed" gazeX={4} gazeY={-2} />
            </g>
          </svg>
        </div>
      )}

      <StatBadge
        text={step === 2 ? 'Ves el mundo distinto' : step === 1 ? '¿Solo juegos y PC?' : 'Primer día en sistemas'}
        tone={step === 2 ? 'green' : 'yellow'}
        top={1522}
        delay={-12}
        fontSize={46}
      />
    </div>
  );
};
