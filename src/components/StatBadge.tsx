import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export type BadgeTone = 'yellow' | 'orange' | 'green' | 'red';

const TONE_COLORS: Record<BadgeTone, string> = {
  yellow: '#FACC15',
  orange: '#FB923C',
  green: '#4ADE80',
  red: '#F87171',
};

const TONE_GLOWS: Record<BadgeTone, string> = {
  yellow: 'rgba(250, 204, 21, 0.30)',
  orange: 'rgba(251, 146, 60, 0.32)',
  green: 'rgba(74, 222, 128, 0.30)',
  red: 'rgba(248, 113, 113, 0.34)',
};

type Props = {
  readonly text: string;
  readonly tone: BadgeTone;
  /** Y position of the badge in the 1080x1920 frame. */
  readonly top: number;
  /** Frames to wait before the spring entrance. Use a negative value to be visible at frame 0. */
  readonly delay?: number;
  readonly fontSize?: number;
  /** Scene-local frame at which the badge starts existing. Hidden before this frame. */
  readonly startAt?: number;
};

export const StatBadge: React.FC<Props> = ({
  text,
  tone,
  top,
  delay = 8,
  fontSize = 46,
  startAt = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const local = frame - startAt;
  const entrance = spring({
    frame: local - delay,
    fps,
    config: {
      damping: 13,
      stiffness: 170,
      mass: 0.72,
    },
  });

  if (local < 0) {
    return null;
  }

  const color = TONE_COLORS[tone];
  const glow = TONE_GLOWS[tone];
  const float = Math.sin(local / 36 + top * 0.01) * 6;
  const tilt = Math.sin(local / 58 + 1.2) * 0.65 + (1 - Math.min(1, entrance)) * -3;
  const dotPulse = 0.5 + 0.5 * Math.sin(local / 9);

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 80,
        right: 80,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 30,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          maxWidth: 920,
          padding: '24px 42px 26px 34px',
          borderRadius: 24,
          background: 'rgba(18, 20, 26, 0.88)',
          border: `1.5px solid ${color}55`,
          boxShadow: `0 22px 60px rgba(0, 0, 0, 0.55), 0 0 42px ${glow}, inset 0 1px 0 rgba(255, 255, 255, 0.10)`,
          opacity: interpolate(entrance, [0, 0.3], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          scale: 0.62 + 0.38 * entrance,
          rotate: `${tilt}deg`,
          translate: `0px ${float}px`,
          transformOrigin: '50% 50%',
        }}
      >
        <span
          style={{
            position: 'relative',
            display: 'inline-flex',
            width: 18,
            height: 18,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              position: 'absolute',
              inset: -8 - 6 * dotPulse,
              borderRadius: '50%',
              border: `2px solid ${color}`,
              opacity: 0.75 - dotPulse * 0.55,
              scale: 1 + dotPulse * 0.5,
            }}
          />
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: color,
              boxShadow: `0 0 18px ${color}`,
            }}
          />
        </span>
        <span
          style={{
            fontFamily:
              'Inter, "Inter Variable", system-ui, -apple-system, "Segoe UI", sans-serif',
            fontSize,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: -1.2,
            color,
            whiteSpace: 'nowrap',
            textShadow: `0 0 24px ${glow}`,
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
