import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {CamilaHead, CamilaTorso} from '../components/Camila';
import {StatBadge} from '../../../shared/StatBadge';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.worldInside;

export const Scene4WorldInside: React.FC = () => {
  const frame = useCurrentFrame();

  // Beats synced to narration (local 0..502) — real places & tech-mediated actions switching on each beat!
  // 0-165: "Empiezas a entender qué pasa en segundos cada vez que" -> walking downtown street looking at phone
  // 165-255: "pagas con el celular," -> Coffee shop counter: taps phone on payment terminal -> green checkmark + steam!
  // 255-335: "pides un auto" -> Street curb: taps ride-share app on phone, GPS route connects to approaching car!
  // 335-502: "o hablas con alguien en otro país." -> Natural videocall split: Camila at night holding phone talking to friend in sunny daytime holding phone!
  const step = frame >= 335 ? 3 : frame >= 255 ? 2 : frame >= 165 ? 1 : 0;

  const walkBob = Math.sin(frame * 0.26) * 8;
  const tapSignal = clamp01((frame - 178) / 24);
  const rideTap = clamp01((frame - 258) / 14);
  const carX = interpolate(frame, [255, 312], [960, 560], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const waveHand = Math.sin(frame * 0.32) * 14;
  const zoom = interpolate(frame, [0, SCENE_DURATION], [1, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#1E1B3A'}}>
      {/* BEAT 0 (0..165): Sunset city sidewalk walking with phone */}
      {step === 0 && (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <linearGradient id="es4-sun" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E1B4B" />
                <stop offset="55%" stopColor="#7C2D56" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
            </defs>
            <rect width="1080" height="1280" fill="url(#es4-sun)" />
            <rect x="65" y="720" width="210" height="560" fill="#0F172A" />
            <rect x="805" y="680" width="220" height="600" fill="#0F172A" />
            <rect x="0" y="1280" width="1080" height="640" fill="#1E293B" />
            {/* Glowing fiber cables under sidewalk */}
            <path
              d="M 0 1440 H 1080"
              stroke="#38BDF8"
              strokeWidth="6"
              strokeDasharray="18 14"
              strokeDashoffset={-frame * 3}
              opacity="0.65"
            />
            <g transform={`translate(${340 + frame * 0.9} ${790 + walkBob})`}>
              <CamilaTorso />
              <path d="M 58 242 Q 40 340 65 445" fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              <path d="M 242 242 Q 295 310 215 330" fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              <rect x="195" y="295" width="44" height="72" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="3.5" />
              <CamilaHead mood="curious" gazeY={3} headTilt={6} />
            </g>
          </svg>
        </div>
      )}

      {/* BEAT 1 (165..255): Inside coffee shop counter — Camila taps phone on payment terminal */}
      {step === 1 && (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <rect width="1080" height="1920" fill="#2A1C16" />
            {/* Warm café wall & menu shelves */}
            <rect x="120" y="540" width="840" height="220" rx="16" fill="#1B110D" />
            <circle cx="240" cy="650" r="34" fill="#FDE68A" opacity="0.7" />
            <circle cx="540" cy="650" r="34" fill="#FDBA74" opacity="0.7" />
            <circle cx="840" cy="650" r="34" fill="#FDE68A" opacity="0.7" />
            {/* Wooden café counter */}
            <rect x="0" y="1280" width="1080" height="640" fill="#140D0A" />
            <rect x="0" y="1250" width="1080" height="40" fill="#9A5E3B" />

            {/* Coffee cup waiting on counter */}
            <rect x="740" y="1145" width="70" height="105" rx="10" fill="#F8FAFC" />
            <rect x="734" y="1135" width="82" height="18" rx="6" fill="#7C2D12" />
            <path d="M 762 1122 Q 752 1098 768 1078" fill="none" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" opacity="0.45" />
            <path d="M 786 1122 Q 778 1102 790 1084" fill="none" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" opacity="0.35" />

            {/* Card / NFC terminal */}
            <g transform="translate(565 1110)">
              <rect width="90" height="140" rx="14" fill="#0F172A" stroke="#475569" strokeWidth="4" />
              <rect x="14" y="16" width="62" height="54" rx="6" fill={tapSignal > 0.3 ? '#16A34A' : '#1E293B'} />
              {tapSignal > 0.3 && (
                <circle
                  cx="45"
                  cy="43"
                  r={18 + ((frame * 2.5) % 45)}
                  fill="none"
                  stroke="#4ADE80"
                  strokeWidth="4"
                  opacity={Math.max(0, 1 - ((frame * 2.5) % 45) / 45)}
                />
              )}
            </g>

            {/* Camila tapping phone onto terminal */}
            <g transform="translate(155 815)">
              <CamilaTorso />
              <path d="M 242 242 Q 335 315 395 340" fill="none" stroke="#365314" strokeWidth="40" strokeLinecap="round" />
              <rect x="378" y="295" width="46" height="74" rx="9" fill="#0F172A" stroke="#4ADE80" strokeWidth="4" />
              <CamilaHead mood="happy" gazeX={4} />
            </g>
          </svg>
        </div>
      )}

      {/* BEAT 2 (255..335): Street curb — Camila taps ride-share app on phone & GPS route guides approaching car */}
      {step === 2 && (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <rect width="1080" height="1280" fill="#1E294B" />
            <rect x="0" y="1280" width="1080" height="640" fill="#1E293B" />
            <line x1="0" y1="1420" x2="1080" y2="1420" stroke="#FACC15" strokeWidth="6" strokeDasharray="36 26" />

            {/* Live GPS route signal connecting Camila's phone to the approaching car */}
            <path
              d={`M 453 925 Q 600 835 ${carX + 190} 1095`}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="6"
              strokeDasharray="14 10"
              strokeDashoffset={-frame * 2.8}
              opacity={0.4 + rideTap * 0.6}
            />

            {/* Camila on sidewalk tapping her smartphone to request the car */}
            <g transform="translate(105 805)">
              <CamilaTorso />
              <path d="M 58 242 Q 40 340 62 440" fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              <path d="M 242 242 Q 302 282 332 232" fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              <circle cx="334" cy="228" r="17" fill="#F0BA92" />
              {/* Smartphone showing active ride map & button */}
              <rect x="318" y="120" width="60" height="104" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
              <rect x="326" y="132" width="44" height="58" rx="6" fill="#172554" />
              <circle cx="348" cy="158" r="8" fill="#FACC15" />
              <rect x="326" y="196" width="44" height="18" rx="5" fill={rideTap > 0.4 ? '#4ADE80' : '#38BDF8'} />
              {rideTap > 0.25 && (
                <circle
                  cx="348"
                  cy="158"
                  r={18 + ((frame * 2.6) % 44)}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="3.5"
                  opacity={Math.max(0, 1 - ((frame * 2.6) % 44) / 44)}
                />
              )}
              <CamilaHead mood="happy" gazeX={4} gazeY={2} headTilt={4} />
            </g>

            {/* GPS pin & incoming car rolling up */}
            <g transform={`translate(${carX} 1185)`}>
              <rect x="0" y="50" width="380" height="115" rx="28" fill="#FACC15" />
              <path d="M 60 50 L 115 -10 H 275 L 330 50 Z" fill="#FDE047" />
              <rect x="115" y="4" width="150" height="40" rx="8" fill="#0F172A" />
              <circle cx="85" cy="165" r="36" fill="#0F172A" stroke="#CBD5E1" strokeWidth="6" />
              <circle cx="295" cy="165" r="36" fill="#0F172A" stroke="#CBD5E1" strokeWidth="6" />
              {/* GPS map pin above car */}
              <path d="M 190 -24 C 170 -52 162 -64 162 -80 A 28 28 0 1 1 218 -80 C 218 -64 210 -52 190 -24 Z" fill="#38BDF8" />
              <circle cx="190" cy="-80" r="10" fill="#0F172A" />
            </g>
          </svg>
        </div>
      )}

      {/* BEAT 3 (335..502): Natural smartphone videocall split — Camila at night & friend in sunny country talking via phones */}
      {step === 3 && (
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            {/* Left half: Night where Camila is */}
            <rect x="0" y="0" width="540" height="1920" fill="#0B1324" />
            <circle cx="135" cy="635" r="32" fill="#FEF3C7" />
            <circle cx="148" cy="627" r="28" fill="#0B1324" />

            {/* Right half: Bright daytime in another country */}
            <rect x="540" y="0" width="540" height="1920" fill="#0284C7" />
            <circle cx="920" cy="635" r="46" fill="#FDE047" />
            <path d="M 540 1320 Q 810 1245 1080 1310 L 1080 1920 L 540 1920 Z" fill="#16A34A" />

            {/* Camila holding smartphone on videocall & waving */}
            <g transform="translate(75 840)">
              <CamilaTorso />
              <path d={`M 58 242 Q 16 175 ${24 + waveHand * 0.6} 115`} fill="none" stroke="#365314" strokeWidth="36" strokeLinecap="round" />
              <circle cx={24 + waveHand * 0.6} cy="110" r="17" fill="#F0BA92" />
              <path d="M 242 242 Q 305 245 335 168" fill="none" stroke="#365314" strokeWidth="38" strokeLinecap="round" />
              <circle cx="337" cy="166" r="17" fill="#F0BA92" />
              {/* Camila's videocall phone */}
              <rect x="322" y="72" width="56" height="98" rx="12" fill="#0F172A" stroke="#4ADE80" strokeWidth="4" />
              <rect x="330" y="84" width="40" height="72" rx="6" fill="#0284C7" />
              <circle cx="350" cy="116" r="12" fill="#EA580C" />
              <circle cx="350" cy="100" r="7" fill="#D2956E" />
              <CamilaHead mood="happy" gazeX={4} />
            </g>

            {/* Friend in sunny country holding his own smartphone on videocall */}
            <g transform="translate(705 840)">
              <rect x="130" y="152" width="40" height="72" rx="16" fill="#D2956E" />
              <path d="M 54 216 C 34 276 28 400 30 500 L 270 500 C 272 400 266 276 246 216 Z" fill="#EA580C" />
              <ellipse cx="150" cy="218" rx="34" ry="12" fill="#FED7AA" />
              <path d={`M 242 242 Q 284 175 ${276 - waveHand * 0.6} 115`} fill="none" stroke="#C2410C" strokeWidth="36" strokeLinecap="round" />
              <circle cx={276 - waveHand * 0.6} cy="110" r="17" fill="#D2956E" />
              <path d="M 58 242 Q -5 245 -35 168" fill="none" stroke="#C2410C" strokeWidth="38" strokeLinecap="round" />
              <circle cx="-37" cy="166" r="17" fill="#D2956E" />
              {/* Friend's videocall phone */}
              <rect x="-78" y="72" width="56" height="98" rx="12" fill="#0F172A" stroke="#4ADE80" strokeWidth="4" />
              <rect x="-70" y="84" width="40" height="72" rx="6" fill="#1E293B" />
              <circle cx="-50" cy="116" r="12" fill="#365314" />
              <circle cx="-50" cy="100" r="7" fill="#F0BA92" />
              <circle cx="150" cy="96" r="62" fill="#D2956E" />
              <path d="M 88 90 C 86 38 114 6 150 6 C 188 6 214 38 212 90 C 188 62 120 62 88 90 Z" fill="#0F172A" />
              <circle cx="118" cy="98" r="7" fill="#0F172A" />
              <circle cx="170" cy="98" r="7" fill="#0F172A" />
              <path d="M 122 134 Q 146 154 170 134" fill="none" stroke="#5B211F" strokeWidth="5" strokeLinecap="round" />
            </g>

            {/* Live encrypted data stream linking phone to phone across time zones */}
            <line
              x1="458"
              y1="960"
              x2="622"
              y2="960"
              stroke="#4ADE80"
              strokeWidth="6"
              strokeDasharray="12 10"
              strokeDashoffset={-frame * 2.6}
            />
          </svg>
        </div>
      )}

      <StatBadge
        text={
          step === 3
            ? 'Conexión en tiempo real'
            : step === 2
              ? 'Auto en camino por GPS'
              : step === 1
                ? 'Pago en milisegundos'
                : 'Todo ocurre por detrás'
        }
        tone={step === 1 || step === 3 ? 'green' : 'yellow'}
        top={1522}
        delay={-4}
        fontSize={44}
      />
    </div>
  );
};
