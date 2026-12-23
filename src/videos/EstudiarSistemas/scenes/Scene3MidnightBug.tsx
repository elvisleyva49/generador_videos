import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {StatBadge} from '../../../shared/StatBadge';
import {CamilaArm, CamilaDefs, CamilaHand, CamilaHead, CamilaScope, CamilaTorso} from '../components/Camila';
import {SceneAtmosphere} from '../components/SceneAtmosphere';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.midnightBug;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const Scene3MidnightBug: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..588):
  // 0-210: "Pasarás madrugadas enteras persiguiendo un error invisible," -> Camila resting tired head/rubbing eyes at 2 AM desk!
  // 210-350: "pero cuando al fin corre sin fallos," -> spots bug, snaps forward and hits Enter -> screen lights bright green!
  // 350-588: "esa sensación no se compara con nada." -> throws both arms up celebrating in joy!
  const enterHit = clamp01((frame - 210) / 30);
  const solvedBeat = clamp01((frame - 245) / 28);
  const victoryArms = clamp01((frame - 340) / 38);

  const clockMinutes = Math.round(
    interpolate(frame, [0, 240], [0, 155], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const totalMins = 0 * 60 + 15 + clockMinutes;
  const hh = String(Math.floor(totalMins / 60) % 24).padStart(2, '0');
  const mm = String(totalMins % 60).padStart(2, '0');
  const pulse = 0.5 + 0.5 * Math.sin(frame / 8);
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CamilaScope>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0E1422'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
          <defs>
            <CamilaDefs />
            <linearGradient id="es3-wall" x1="0" y1="0" x2="0.15" y2="1">
              <stop offset="0%" stopColor="#090D18" />
              <stop offset="60%" stopColor="#1A2236" />
              <stop offset="100%" stopColor="#0B0F1A" />
            </linearGradient>
            <linearGradient id="es3-moonbeam" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="es3-lamp" cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.56" />
              <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="es3-screen-wash" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor={solvedBeat > 0.4 ? '#4ADE80' : '#EF4444'} stopOpacity="0.34" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="es3-desk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9A6444" />
              <stop offset="100%" stopColor="#5C3620" />
            </linearGradient>
          </defs>

          <rect width="1080" height="1920" fill="url(#es3-wall)" />
          {Array.from({length: 8}, (_, idx) => (
            <line key={idx} x1={90 + idx * 130} y1="0" x2={90 + idx * 130} y2="1250" stroke="#FFFFFF" strokeOpacity="0.035" strokeWidth="3" />
          ))}

          {/* Night bedroom window + slanted moonlight shaft */}
          <g transform="translate(80 545)">
            <rect x="-8" y="-8" width="251" height="326" rx="22" fill="#0B1120" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="2" />
            <rect width="235" height="310" rx="18" fill="#060A14" stroke="#334155" strokeWidth="6" />
            <circle cx="172" cy="74" r="24" fill="#FEF3C7" />
            <circle cx="182" cy="68" r="21" fill="#060A14" />
            <circle cx="52" cy="60" r="2.8" fill="#FFFFFF" opacity="0.7" />
            <circle cx="110" cy="112" r="2.2" fill="#FFFFFF" opacity="0.55" />
            <line x1="0" y1="155" x2="235" y2="155" stroke="#334155" strokeWidth="8" />
            <line x1="117" y1="0" x2="117" y2="310" stroke="#334155" strokeWidth="8" />
          </g>
          <polygon points="85,855 315,855 610,1245 140,1245" fill="url(#es3-moonbeam)" />

          {/* Warm bedside desk lamp */}
          <g transform="translate(830 715)">
            <ellipse cx="45" cy="240" rx="290" ry="270" fill="url(#es3-lamp)" />
            <path d="M 10 90 L 95 90 L 75 18 L 30 18 Z" fill="#D97706" />
            <ellipse cx="52" cy="92" rx="34" ry="8" fill="#FEF3C7" />
            <path d="M 52 90 L 82 280 L 42 530" fill="none" stroke="#475569" strokeWidth="14" strokeLinecap="round" />
            <ellipse cx="42" cy="535" rx="54" ry="12" fill="#334155" />
          </g>

          {/* Desk monitor with glass reflection & vibrant code wash */}
          <g transform="translate(455 695)">
            <ellipse cx="220" cy="200" rx="300" ry="220" fill="url(#es3-screen-wash)" />
            <rect x="0" y="0" width="440" height="305" rx="20" fill="#0B1120" stroke={solvedBeat > 0.4 ? '#4ADE80' : '#64748B'} strokeWidth="5" />
            <rect x="16" y="16" width="408" height="273" rx="12" fill="#050811" />
            {[0, 1, 2, 3, 4].map((row) => {
              const isBug = row === 2;
              const y = 58 + row * 38;
              const widths = [180, 260, 290, 210, 150];
              return (
                <g key={row}>
                  {isBug && (
                    <rect
                      x="24"
                      y={y - 16}
                      width="392"
                      height="28"
                      rx="6"
                      fill={
                        solvedBeat > 0.4
                          ? 'rgba(74, 222, 128, 0.22)'
                          : `rgba(239, 68, 68, ${0.24 + pulse * 0.16})`
                      }
                    />
                  )}
                  <rect
                    x="44"
                    y={y - 8}
                    width={widths[row]}
                    height="12"
                    rx="5"
                    fill={isBug ? (solvedBeat > 0.4 ? '#4ADE80' : '#F87171') : '#38BDF8'}
                    opacity={isBug ? 0.95 : 0.52}
                  />
                </g>
              );
            })}
            <rect
              x="32"
              y="228"
              width="376"
              height="42"
              rx="10"
              fill={solvedBeat > 0.4 ? 'rgba(16, 185, 129, 0.25)' : 'rgba(185, 28, 28, 0.28)'}
            />
            <text
              x="220"
              y="256"
              textAnchor="middle"
              fill={solvedBeat > 0.4 ? '#4ADE80' : '#FCA5A5'}
              fontFamily={MONO_FONT}
              fontSize="20"
              fontWeight="800"
            >
              {solvedBeat > 0.4 ? '✓ CORRIENDO SIN FALLOS' : '✗ ERROR OCULTO'}
            </text>
            <polygon points="30,16 145,16 55,289 16,289" fill="#FFFFFF" opacity="0.045" />
            <rect x="195" y="305" width="50" height="82" fill="#334155" />
            <rect x="140" y="380" width="160" height="12" rx="6" fill="#475569" />
          </g>

          {/* Desk with top specular rim */}
          <rect x="0" y="1250" width="1080" height="670" fill="#101420" />
          <rect x="60" y="1240" width="960" height="36" rx="10" fill="url(#es3-desk)" stroke="#FDBA74" strokeOpacity="0.18" strokeWidth="2" />

          {/* Digital alarm clock clear on right-center desk */}
          <g transform="translate(525 1168)">
            <rect width="168" height="72" rx="14" fill="#0B1120" stroke="#475569" strokeWidth="3" />
            <text
              x="84"
              y="48"
              textAnchor="middle"
              fill={solvedBeat > 0.4 ? '#4ADE80' : '#F87171'}
              fontFamily={MONO_FONT}
              fontSize="34"
              fontWeight="800"
            >
              {hh}:{mm}
            </text>
          </g>

          {/* Steaming mug */}
          <g transform="translate(745 1182)">
            <rect width="46" height="58" rx="10" fill="#EA580C" />
            <path d="M 44 14 C 66 14 66 44 44 44" fill="none" stroke="#FB923C" strokeWidth="8" />
            <path d="M 18 -6 Q 10 -24 22 -42" fill="none" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
          </g>

          {/* Camila: hunched tired at 2 AM -> hits Enter -> arms raised celebrating! */}
          <g transform={`translate(175 ${910 - victoryArms * 35})`}>
            <CamilaTorso />
            {victoryArms > 0.3 ? (
              <>
                <CamilaArm d={`M 58 242 Q 10 140 ${24} ${60 - victoryArms * 25}`} />
                <CamilaArm d={`M 242 242 Q 262 140 ${240} ${60 - victoryArms * 25}`} />
                <CamilaHand cx={24} cy={56 - victoryArms * 25} />
                <CamilaHand cx={240} cy={56 - victoryArms * 25} />
              </>
            ) : enterHit > 0.25 ? (
              <>
                <CamilaArm d="M 58 242 Q 40 315 115 330" width={36} />
                <CamilaArm d="M 242 242 Q 305 275 345 240" />
                <CamilaHand cx={350} cy={236} />
              </>
            ) : (
              <>
                <CamilaArm d="M 58 242 Q 25 145 102 95" width={36} />
                <CamilaArm d="M 242 242 Q 255 315 195 335" width={36} />
                <CamilaHand cx={104} cy={92} r={17} />
              </>
            )}
            <CamilaHead
              mood={victoryArms > 0.3 ? 'amazed' : solvedBeat > 0.4 ? 'happy' : 'tired'}
              gazeX={enterHit > 0.2 ? 4 : 0}
              headTilt={enterHit < 0.2 ? 7 : 0}
            />
          </g>
        </svg>
      </div>

      <SceneAtmosphere
        idPrefix="es3-atm"
        glowColor={solvedBeat > 0.4 ? 'rgba(74, 222, 128, 0.24)' : 'rgba(245, 158, 11, 0.18)'}
        beamColor={solvedBeat > 0.4 ? 'rgba(134, 239, 172, 0.24)' : 'rgba(147, 197, 253, 0.2)'}
        particleColor={solvedBeat > 0.4 ? '#BBF7D0' : '#BFDBFE'}
        vignette={0.62}
      />

      <StatBadge
        text={solvedBeat > 0.4 ? '¡Corre sin fallos!' : `${hh}:${mm} · buscando el error`}
        tone={solvedBeat > 0.4 ? 'green' : 'orange'}
        top={1522}
        delay={-4}
        fontSize={46}
      />
      </div>
    </CamilaScope>
  );
};
