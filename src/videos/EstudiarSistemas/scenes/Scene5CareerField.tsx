import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {StatBadge} from '../../../shared/StatBadge';
import {CamilaArm, CamilaDefs, CamilaHand, CamilaHead, CamilaScope, CamilaTorso} from '../components/Camila';
import {SceneAtmosphere} from '../components/SceneAtmosphere';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.careerField;

export const Scene5CareerField: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..560) — real environments switching on every clause!
  // 0-170: "Al egresar puedes crear herramientas desde cero," -> Bright studio sliding UI panels into place
  // 170-285: "blindar sistemas contra ataques" -> Security room blocking red spikes with green shield
  // 285-415: "o construir tecnología trabajando desde tu casa" -> Cozy living-room sofa with laptop & indoor plant
  // 415-560: "o viajando." -> Airport/train window view with mountains, clouds, suitcase & laptop!
  const step = frame >= 415 ? 3 : frame >= 285 ? 2 : frame >= 170 ? 1 : 0;

  const slideUi = Math.sin(frame * 0.25) * 16;
  const shieldPop = clamp01((frame - 175) / 28);
  const cloudX = ((frame - 415) * 1.8) % 360;
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#122238'}}>
      {/* ENV 0 (0..170): Design studio — Camila sliding tool modules into a live interface */}
      {step === 0 && (
        <CamilaScope>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <CamilaDefs />
              <linearGradient id="es5-studio-wall" x1="0" y1="0" x2="0.2" y2="1">
                <stop offset="0%" stopColor="#0F1C2E" />
                <stop offset="65%" stopColor="#1D3554" />
                <stop offset="100%" stopColor="#0A1320" />
              </linearGradient>
              <radialGradient id="es5-ui-glow" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1080" height="1920" fill="url(#es5-studio-wall)" />
            <rect x="0" y="1380" width="1080" height="540" fill="#0A1422" />
            <ellipse cx="695" cy="935" rx="340" ry="440" fill="url(#es5-ui-glow)" />

            <rect x="465" y="560" width="465" height="750" rx="38" fill="#09101E" stroke="#38BDF8" strokeWidth="6" />
            <rect x="505" y="620" width="385" height="145" rx="20" fill="#0284C7" />
            <rect x="505" y="620" width="385" height="44" rx="20" fill="#38BDF8" opacity="0.55" />
            <rect x="505" y="795" width="180" height="175" rx="20" fill="#22C55E" transform={`translate(${slideUi * 0.5} 0)`} />
            <rect x="710" y="795" width="180" height="175" rx="20" fill="#F59E0B" />
            <rect x="505" y="1000" width="385" height="220" rx="20" fill="#1E293B" />
            <polygon points="505,560 660,560 520,1310 465,1310" fill="#FFFFFF" opacity="0.035" />

            <g transform="translate(115 805)">
              <CamilaTorso />
              <CamilaArm d="M 58 242 Q 40 340 65 440" />
              <CamilaArm d={`M 242 242 Q 335 205 ${415 + slideUi} ${175 - slideUi * 0.4}`} />
              <CamilaHand cx={65} cy={444} r={17} />
              <CamilaHand cx={420 + slideUi} cy={172 - slideUi * 0.4} r={19} />
              <CamilaHead mood="happy" gazeX={4} />
            </g>
          </svg>
        </div>
        </CamilaScope>
      )}

      {/* ENV 1 (170..285): Cyber-defense room — shaded shield stopping red strikes */}
      {step === 1 && (
        <CamilaScope>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <CamilaDefs />
              <linearGradient id="es5-cyber-wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#071815" />
                <stop offset="65%" stopColor="#0D2C27" />
                <stop offset="100%" stopColor="#05100E" />
              </linearGradient>
              <radialGradient id="es5-shield-glow" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#4ADE80" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1080" height="1920" fill="url(#es5-cyber-wall)" />
            <rect x="0" y="1380" width="1080" height="540" fill="#04100E" />
            <circle cx="700" cy="840" r="320" fill="url(#es5-shield-glow)" />

            <path d={`M ${990 - (frame % 32) * 6} 825 L ${815 - (frame % 32) * 4} 825`} stroke="#F87171" strokeWidth="12" strokeLinecap="round" />
            <path d={`M ${980 - (frame % 26) * 6} 935 L ${825 - (frame % 26) * 4} 935`} stroke="#EF4444" strokeWidth="10" strokeLinecap="round" />

            <g transform={`translate(540 595) scale(${0.88 + shieldPop * 0.14})`}>
              <path
                d="M 160 40 L 300 100 V 250 C 300 360 235 430 160 465 C 85 430 20 360 20 250 V 100 Z"
                fill="rgba(74, 222, 128, 0.24)"
                stroke="#4ADE80"
                strokeWidth="10"
              />
              <rect x="118" y="210" width="84" height="72" rx="14" fill="#4ADE80" />
              <path d="M 134 210 V 182 C 134 156 186 156 186 182 V 210" fill="none" stroke="#4ADE80" strokeWidth="12" />
            </g>

            <g transform="translate(135 805)">
              <CamilaTorso />
              <CamilaArm d="M 58 242 Q 40 340 65 440" />
              <CamilaArm d="M 242 242 Q 330 235 412 225" width={40} />
              <CamilaHand cx={65} cy={444} r={17} />
              <CamilaHand cx={418} cy={224} r={19} />
              <CamilaHead mood="amazed" gazeX={4} />
            </g>
          </svg>
        </div>
        </CamilaScope>
      )}

      {/* ENV 2 (285..415): Cozy home living room — Camila typing comfortably on sofa */}
      {step === 2 && (
        <CamilaScope>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <CamilaDefs />
              <linearGradient id="es5-home-wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1F1612" />
                <stop offset="65%" stopColor="#382822" />
                <stop offset="100%" stopColor="#1A120E" />
              </linearGradient>
              <linearGradient id="es5-sofa" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14B8A6" />
                <stop offset="55%" stopColor="#0F766E" />
                <stop offset="100%" stopColor="#134E4A" />
              </linearGradient>
            </defs>

            <rect width="1080" height="1920" fill="url(#es5-home-wall)" />
            <rect x="140" y="590" width="240" height="190" rx="14" fill="#1C1411" stroke="#D97706" strokeWidth="6" />
            <circle cx="285" cy="665" r="32" fill="#FDE68A" />
            <path d="M 155 765 L 225 685 L 285 745 L 365 705 L 365 765 Z" fill="#15803D" />

            <rect x="810" y="1140" width="84" height="96" rx="14" fill="#B45309" />
            <path d="M 852 1140 Q 795 1035 820 975" fill="none" stroke="#16A34A" strokeWidth="26" strokeLinecap="round" />
            <path d="M 852 1140 Q 915 1025 895 965" fill="none" stroke="#22C55E" strokeWidth="24" strokeLinecap="round" />

            <rect x="115" y="1095" width="660" height="295" rx="44" fill="url(#es5-sofa)" stroke="#5EEAD4" strokeOpacity="0.18" strokeWidth="2" />
            <rect x="95" y="1205" width="700" height="185" rx="34" fill="#115E59" />
            <rect x="0" y="1390" width="1080" height="530" fill="#16100D" />

            <g transform="translate(275 805)">
              <CamilaTorso />
              <CamilaArm d={`M 58 242 Q 60 355 115 ${425 + Math.sin(frame * 1.2) * 6}`} width={36} />
              <CamilaArm d={`M 242 242 Q 250 355 195 ${425 - Math.sin(frame * 1.2) * 6}`} width={36} />
              <CamilaHead mood="happy" gazeY={2} />
            </g>

            <polygon points="365,1155 595,1155 612,1265 348,1265" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
            <circle cx="480" cy="1210" r="12" fill="#38BDF8" opacity="0.88" />
            <rect x="335" y="1265" width="290" height="10" rx="5" fill="#64748B" />
          </svg>
        </div>
        </CamilaScope>
      )}

      {/* ENV 3 (415..560): Traveling by train/plane — shaded panoramic window + suitcase + laptop */}
      {step === 3 && (
        <CamilaScope>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <CamilaDefs />
              <linearGradient id="es5-travel-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0284C7" />
                <stop offset="70%" stopColor="#7DD3FC" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
              <linearGradient id="es5-mtn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14B8A6" />
                <stop offset="100%" stopColor="#0F524E" />
              </linearGradient>
            </defs>

            <rect width="1080" height="1920" fill="#182234" />
            <g transform="translate(80 540)">
              <rect width="920" height="630" rx="44" fill="url(#es5-travel-sky)" stroke="#475569" strokeWidth="14" />
              <path d="M 0 510 L 210 310 L 380 460 L 620 260 L 920 490 L 920 630 L 0 630 Z" fill="url(#es5-mtn)" />
              <g transform={`translate(${120 + cloudX} 130)`} opacity="0.9">
                <ellipse cx="60" cy="24" rx="64" ry="26" fill="#FFFFFF" />
                <ellipse cx="115" cy="18" rx="46" ry="30" fill="#FFFFFF" />
              </g>
              <polygon points="60,0 260,0 90,630 0,630" fill="#FFFFFF" opacity="0.06" />
            </g>

            <rect x="0" y="1310" width="1080" height="610" fill="#0B1120" />
            <rect x="80" y="1295" width="920" height="32" rx="10" fill="#B45309" stroke="#FDE68A" strokeOpacity="0.2" strokeWidth="2" />
            <rect x="780" y="1135" width="150" height="160" rx="22" fill="#D97706" />
            <rect x="820" y="1085" width="70" height="50" rx="10" fill="none" stroke="#CBD5E1" strokeWidth="10" />

            <g transform="translate(215 805)">
              <CamilaTorso />
              <CamilaArm d="M 58 242 Q 40 340 65 440" />
              <CamilaArm d={`M 242 242 Q 305 370 365 ${460 + Math.sin(frame * 1.1) * 6}`} />
              <CamilaHand cx={65} cy={444} r={17} />
              <CamilaHand cx={370} cy={464 + Math.sin(frame * 1.1) * 6} r={18} />
              <CamilaHead mood="happy" gazeX={3} />
            </g>
            <polygon points="540,1155 730,1155 745,1295 525,1295" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
            <circle cx="635" cy="1222" r="11" fill="#38BDF8" opacity="0.88" />
            <rect x="512" y="1290" width="246" height="8" rx="4" fill="#64748B" />
          </svg>
        </div>
        </CamilaScope>
      )}

      <SceneAtmosphere
        idPrefix="es5-atm"
        glowColor={step === 1 ? 'rgba(74, 222, 128, 0.2)' : 'rgba(125, 211, 252, 0.2)'}
        beamColor={step === 2 ? 'rgba(253, 230, 138, 0.2)' : 'rgba(186, 230, 253, 0.22)'}
        particleColor={step === 1 ? '#BBF7D0' : '#E0F2FE'}
        vignette={0.52}
      />

      <StatBadge
        text={
          step === 3
            ? 'Trabaja viajando por el mundo'
            : step === 2
              ? 'Trabaja desde tu casa'
              : step === 1
                ? 'Blinda sistemas contra ataques'
                : 'Crea herramientas desde cero'
        }
        tone="green"
        top={1522}
        delay={-4}
        fontSize={42}
      />
    </div>
  );
};
