import {useId} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {
  ComicArm,
  ComicHand,
  ComicPeggyHead,
  ComicPeggyLegs,
  ComicPeggyTorso,
  ComicShield,
  EnergyCube,
  HeroDefs,
  HeroScope,
} from '../components/Heroes';
import {SceneAtmosphere} from '../components/SceneAtmosphere';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.convoy;
const INK = '#090D16';

export const Scene5Convoy: React.FC = () => {
  const frame = useCurrentFrame();
  const gid = `cc5-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  // 3 rapid action cuts under forest rain synced to narration (local 0..1030):
  // Cut 0 (0..465): "Esa noche, bajo la lluvia del bosque, el convoy blindado avanzaba con el cubo oculto a toda velocidad."
  //   -> Wide rain-soaked forest highway: armored convoy truck roaring fast with glowing cyan Energy Cube visible in bay!
  // Cut 1 (465..655): "De entre los árboles, ella saltó frente a los faros,"
  //   -> Dramatic low-angle mid-air leap from pine canopy straight into blinding twin headlight beams!
  // Cut 2 (655..1030): "clavó el escudo en el capó y detuvo el camión en seco para recuperar esa energía."
  //   -> Explosive cel-shaded comic starburst impact: boots anchored on wet asphalt, clean shield crushing truck hood & stopping convoy dead!
  const cut = frame >= 655 ? 2 : frame >= 465 ? 1 : 0;

  const truckAdvance = interpolate(frame, [0, 465], [900, 145], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const leapProgress = clamp01((frame - 465) / 175);
  const impactBeat = clamp01((frame - 660) / 40);
  const recoverLean = clamp01((frame - 825) / 90);
  const impactShake =
    cut === 2 && frame < 785
      ? Math.sin(frame * 3.3) * (1 - clamp01((frame - 680) / 105)) * 16
      : 0;
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1.01, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Animated slanted comic rain streaks
  const rainDrops = Array.from({length: 18}, (_, idx) => {
    const x = ((idx * 97 + frame * 18) % 1240) - 80;
    const y = ((idx * 163 + frame * 44) % 2100) - 100;
    return {x, y};
  });

  return (
    <HeroScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#050C17'}}>
        {/* CUT 0 (0..445): Rain-swept forest highway — armored convoy truck roaring fast */}
        {cut === 0 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <linearGradient id={`${gid}-sky0`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#030712" />
                  <stop offset="100%" stopColor="#13253E" />
                </linearGradient>
                <radialGradient id={`${gid}-beam0`} cx="100%" cy="50%" r="100%">
                  <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1260" fill={`url(#${gid}-sky0)`} />
              <rect x="0" y="1190" width="1080" height="75" fill="#064E3B" />
              {[95, 310, 680, 935].map((tx, i) => (
                <g key={i} transform={`translate(${tx} 755)`}>
                  <rect x="-18" y="210" width="36" height="240" fill="#451A03" stroke={INK} strokeWidth="3.5" />
                  <polygon points="0,35 -95,215 95,215" fill="#064E3B" stroke={INK} strokeWidth="4" />
                  <polygon points="0,95 -110,255 110,255" fill="#047857" stroke={INK} strokeWidth="4" />
                </g>
              ))}
              <rect x="0" y="1260" width="1080" height="660" fill="#1E293B" />
              <line x1="0" y1="1385" x2="1080" y2="1385" stroke="#FDE047" strokeWidth="6" strokeDasharray="38 28" />

              {/* Armored truck rushing leftward carrying glowing Energy Cube */}
              <g transform={`translate(${truckAdvance} 985)`}>
                <ellipse cx="320" cy="395" rx="340" ry="26" fill="#020617" opacity="0.65" />
                <polygon points="0,245 -350,155 -350,355 0,295" fill={`url(#${gid}-beam0)`} />
                <rect x="190" y="35" width="440" height="295" rx="14" fill="#334155" stroke={INK} strokeWidth="5" />
                {/* Open slatted side slit revealing cyan glow of hidden Energy Cube */}
                <rect x="260" y="95" width="220" height="145" fill="#0B1324" stroke={INK} strokeWidth="4" />
                <EnergyCube x={335} y={132} size={68} />
                <rect x="28" y="105" width="175" height="225" rx="14" fill="#475569" stroke={INK} strokeWidth="5" />
                <rect x="52" y="132" width="108" height="64" fill="#090D16" stroke={INK} strokeWidth="3.5" />
                <circle cx="10" cy="252" r="15" fill="#FEF08A" />
                {[115, 395, 535].map((wx, idx) => (
                  <circle key={idx} cx={wx} cy="342" r="54" fill="#0F172A" stroke="#64748B" strokeWidth="8" />
                ))}
              </g>

              {/* Slanted comic rain streaks */}
              <g stroke="#BAE6FD" strokeWidth="3" strokeOpacity="0.45" strokeLinecap="round">
                {rainDrops.map((d, i) => (
                  <line key={i} x1={d.x} y1={d.y} x2={d.x - 18} y2={d.y + 42} />
                ))}
              </g>
            </svg>
          </div>
        )}

        {/* CUT 1 (445..645): Dramatic mid-air leap from tree canopy straight into headlights */}
        {cut === 1 && (
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <radialGradient id={`${gid}-glare`} cx="85%" cy="72%" r="75%">
                  <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.88" />
                  <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#090D16" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1920" fill="#060D1A" />
              <rect width="1080" height="1920" fill={`url(#${gid}-glare)`} />
              {/* Diagonal comic speed lines slashing behind leap */}
              <g stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="5">
                {[0, 1, 2, 3, 4].map((ln) => (
                  <line key={ln} x1="60" y1={520 + ln * 150} x2="960" y2={760 + ln * 150} />
                ))}
              </g>

              {/* Peggy diving mid-air toward lower right headlights */}
              <g transform={`translate(${145 + leapProgress * 195} ${480 + leapProgress * 225}) rotate(${14 - leapProgress * 8} 150 320) scale(1.18)`}>
                <ComicPeggyLegs heroSuit stride={28} />
                <ComicPeggyTorso heroSuit rimColor="#FEF08A" />
                <ComicArm variant="navy" d="M 46 234 L 15 170 L 35 120" />
                <ComicArm variant="navy" d="M 254 234 L 325 270 L 345 250" />
                <ComicShield cx={335} cy={258} r={104} />
                <ComicPeggyHead mood="fierce" rimColor="#FEF08A" gazeX={4} />
              </g>

              {/* Rain streaks */}
              <g stroke="#E0F2FE" strokeWidth="3.5" strokeOpacity="0.5" strokeLinecap="round">
                {rainDrops.map((d, i) => (
                  <line key={i} x1={d.x} y1={d.y} x2={d.x - 20} y2={d.y + 46} />
                ))}
              </g>
            </svg>
          </div>
        )}

        {/* CUT 2 (645..1056): Comic impact starburst — boots planted on asphalt, shield slams truck hood! */}
        {cut === 2 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `scale(${zoom}) translate(${impactShake}px, 0px)`,
              transformOrigin: 'center center',
            }}
          >
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
              <defs>
                <HeroDefs />
                <radialGradient id={`${gid}-spark`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                  <stop offset="45%" stopColor="#FACC15" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="1080" height="1260" fill="#071121" />
              <rect x="0" y="1190" width="1080" height="75" fill="#064E3B" />
              {[110, 930].map((tx, i) => (
                <g key={i} transform={`translate(${tx} 755)`}>
                  <rect x="-18" y="210" width="36" height="240" fill="#451A03" stroke={INK} strokeWidth="3.5" />
                  <polygon points="0,35 -95,215 95,215" fill="#064E3B" stroke={INK} strokeWidth="4" />
                  <polygon points="0,95 -110,255 110,255" fill="#047857" stroke={INK} strokeWidth="4" />
                </g>
              ))}
              <rect x="0" y="1260" width="1080" height="660" fill="#1E293B" />
              <line x1="0" y1="1385" x2="1080" y2="1385" stroke="#FDE047" strokeWidth="6" strokeDasharray="38 28" />

              {/* Halted tilting armored truck */}
              <g transform={`translate(475 985) rotate(${frame < 780 ? -4 : 0} 80 320)`}>
                <ellipse cx="320" cy="395" rx="340" ry="26" fill="#020617" opacity="0.68" />
                <rect x="190" y="35" width="440" height="295" rx="14" fill="#334155" stroke={INK} strokeWidth="5" />
                <rect x="28" y="105" width="175" height="225" rx="14" fill="#475569" stroke={INK} strokeWidth="5" />
                <rect x="52" y="132" width="108" height="64" fill="#090D16" stroke={INK} strokeWidth="3.5" />
                <circle cx="10" cy="252" r="14" fill="#FEF08A" />
                {[115, 395, 535].map((wx, idx) => (
                  <circle key={idx} cx={wx} cy="342" r="54" fill="#0F172A" stroke="#64748B" strokeWidth="8" />
                ))}
              </g>

              {/* Captain Peggy anchored boots-first into wet asphalt slamming clean shield against hood, then turning toward recovered cube */}
              <ellipse cx="315" cy="1445" rx="140" ry="22" fill="#020617" opacity="0.65" />
              <g transform={`translate(${155 + recoverLean * 12} ${668 + recoverLean * 10}) scale(1.08)`}>
                <ComicPeggyLegs heroSuit stride={24 - recoverLean * 10} />
                <ComicPeggyTorso heroSuit rimColor="#FEF08A" />
                <ComicArm variant="navy" d={`M 46 234 L 18 330 L ${42 + recoverLean * 28} ${426 - recoverLean * 30}`} />
                <ComicHand cx={42 + recoverLean * 28} cy={430 - recoverLean * 30} gloved />
                <ComicArm variant="navy" d="M 254 234 L 315 285 L 330 330" />
                <ComicShield cx={322} cy={340} r={100} />
                <ComicPeggyHead mood="fierce" rimColor="#FEF08A" gazeX={4} headTilt={recoverLean * 4} />
              </g>

              {/* Comic starburst right where shield strikes the truck hood */}
              <circle cx="508" cy="1075" r={70 + impactBeat * 175} fill={`url(#${gid}-spark)`} opacity={1 - impactBeat * 0.4} />
              <polygon
                points="508,935 538,1025 633,985 568,1065 658,1135 548,1125 513,1220 478,1125 378,1145 453,1070 393,995 483,1025"
                fill="#FEF08A"
                stroke={INK}
                strokeWidth="4.5"
                opacity={frame < 840 ? 0.92 : 0.35}
              />
              {frame >= 825 && <EnergyCube x={395} y={1315 - recoverLean * 18} size={58} />}

              <g stroke="#BAE6FD" strokeWidth="3" strokeOpacity="0.45" strokeLinecap="round">
                {rainDrops.map((d, i) => (
                  <line key={i} x1={d.x} y1={d.y} x2={d.x - 18} y2={d.y + 42} />
                ))}
              </g>
            </svg>
          </div>
        )}

        <SceneAtmosphere
          glowColor={cut === 2 ? 'rgba(250, 204, 21, 0.25)' : 'rgba(56, 189, 248, 0.2)'}
          beamColor="rgba(254, 240, 138, 0.2)"
          particleColor="#FEF3C7"
          vignette={0.56}
        />
      </div>
    </HeroScope>
  );
};
