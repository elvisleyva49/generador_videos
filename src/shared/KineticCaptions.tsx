import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

export type CaptionCue = {
  readonly start: number;
  readonly end: number;
  readonly words: readonly string[];
  /** Global frame at which each word becomes the active (boxed) word. */
  readonly wordFrames?: readonly number[];
  /** When present, the cue is rendered as centred stacked lines (opening hook). */
  readonly lines?: readonly (readonly string[])[];
};

type WordState = 'upcoming' | 'active' | 'spoken';

const CaptionWord: React.FC<{
  readonly word: string;
  readonly state: WordState;
  readonly frame: number;
}> = ({word, state, frame}) => {
  const isActive = state === 'active';
  const shimmer = 1 + Math.sin(frame * 0.16) * 0.018;
  const cornerScale = 1 + Math.sin(frame * 0.22) * 0.12;

  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: isActive ? '3px 13px 5px' : '5px 13px',
        border: isActive ? '2px solid #3B82F6' : '2px solid transparent',
        borderRadius: 3,
        color: '#FFFFFF',
        opacity: state === 'upcoming' ? 0.45 : 1,
        textShadow: isActive
          ? '0 0 26px rgba(147, 197, 253, 0.55), 0 4px 18px rgba(0, 0, 0, 0.85)'
          : '0 4px 18px rgba(0, 0, 0, 0.85), 0 1px 2px rgba(0, 0, 0, 0.9)',
        boxShadow: isActive ? '0 0 26px rgba(59, 130, 246, 0.28)' : 'none',
        scale: isActive ? shimmer : 1,
      }}
    >
      {word}
      {isActive && (
        <>
          {(
            [
              {top: -6, left: -6},
              {top: -6, right: -6},
              {bottom: -6, left: -6},
              {bottom: -6, right: -6},
            ] as const
          ).map((corner, index) => (
            <span
              key={index}
              style={{
                position: 'absolute',
                ...corner,
                width: 9,
                height: 9,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid #3B82F6',
                scale: cornerScale,
                boxShadow: '0 0 8px rgba(255, 255, 255, 0.7)',
              }}
            />
          ))}
        </>
      )}
    </span>
  );
};

const CueView: React.FC<{readonly cue: CaptionCue; readonly frame: number}> = ({
  cue,
  frame,
}) => {
  const {fps} = useVideoConfig();
  const localFrame = frame - cue.start;
  const duration = cue.end - cue.start;
  const progress = Math.min(0.9999, Math.max(0, localFrame / duration));

  let activeIndex = Math.min(
    cue.words.length - 1,
    Math.floor(progress * cue.words.length),
  );
  if (cue.wordFrames) {
    for (let index = 0; index < cue.wordFrames.length; index++) {
      if (frame >= cue.wordFrames[index]) {
        activeIndex = index;
      } else {
        break;
      }
    }
  }

  const enter = cue.lines
    ? 1
    : spring({
        frame: localFrame,
        fps,
        config: {damping: 18, stiffness: 240, mass: 0.6},
      });

  const wordState = (index: number): WordState => {
    if (index < activeIndex) {
      return 'spoken';
    }
    if (index === activeIndex) {
      return 'active';
    }
    return 'upcoming';
  };

  let runningIndex = 0;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        opacity: 1,
        translate: `0px ${(1 - enter) * 20}px`,
        scale: 0.97 + enter * 0.03,
      }}
    >
      {cue.lines ? (
        cue.lines.map((line, lineIndex) => (
          <div
            key={lineIndex}
            style={{
              display: 'flex',
              flexWrap: 'nowrap',
              justifyContent: 'center',
              alignItems: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            {line.map((word) => {
              const index = runningIndex++;
              return (
                <CaptionWord
                  key={`${word}-${index}`}
                  word={word}
                  state={wordState(index)}
                  frame={frame}
                />
              );
            })}
          </div>
        ))
      ) : (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            rowGap: 0,
            columnGap: 0,
            whiteSpace: 'nowrap',
          }}
        >
          {cue.words.map((word, index) => (
            <CaptionWord
              key={`${word}-${index}`}
              word={word}
              state={wordState(index)}
              frame={frame}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const KineticCaptions: React.FC<{readonly cues: readonly CaptionCue[]}> = ({
  cues,
}) => {
  const frame = useCurrentFrame();
  const activeCue = cues.find((cue) => frame >= cue.start && frame < cue.end);

  return (
    <div
      style={{
        position: 'absolute',
        top: '15%',
        left: '7.5%',
        width: '85%',
        display: 'flex',
        justifyContent: 'center',
        zIndex: 80,
        pointerEvents: 'none',
        fontFamily:
          'Inter, "Inter Variable", system-ui, -apple-system, "Segoe UI", sans-serif',
        fontSize: 58,
        fontWeight: 800,
        lineHeight: 1.12,
        letterSpacing: -1.7,
        textAlign: 'center',
      }}
    >
      {activeCue && <CueView cue={activeCue} frame={frame} />}
    </div>
  );
};
