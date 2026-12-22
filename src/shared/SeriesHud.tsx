import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const formatTime = (totalSeconds: number): string => {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
};

type Props = {
  readonly label: string;
  readonly dotColor?: string;
  readonly progressGradient?: string;
};

const DEFAULT_GRADIENT =
  'linear-gradient(90deg, #22D3EE 0%, #3B82F6 35%, #FACC15 62%, #FB923C 78%, #F87171 90%, #4ADE80 100%)';

export const SeriesHud: React.FC<Props> = ({
  label,
  dotColor = '#38BDF8',
  progressGradient = DEFAULT_GRADIENT,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const elapsedSeconds = Math.floor(frame / fps);
  const totalSeconds = Math.floor(durationInFrames / fps);
  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dotPulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(frame / 9));

  return (
    <div
      style={{
        position: 'absolute',
        left: 80,
        right: 80,
        bottom: 48,
        zIndex: 70,
        pointerEvents: 'none',
        fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 23,
        fontWeight: 700,
        letterSpacing: 2.4,
        textShadow: '0 2px 14px rgba(0, 0, 0, 0.85)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 14,
        }}
      >
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 11}}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: dotColor,
              boxShadow: `0 0 12px ${dotColor}`,
              opacity: dotPulse,
            }}
          />
          {label}
        </span>
        <span style={{fontVariantNumeric: 'tabular-nums'}}>
          {formatTime(elapsedSeconds)} / {formatTime(totalSeconds)}
        </span>
      </div>
      <div
        style={{
          height: 4,
          borderRadius: 2,
          background: 'rgba(255, 255, 255, 0.16)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            borderRadius: 2,
            background: progressGradient,
            boxShadow: '0 0 12px rgba(255, 255, 255, 0.25)',
          }}
        />
      </div>
    </div>
  );
};
