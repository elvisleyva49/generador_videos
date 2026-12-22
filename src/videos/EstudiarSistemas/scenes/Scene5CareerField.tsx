import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {CamilaHead, CamilaTorso} from '../components/Camila';
import {StatBadge} from '../../../shared/StatBadge';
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
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <rect width="1080" height="1920" fill="#182C46" />
            <rect x="0" y="1380" width="1080" height="540" fill="#0F1C2E" />
            <rect x="465" y="560" width="465" height="750" rx="38" fill="#0B1324" stroke="#38BDF8" strokeWidth="6" />
            <rect x="505" y="620" width="385" height="145" rx="20" fill="#38BDF8" />
            <rect x="505" y="795" width="180" height="175" rx="20" fill="#4ADE80" transform={`translate(${slideUi * 0.5} 0)`} />
            <rect x="710" y="795" width="180" height="175" rx="20" fill="#FACC15" />
            <rect x="505" y="1000" width="385" height="220" rx="20" fill="#1E293B" />
            <g transform="translate(115 805)">
              <CamilaTorso />
              <path d={`M 242 242 Q 335 205 ${415 + slideUi} ${175 - slideUi * 0.4}`} fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              <circle cx={420 + slideUi} cy={172 - slideUi * 0.4} r="19" fill="#F0BA92" />
              <CamilaHead mood="happy" gazeX={4} />
            </g>
          </svg>
        </div>
      )}

      {/* ENV 1 (170..285): Cyber-defense room — Camila raising shield blocking incoming red threat */}
      {step === 1 && (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <rect width="1080" height="1920" fill="#0B2320" />
            <rect x="0" y="1380" width="1080" height="540" fill="#071715" />
            <path d={`M ${990 - (frame % 32) * 6} 825 L ${815 - (frame % 32) * 4} 825`} stroke="#F87171" strokeWidth="12" strokeLinecap="round" />
            <path d={`M ${980 - (frame % 26) * 6} 935 L ${825 - (frame % 26) * 4} 935`} stroke="#EF4444" strokeWidth="10" strokeLinecap="round" />
            <g transform={`translate(540 595) scale(${0.88 + shieldPop * 0.14})`}>
              <path
                d="M 160 40 L 300 100 V 250 C 300 360 235 430 160 465 C 85 430 20 360 20 250 V 100 Z"
                fill="rgba(74, 222, 128, 0.22)"
                stroke="#4ADE80"
                strokeWidth="10"
              />
              <rect x="118" y="210" width="84" height="72" rx="14" fill="#4ADE80" />
              <path d="M 134 210 V 182 C 134 156 186 156 186 182 V 210" fill="none" stroke="#4ADE80" strokeWidth="12" />
            </g>
            <g transform="translate(135 805)">
              <CamilaTorso />
              <path d="M 242 242 Q 330 235 412 225" fill="none" stroke="#365314" strokeWidth="40" strokeLinecap="round" />
              <circle cx="418" cy="224" r="19" fill="#F0BA92" />
              <CamilaHead mood="amazed" gazeX={4} />
            </g>
          </svg>
        </div>
      )}

      {/* ENV 2 (285..415): Cozy home living room — Camila typing comfortably on sofa */}
      {step === 2 && (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <rect width="1080" height="1920" fill="#2E221D" />
            {/* Warm living room picture frame & indoor monstera plant */}
            <rect x="140" y="590" width="240" height="190" rx="14" fill="#1C1411" stroke="#D97706" strokeWidth="6" />
            <circle cx="285" cy="665" r="32" fill="#FDE68A" />
            <path d="M 155 765 L 225 685 L 285 745 L 365 705 L 365 765 Z" fill="#15803D" />
            {/* Plant */}
            <rect x="810" y="1140" width="84" height="96" rx="14" fill="#B45309" />
            <path d="M 852 1140 Q 795 1035 820 975" fill="none" stroke="#16A34A" strokeWidth="26" strokeLinecap="round" />
            <path d="M 852 1140 Q 915 1025 895 965" fill="none" stroke="#22C55E" strokeWidth="24" strokeLinecap="round" />
            {/* Cozy sofa */}
            <rect x="115" y="1095" width="660" height="295" rx="44" fill="#0F766E" />
            <rect x="95" y="1205" width="700" height="185" rx="34" fill="#115E59" />
            <rect x="0" y="1390" width="1080" height="530" fill="#1A1310" />
            {/* Camila on sofa with laptop */}
            <g transform="translate(275 805)">
              <CamilaTorso />
              <path d={`M 58 242 Q 60 355 ${115} ${425 + Math.sin(frame * 1.2) * 6}`} fill="none" stroke="#365314" strokeWidth="36" strokeLinecap="round" />
              <path d={`M 242 242 Q 250 355 ${195} ${425 - Math.sin(frame * 1.2) * 6}`} fill="none" stroke="#365314" strokeWidth="36" strokeLinecap="round" />
              <CamilaHead mood="happy" gazeY={2} />
            </g>
            {/* Open laptop in her lap */}
            <polygon points="365,1155 595,1155 612,1265 348,1265" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
            <circle cx="480" cy="1210" r="12" fill="#38BDF8" opacity="0.85" />
            <rect x="335" y="1265" width="290" height="10" rx="5" fill="#64748B" />
          </svg>
        </div>
      )}

      {/* ENV 3 (415..560): Traveling by train/plane — scenic mountain sky window + suitcase + laptop */}
      {step === 3 && (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <linearGradient id="es5-travel-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0284C7" />
                <stop offset="70%" stopColor="#7DD3FC" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
            </defs>
            <rect width="1080" height="1920" fill="#1E293B" />
            {/* Panoramic window showing mountains & moving clouds */}
            <g transform="translate(80 540)">
              <rect width="920" height="630" rx="44" fill="url(#es5-travel-sky)" stroke="#475569" strokeWidth="14" />
              <path d="M 0 510 L 210 310 L 380 460 L 620 260 L 920 490 L 920 630 L 0 630 Z" fill="#0F766E" />
              <g transform={`translate(${120 + cloudX} 130)`} opacity="0.9">
                <ellipse cx="60" cy="24" rx="64" ry="26" fill="#FFFFFF" />
                <ellipse cx="115" cy="18" rx="46" ry="30" fill="#FFFFFF" />
              </g>
            </g>
            {/* Cabin table & travel suitcase */}
            <rect x="0" y="1310" width="1080" height="610" fill="#0F172A" />
            <rect x="80" y="1295" width="920" height="32" rx="10" fill="#B45309" />
            <rect x="780" y="1135" width="150" height="160" rx="22" fill="#D97706" />
            <rect x="820" y="1085" width="70" height="50" rx="10" fill="none" stroke="#CBD5E1" strokeWidth="10" />
            <g transform="translate(215 805)">
              <CamilaTorso />
              <path d={`M 242 242 Q 305 370 365 ${460 + Math.sin(frame * 1.1) * 6}`} fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              <circle cx="370" cy={464 + Math.sin(frame * 1.1) * 6} r="18" fill="#F0BA92" />
              <CamilaHead mood="happy" gazeX={3} />
            </g>
            <polygon points="540,1155 730,1155 745,1295 525,1295" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
            <circle cx="635" cy="1222" r="11" fill="#38BDF8" opacity="0.85" />
            <rect x="512" y="1290" width="246" height="8" rx="4" fill="#64748B" />
          </svg>
        </div>
      )}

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
