import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {Character} from '../../../shared/Character';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01, seeded} from '../../../shared/anim';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.hook;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (0..596):
  // 0-250: "¿Qué pasaría si no hubiera gravedad por 5 segundos?"
  // 250-414: "Cinco segundos suenan inofensivos," -> pre-alert pulse
  // 414-596: "pero bastan para cambiarlo todo." -> gravity drops 9.8 -> 0.0 & objects lift off
  const preAlert = clamp01((frame - 245) / 28);
  const zeroG = clamp01((frame - 414) / 55);
  const gravityValue = interpolate(frame, [414, 468], [9.8, 0.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const liftY = -zeroG * 56 - Math.sin(frame / 26) * zeroG * 8;
  const charRotate = zeroG * (-4.5 + Math.sin(frame / 21) * 2.5);
  const pulse = 0.5 + 0.5 * Math.sin(frame / 8);
  const cameraShake = zeroG * Math.sin(frame * 2.2) * 5;

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#05050c'}}>
      <BackgroundScene
        variant={zeroG > 0.35 ? 'room' : 'screen'}
        sceneDuration={SCENE_DURATION}
        idPrefix="g1-bg"
        grain={0.15}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          translate: `${cameraShake}px 0px`,
        }}
      >
        {/* Bedroom set + floating props on Beat 3 */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{position: 'absolute', inset: 0}}
        >
          <defs>
            <linearGradient id="g1-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A1630" />
              <stop offset="100%" stopColor="#070712" />
            </linearGradient>
            <linearGradient id="g1-sky" x1="0" y1="0" x2="0.6" y2="1">
              <stop offset="0%" stopColor="#071840" />
              <stop offset="100%" stopColor="#1E295E" />
            </linearGradient>
          </defs>

          {/* Floor */}
          <rect x="0" y="1605" width="1080" height="315" fill="url(#g1-floor)" />
          <line
            x1="0"
            y1="1605"
            x2="1080"
            y2="1605"
            stroke={zeroG > 0.4 ? '#F87171' : '#38BDF8'}
            strokeOpacity={0.25 + zeroG * 0.35}
            strokeWidth="3"
          />

          {/* Window */}
          <g transform="translate(80 610)">
            <rect width="196" height="260" rx="22" fill="#0B1222" stroke="#93C5FD" strokeOpacity="0.22" strokeWidth="3" />
            <rect x="12" y="12" width="172" height="236" rx="14" fill="url(#g1-sky)" />
            <circle cx="126" cy="76" r="32" fill="#FEF3C7" />
            <circle cx="139" cy="68" r="28" fill="#1E295E" />
            <path d="M 12 130 L 184 130 M 98 12 L 98 248" stroke="#0B1222" strokeWidth="8" />
          </g>

          {/* Desk and floating mug / books */}
          <g>
            <rect x="780" y="1250" width="220" height="24" rx="10" fill="#1F2937" />
            <rect x="810" y="1274" width="22" height="331" rx="6" fill="#111827" />
            <rect x="952" y="1274" width="22" height="331" rx="6" fill="#111827" />
          </g>

          {/* Mug lifting off on Beat 3 */}
          <g
            transform={`translate(812 ${1196 - zeroG * 125}) rotate(${-zeroG * 24 + Math.sin(frame / 19) * zeroG * 8})`}
          >
            <rect x="0" y="0" width="44" height="54" rx="10" fill="#F97316" />
            <path d="M 42 14 C 66 14 66 42 42 42" fill="none" stroke="#FB923C" strokeWidth="8" />
            <ellipse cx="22" cy="4" rx="20" ry="6" fill="#431407" />
          </g>

          {/* Books lifting off on Beat 3 */}
          <g transform={`translate(914 ${1186 - zeroG * 205}) rotate(${zeroG * 22})`}>
            <rect x="0" y="0" width="84" height="20" rx="5" fill="#38BDF8" />
            <rect x="8" y="22" width="76" height="20" rx="5" fill="#FACC15" transform={`translate(0 ${zeroG * 14})`} />
            <rect x="4" y="44" width="80" height="20" rx="5" fill="#F87171" transform={`translate(0 ${zeroG * 26})`} />
          </g>

          {/* Upward zero-G dust/particles appearing when gravity drops */}
          {zeroG > 0.05 &&
            Array.from({length: 14}, (_, index) => {
              const x = 110 + seeded(index * 4.1) * 860;
              const y = 1580 - ((frame * 3.2 + seeded(index * 7.3) * 900) % 960);
              return (
                <g key={index} opacity={zeroG * 0.65}>
                  <line x1={x} y1={y} x2={x} y2={y + 34} stroke="#FCA5A5" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx={x} cy={y} r="4" fill="#FECACA" />
                </g>
              );
            })}
        </svg>

        {/* Gravity Telemetry Board */}
        <div
          style={{
            position: 'absolute',
            top: 540,
            left: 220,
            right: 220,
            height: 184,
            borderRadius: 28,
            background:
              zeroG > 0.35
                ? 'linear-gradient(180deg, #210B14 0%, #10070D 100%)'
                : 'linear-gradient(180deg, #0B192E 0%, #07101E 100%)',
            border: `2.5px solid ${
              zeroG > 0.35
                ? `rgba(248, 113, 113, ${0.55 + pulse * 0.35})`
                : preAlert > 0.35
                  ? 'rgba(250, 204, 21, 0.55)'
                  : 'rgba(56, 189, 248, 0.45)'
            }`,
            boxShadow:
              zeroG > 0.35
                ? '0 24px 64px rgba(0, 0, 0, 0.6), 0 0 54px rgba(239, 68, 68, 0.45)'
                : '0 24px 64px rgba(0, 0, 0, 0.55), 0 0 42px rgba(56, 189, 248, 0.22)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 6,
            zIndex: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              width: '88%',
              justifyContent: 'space-between',
              fontFamily: MONO_FONT,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 3,
              color:
                zeroG > 0.35
                  ? '#FCA5A5'
                  : preAlert > 0.35
                    ? '#FDE047'
                    : '#BAE6FD',
            }}
          >
            <span>{zeroG > 0.35 ? 'ALERTA · GRAVEDAD CERO' : 'GRAVEDAD TERRESTRE'}</span>
            <span>00:00</span>
          </div>
          <div
            style={{
              fontFamily: MONO_FONT,
              fontSize: 94,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: -3,
              color: zeroG > 0.35 ? '#F87171' : '#38BDF8',
              textShadow:
                zeroG > 0.35
                  ? '0 0 34px rgba(248, 113, 113, 0.75)'
                  : '0 0 28px rgba(56, 189, 248, 0.55)',
            }}
          >
            {gravityValue.toFixed(1)} m/s²
          </div>
        </div>

        {/* Character lifting off when gravity hits 0.0 */}
        <div
          style={{
            position: 'absolute',
            left: 160,
            top: 724 + liftY,
            width: 760,
            height: 999,
            rotate: `${charRotate + Math.sin(frame / 44) * 0.5}deg`,
            zIndex: 10,
          }}
        >
          <Character
            idPrefix="g1-char"
            expression={zeroG > 0.35 ? 'hallucinating' : 'neutral'}
            darkCircles={0}
            xrayMode="none"
            gaze="up"
          />
        </div>
      </div>

      <StatBadge
        text={zeroG > 0.35 ? '0.0 m/s² · gravedad cero' : '9.8 m/s² · todo en reposo'}
        tone={zeroG > 0.35 ? 'red' : 'yellow'}
        top={1522}
        delay={-12}
        fontSize={46}
      />
    </div>
  );
};
