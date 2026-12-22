import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

type Cue = {
  readonly start: number;
  readonly end: number;
  readonly words: readonly string[];
  /** Global frame at which each word becomes the active (boxed) word. */
  readonly wordFrames?: readonly number[];
  /** When present, the cue is rendered as centred stacked lines (opening hook). */
  readonly lines?: readonly (readonly string[])[];
};

/**
 * Narration script, split into 3-5 word kinetic blocks.
 * Timings are synced to the real voice-over in public/voz.wav (70.183 s,
 * 60 fps): every cue starts on its first spoken word and `wordFrames` holds
 * the exact frame at which the selection box moves to each word.
 * The opening hook is laid out as three 3-word lines so the complete,
 * exact question is already readable at frame 0 while the selection box
 * travels through every word.
 */
export const CAPTION_CUES: readonly Cue[] = [
  {
    start: 0,
    end: 310,
    words: ['¿Qué', 'pasaría', 'si', 'dejaras', 'de', 'dormir', 'durante', '72', 'horas?'],
    wordFrames: [0, 5, 37, 53, 84, 91, 116, 151, 217],
    lines: [
      ['¿Qué', 'pasaría', 'si'],
      ['dejaras', 'de', 'dormir'],
      ['durante', '72', 'horas?'],
    ],
  },
  {
    start: 310,
    end: 378,
    words: ['Tu', 'cuerpo', 'empieza', 'a'],
    wordFrames: [310, 313, 335, 364],
  },
  {
    start: 378,
    end: 493,
    words: ['cobrar', 'la', 'factura.'],
    wordFrames: [378, 397, 409],
  },

  {
    start: 493,
    end: 610,
    words: ['Primeras', '24', 'horas:'],
    wordFrames: [493, 514, 547],
  },
  {
    start: 610,
    end: 719,
    words: ['tu', 'cerebro', 'está', 'cansado,'],
    wordFrames: [610, 614, 641, 654],
  },
  {
    start: 719,
    end: 774,
    words: ['pero', 'todavía', 'puede'],
    wordFrames: [719, 726, 752],
  },
  {
    start: 774,
    end: 884,
    words: ['mantenerse', 'en', 'pie.'],
    wordFrames: [774, 811, 818],
  },
  {
    start: 884,
    end: 973,
    words: ['El', 'cortisol', 'sube'],
    wordFrames: [884, 889, 913],
  },
  {
    start: 973,
    end: 1026,
    words: ['y', 'aparece', 'la', 'niebla'],
    wordFrames: [973, 974, 996, 1007],
  },
  {
    start: 1026,
    end: 1169,
    words: ['mental:', 'tu', 'atención'],
    wordFrames: [1026, 1112, 1116],
  },
  {
    start: 1169,
    end: 1296,
    words: ['ya', 'no', 'es', 'la', 'misma.'],
    wordFrames: [1169, 1183, 1199, 1210, 1217],
  },

  {
    start: 1296,
    end: 1395,
    words: ['A', 'las', '48', 'horas,'],
    wordFrames: [1296, 1301, 1307, 1344],
  },
  {
    start: 1395,
    end: 1444,
    words: ['tu', 'cuerpo', 'empieza'],
    wordFrames: [1395, 1399, 1412],
  },
  {
    start: 1444,
    end: 1603,
    words: ['a', 'desconectarse', 'sin', 'avisar.'],
    wordFrames: [1444, 1454, 1502, 1518],
  },
  {
    start: 1603,
    end: 1715,
    words: ['Llegan', 'los', 'micro-sueños:'],
    wordFrames: [1603, 1616, 1627],
  },
  {
    start: 1715,
    end: 1770,
    words: ['tres', 'segundos', 'en', 'los'],
    wordFrames: [1715, 1722, 1752, 1765],
  },
  {
    start: 1770,
    end: 1894,
    words: ['que', 'tu', 'cerebro', 'se', 'apaga.'],
    wordFrames: [1770, 1776, 1783, 1807, 1818],
  },
  {
    start: 1894,
    end: 1992,
    words: ['Parpadeas', 'y', 'pierdes'],
    wordFrames: [1894, 1970, 1973],
  },
  {
    start: 1992,
    end: 2147,
    words: ['recuerdos', 'que', 'ni', 'recuerdas.'],
    wordFrames: [1992, 2036, 2050, 2056],
  },

  {
    start: 2147,
    end: 2255,
    words: ['A', 'las', '72', 'horas,'],
    wordFrames: [2147, 2153, 2158, 2198],
  },
  {
    start: 2255,
    end: 2309,
    words: ['la', 'realidad', 'empieza'],
    wordFrames: [2255, 2258, 2281],
  },
  {
    start: 2309,
    end: 2448,
    words: ['a', 'romperse', 'en', 'tu', 'cabeza.'],
    wordFrames: [2309, 2323, 2359, 2365, 2370],
  },
  {
    start: 2448,
    end: 2558,
    words: ['Ves', 'sombras', 'que', 'se', 'mueven,'],
    wordFrames: [2448, 2453, 2477, 2486, 2494],
  },
  {
    start: 2558,
    end: 2692,
    words: ['oyes', 'ruidos', 'que', 'no', 'están.'],
    wordFrames: [2558, 2573, 2591, 2604, 2611],
  },
  {
    start: 2692,
    end: 2753,
    words: ['Tu', 'cerebro', 'confunde'],
    wordFrames: [2692, 2695, 2717],
  },
  {
    start: 2753,
    end: 2924,
    words: ['lo', 'real', 'con', 'lo', 'imaginado.'],
    wordFrames: [2753, 2764, 2788, 2821, 2833],
  },

  {
    start: 2924,
    end: 2965,
    words: ['Pero', 'el', 'peligro'],
    wordFrames: [2924, 2930, 2939],
  },
  {
    start: 2965,
    end: 3078,
    words: ['no', 'es', 'solo', 'mental.'],
    wordFrames: [2965, 2977, 2988, 3000],
  },
  {
    start: 3078,
    end: 3204,
    words: ['Tu', 'corazón', 'late', 'acelerado'],
    wordFrames: [3078, 3082, 3100, 3134],
  },
  {
    start: 3204,
    end: 3289,
    words: ['y', 'el', 'cortisol', 'inunda'],
    wordFrames: [3204, 3206, 3212, 3241],
  },
  {
    start: 3289,
    end: 3440,
    words: ['cada', 'rincón', 'de', 'tu', 'sangre.'],
    wordFrames: [3289, 3310, 3343, 3352, 3359],
  },
  {
    start: 3440,
    end: 3592,
    words: ['El', 'cuerpo', 'cobra', 'caro.'],
    wordFrames: [3440, 3445, 3498, 3511],
  },

  {
    start: 3592,
    end: 3716,
    words: ['Entonces,', 'por', 'fin,'],
    wordFrames: [3592, 3649, 3654],
  },
  {
    start: 3716,
    end: 3875,
    words: ['apagas', 'la', 'luz', 'y', 'duermes.'],
    wordFrames: [3716, 3740, 3748, 3788, 3792],
  },
  {
    start: 3875,
    end: 3934,
    words: ['Las', 'ondas', 'del', 'sueño'],
    wordFrames: [3875, 3881, 3900, 3911],
  },
  {
    start: 3934,
    end: 4076,
    words: ['profundo', 'limpian', 'tu', 'cerebro.'],
    wordFrames: [3934, 3960, 3988, 3997],
  },
  {
    start: 4076,
    end: 4211,
    words: ['Mañana', 'todo', 'vuelve', 'a', 'empezar.'],
    wordFrames: [4076, 4139, 4145, 4175, 4180],
  },
];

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

const CueView: React.FC<{readonly cue: Cue; readonly frame: number}> = ({
  cue,
  frame,
}) => {
  const {fps} = useVideoConfig();
  const localFrame = frame - cue.start;
  const duration = cue.end - cue.start;
  const progress = Math.min(0.9999, Math.max(0, localFrame / duration));
  // When word-level narration timings exist, follow them; otherwise fall back
  // to distributing the cue evenly across its words.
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

  // Every new block lands with a quick spring; no slow fade.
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

export const KineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const activeCue = CAPTION_CUES.find(
    (cue) => frame >= cue.start && frame < cue.end,
  );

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
