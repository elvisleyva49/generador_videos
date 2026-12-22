import {interpolate, useCurrentFrame} from 'remotion';
import {BackgroundScene} from '../../../shared/BackgroundScene';
import {Character} from '../../../shared/Character';
import {StatBadge} from '../../../shared/StatBadge';
import {clamp01, seeded} from '../../../shared/anim';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.impact;
const MONO_FONT =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace';
const SEISMIC_X = Array.from({length: 92}, (_, index) => 80 + index * 10);

export const Scene5Impact: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..762):
  // 0-234: "Segundo cinco: la gravedad vuelve de golpe." -> 9.8 m/s² slam back
  // 234-397: "Todo lo que subió cae al mismo tiempo." -> rapid vertical drop
  // 397-492: "Los edificios ceden," -> skyline cracks & tilts
  // 492-594: "el agua vuelve en megatsunamis" -> giant wave rises & crashes
  // 594-762: "y el suelo tiembla." -> strong seismic shake & waveform
  const gravitySnap = clamp01((frame - 70) / 36);
  const fallProgress = clamp01((frame - 220) / 115);
  const buildingsCrack = clamp01((frame - 395) / 55);
  const tsunamiWave = clamp01((frame - 488) / 80);
  const quakeBeat = clamp01((frame - 588) / 40);

  const charY = interpolate(fallProgress, [0, 1], [630, 860], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const impactJolt =
    fallProgress > 0.85 && fallProgress < 1
      ? Math.sin(frame * 3.1) * 14
      : quakeBeat * Math.sin(frame * 2.8) * 11;

  const seismicAmp = 6 + buildingsCrack * 10 + quakeBeat * 24;
  const seismicPath = SEISMIC_X.map((x, index) => {
    const spike =
      Math.sin(x * 0.09 + frame * 0.48) * seismicAmp * 0.6 +
      Math.sin(x * 0.21 - frame * 0.65) * seismicAmp * 0.4;
    return `${index === 0 ? 'M' : 'L'} ${x} ${(1468 + spike).toFixed(1)}`;
  }).join(' ');

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0c0508'}}>
      <BackgroundScene variant="room" sceneDuration={SCENE_DURATION} idPrefix="g5-bg" grain={0.17} />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          translate: `${impactJolt}px ${Math.abs(impactJolt) * 0.4}px`,
        }}
      >
        {/* Header */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            right: 80,
            top: 540,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: MONO_FONT,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 2.4,
            color: '#FECACA',
            zIndex: 25,
          }}
        >
          <span>
            {quakeBeat > 0.3
              ? 'TERREMOTO · REBOTE CORTICAL'
              : tsunamiWave > 0.3
                ? 'MEGATSUNAMI GLOBAL'
                : buildingsCrack > 0.3
                  ? 'COLAPSO ESTRUCTURAL'
                  : 'RETORNO BRUSCO · 9.8 m/s²'}
          </span>
          <span style={{color: '#F87171'}}>00:05</span>
        </div>

        {/* City skyline, downward force streaks, tsunami & seismic wave */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{position: 'absolute', inset: 0, zIndex: 8}}
        >
          <defs>
            <linearGradient id="g5-tsunami" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#0284C7" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#0C4A6E" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* Giant downward gravity arrows (Beat 1: 70+) */}
          {gravitySnap > 0.02 &&
            [210, 540, 870].map((x, index) => {
              const dropY = 630 + ((frame * 11 + index * 140) % 440);
              return (
                <g key={index} opacity={gravitySnap * (1 - fallProgress * 0.55)}>
                  <line x1={x} y1={dropY} x2={x} y2={dropY + 110} stroke="#F87171" strokeWidth="6" strokeLinecap="round" />
                  <path
                    d={`M ${x - 20} ${dropY + 86} L ${x} ${dropY + 114} L ${x + 20} ${dropY + 86}`}
                    fill="none"
                    stroke="#FCA5A5"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}

          {/* Falling debris streaks (Beat 2: 220+) */}
          {fallProgress > 0.02 &&
            Array.from({length: 12}, (_, index) => {
              const x = 110 + seeded(index * 4.7) * 860;
              const y = 580 + ((frame * 16 + seeded(index * 7.1) * 700) % 720);
              return (
                <line
                  key={index}
                  x1={x}
                  y1={y}
                  x2={x}
                  y2={y + 85}
                  stroke="#FDBA74"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity={0.4 + fallProgress * 0.4}
                />
              );
            })}

          {/* City skyline ("Los edificios ceden", Beat 3: 395+) */}
          <g transform="translate(0 1180)">
            {[
              {x: 90, w: 96, h: 240, tilt: -5},
              {x: 205, w: 112, h: 300, tilt: 6},
              {x: 340, w: 88, h: 210, tilt: -4},
              {x: 648, w: 105, h: 280, tilt: -7},
              {x: 774, w: 118, h: 250, tilt: 5},
              {x: 908, w: 82, h: 195, tilt: -6},
            ].map((b, index) => (
              <g
                key={index}
                transform={`translate(${b.x} ${260 - b.h + buildingsCrack * 26}) rotate(${b.tilt * buildingsCrack} ${b.w / 2} ${b.h})`}
              >
                <rect
                  width={b.w}
                  height={b.h}
                  rx="6"
                  fill="#111827"
                  stroke="#F87171"
                  strokeOpacity={0.2 + buildingsCrack * 0.45}
                  strokeWidth="2.5"
                />
                {buildingsCrack > 0.2 && (
                  <path
                    d={`M ${b.w * 0.3} 20 L ${b.w * 0.55} ${b.h * 0.42} L ${b.w * 0.36} ${b.h * 0.72}`}
                    fill="none"
                    stroke="#F87171"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    opacity={buildingsCrack * 0.9}
                  />
                )}
              </g>
            ))}
          </g>

          {/* Megatsunami wave crashing in ("el agua vuelve en megatsunamis", Beat 4: 488+) */}
          {tsunamiWave > 0.02 && (
            <path
              d={`M ${1080 - tsunamiWave * 740} 1438 Q ${1020 - tsunamiWave * 560} 1040 ${820 - tsunamiWave * 410} 1185 Q ${700 - tsunamiWave * 330} 1270 ${560 - tsunamiWave * 280} 1438 L 1080 1438 Z`}
              fill="url(#g5-tsunami)"
              opacity={0.78 * tsunamiWave}
            />
          )}

          {/* Ground + seismic graph ("y el suelo tiembla", Beat 5: 588+) */}
          <rect x="0" y="1438" width="1080" height="482" fill="#0A060C" />
          <line x1="0" y1="1438" x2="1080" y2="1438" stroke="#F87171" strokeOpacity="0.65" strokeWidth="4" />
          <path
            d={seismicPath}
            fill="none"
            stroke="#F87171"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity={0.45 + quakeBeat * 0.55}
          />
        </svg>

        {/* Character plummeting down on Beat 2 */}
        <div
          style={{
            position: 'absolute',
            left: 260,
            top: charY,
            width: 560,
            height: 736,
            rotate: `${(1 - fallProgress) * -12}deg`,
            zIndex: 10,
          }}
        >
          <Character
            idPrefix="g5-char"
            expression="hallucinating"
            darkCircles={0.8}
            xrayMode="none"
            gaze="center"
          />
        </div>
      </div>

      <StatBadge text="00:05 · impacto global" tone="red" top={1522} delay={-4} fontSize={46} />
    </div>
  );
};
