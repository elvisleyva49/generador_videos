import {interpolate, useCurrentFrame} from 'remotion';
import {clamp01} from '../../../shared/anim';
import {StatBadge} from '../../../shared/StatBadge';
import {CamilaArm, CamilaDefs, CamilaHand, CamilaHead, CamilaScope, CamilaTorso, useCamilaPrefix} from '../components/Camila';
import {SceneAtmosphere} from '../components/SceneAtmosphere';
import {SCENE_DURATIONS} from '../timeline';

const SCENE_DURATION = SCENE_DURATIONS.worldInside;

const FriendOnCall: React.FC<{readonly waveHand: number}> = ({waveHand}) => {
  const p = useCamilaPrefix();
  return (
    <g transform="translate(705 840)">
      <rect x="130" y="152" width="40" height="72" rx="16" fill="url(#es4-friend-skin)" />
      <path d="M 54 216 C 34 276 28 400 30 500 L 270 500 C 272 400 266 276 246 216 Z" fill="url(#es4-friend-shirt)" />
      <ellipse cx="150" cy="218" rx="34" ry="12" fill="#FED7AA" />
      <path d={`M 242 242 Q 284 175 ${276 - waveHand * 0.6} 115`} fill="none" stroke="#9A3412" strokeWidth="36" strokeLinecap="round" />
      <circle cx={276 - waveHand * 0.6} cy="110" r="17" fill="url(#es4-friend-skin)" />
      <path d="M 58 242 Q -5 245 -35 168" fill="none" stroke="#9A3412" strokeWidth="38" strokeLinecap="round" />
      <circle cx="-37" cy="166" r="17" fill="url(#es4-friend-skin)" />
      <rect x="-78" y="72" width="56" height="98" rx="12" fill="#0F172A" stroke="#4ADE80" strokeWidth="4" />
      <rect x="-70" y="84" width="40" height="72" rx="6" fill="#1E293B" />
      <circle cx="-50" cy="116" r="12" fill="#3F6212" />
      <circle cx="-50" cy="100" r="7" fill="#F0BA92" />
      <circle cx="150" cy="96" r="62" fill="url(#es4-friend-skin)" />
      <ellipse cx="112" cy="118" rx="15" ry="9" fill={`url(#${p}-cheek)`} opacity="0.7" />
      <ellipse cx="184" cy="118" rx="15" ry="9" fill={`url(#${p}-cheek)`} opacity="0.7" />
      <path d="M 88 90 C 86 38 114 6 150 6 C 188 6 214 38 212 90 C 188 62 120 62 88 90 Z" fill={`url(#${p}-hair)`} />
      <path d="M 108 81 Q 122 76 135 81" fill="none" stroke="#1D0E09" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M 161 81 Q 174 76 187 81" fill="none" stroke="#1D0E09" strokeWidth="4.2" strokeLinecap="round" />
      <ellipse cx="122" cy="98" rx="11" ry="9" fill={`url(#${p}-eye-white)`} />
      <ellipse cx="174" cy="98" rx="11" ry="9" fill={`url(#${p}-eye-white)`} />
      <circle cx="120" cy="98" r="5.5" fill={`url(#${p}-iris)`} />
      <circle cx="172" cy="98" r="5.5" fill={`url(#${p}-iris)`} />
      <circle cx="120" cy="98" r="2.6" fill="#1C0C07" />
      <circle cx="172" cy="98" r="2.6" fill="#1C0C07" />
      <circle cx="122" cy="96" r="2" fill="#FFFFFF" />
      <circle cx="174" cy="96" r="2" fill="#FFFFFF" />
      <path d="M 148 102 Q 152 114 145 119" fill="none" stroke="#9C5D3D" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 122 134 Q 146 154 170 134" fill="none" stroke="#5B211F" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
};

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
        <CamilaScope>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <CamilaDefs />
              <linearGradient id="es4-sun" x1="0.2" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#1E1B4B" />
                <stop offset="52%" stopColor="#831843" />
                <stop offset="86%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#FDE047" />
              </linearGradient>
              <linearGradient id="es4-bldg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#090D18" />
              </linearGradient>
              <linearGradient id="es4-pave" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
            </defs>

            <rect width="1080" height="1280" fill="url(#es4-sun)" />
            <rect x="65" y="720" width="210" height="560" rx="8" fill="url(#es4-bldg)" stroke="#FDBA74" strokeOpacity="0.16" strokeWidth="2" />
            <rect x="805" y="680" width="220" height="600" rx="8" fill="url(#es4-bldg)" stroke="#FDBA74" strokeOpacity="0.16" strokeWidth="2" />
            {[780, 860, 940].map((wy, idx) => (
              <g key={idx} opacity="0.4">
                <rect x="95" y={wy} width="45" height="36" rx="4" fill="#FDE68A" />
                <rect x="180" y={wy} width="45" height="36" rx="4" fill="#FDE68A" />
                <rect x="845" y={wy - 30} width="50" height="38" rx="4" fill="#FDE68A" />
                <rect x="935" y={wy - 30} width="50" height="38" rx="4" fill="#FDE68A" />
              </g>
            ))}
            <rect x="0" y="1280" width="1080" height="640" fill="url(#es4-pave)" />
            <ellipse cx={490 + frame * 0.9} cy="1335" rx="145" ry="22" fill="#020617" opacity="0.48" />
            <path
              d="M 0 1440 H 1080"
              stroke="#38BDF8"
              strokeWidth="6"
              strokeDasharray="18 14"
              strokeDashoffset={-frame * 3}
              opacity="0.72"
            />
            <g transform={`translate(${340 + frame * 0.9} ${790 + walkBob})`}>
              <CamilaTorso />
              <CamilaArm d="M 58 242 Q 40 340 65 445" />
              <CamilaArm d="M 242 242 Q 295 310 215 330" />
              <CamilaHand cx={65} cy={448} r={17} />
              <rect x="195" y="295" width="46" height="76" rx="9" fill="#0F172A" stroke="#38BDF8" strokeWidth="3.5" />
              <CamilaHand cx={216} cy={334} r={15} />
              <CamilaHead mood="curious" gazeY={3} headTilt={6} />
            </g>
          </svg>
        </div>
        </CamilaScope>
      )}

      {/* BEAT 1 (165..255): Coffee shop counter — Camila taps phone on payment terminal */}
      {step === 1 && (
        <CamilaScope>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <CamilaDefs />
              <linearGradient id="es4-cafe-wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1B110D" />
                <stop offset="65%" stopColor="#332018" />
                <stop offset="100%" stopColor="#170E0A" />
              </linearGradient>
              <radialGradient id="es4-cafe-bulb" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.88" />
                <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="es4-counter" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B46E46" />
                <stop offset="100%" stopColor="#6B3E24" />
              </linearGradient>
              <linearGradient id="es4-cup" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="70%" stopColor="#E2E8F0" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>
            </defs>

            <rect width="1080" height="1920" fill="url(#es4-cafe-wall)" />
            <rect x="120" y="540" width="840" height="220" rx="18" fill="#170E0A" stroke="#FDBA74" strokeOpacity="0.14" strokeWidth="2" />
            {[240, 540, 840].map((lx, idx) => (
              <g key={idx}>
                <circle cx={lx} cy="650" r="105" fill="url(#es4-cafe-bulb)" />
                <circle cx={lx} cy="650" r="30" fill="#FEF3C7" opacity="0.85" />
              </g>
            ))}

            <rect x="0" y="1280" width="1080" height="640" fill="#120B08" />
            <rect x="0" y="1250" width="1080" height="42" fill="url(#es4-counter)" stroke="#FDE68A" strokeOpacity="0.2" strokeWidth="2" />

            {/* Coffee cup with gradient volume & steam */}
            <rect x="740" y="1145" width="70" height="105" rx="10" fill="url(#es4-cup)" />
            <rect x="734" y="1135" width="82" height="18" rx="6" fill="#7C2D12" />
            <path d="M 762 1122 Q 752 1098 768 1078" fill="none" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
            <path d="M 786 1122 Q 778 1102 790 1084" fill="none" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" opacity="0.4" />

            {/* NFC terminal */}
            <g transform="translate(565 1110)">
              <rect width="90" height="140" rx="14" fill="#0B1120" stroke="#64748B" strokeWidth="4" />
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
              <CamilaArm d="M 58 242 Q 40 340 65 438" />
              <CamilaArm d="M 242 242 Q 335 315 395 340" width={40} />
              <CamilaHand cx={65} cy={442} r={17} />
              <rect x="378" y="295" width="48" height="76" rx="10" fill="#0F172A" stroke="#4ADE80" strokeWidth="4" />
              <CamilaHead mood="happy" gazeX={4} />
            </g>
          </svg>
        </div>
        </CamilaScope>
      )}

      {/* BEAT 2 (255..335): Street curb — Camila taps ride-share app on phone & GPS route guides approaching car */}
      {step === 2 && (
        <CamilaScope>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <CamilaDefs />
              <linearGradient id="es4-night-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0D1326" />
                <stop offset="65%" stopColor="#1E294B" />
                <stop offset="100%" stopColor="#28355E" />
              </linearGradient>
              <linearGradient id="es4-car-body" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="55%" stopColor="#EAB308" />
                <stop offset="100%" stopColor="#A16207" />
              </linearGradient>
              <radialGradient id="es4-headlight" cx="100%" cy="50%" r="100%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1080" height="1280" fill="url(#es4-night-sky)" />
            <rect x="0" y="1280" width="1080" height="640" fill="#1E293B" />
            <line x1="0" y1="1280" x2="1080" y2="1280" stroke="#94A3B8" strokeOpacity="0.22" strokeWidth="4" />
            <line x1="0" y1="1420" x2="1080" y2="1420" stroke="#FACC15" strokeWidth="6" strokeDasharray="36 26" />

            <path
              d={`M 453 925 Q 600 835 ${carX + 190} 1095`}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="6"
              strokeDasharray="14 10"
              strokeDashoffset={-frame * 2.8}
              opacity={0.4 + rideTap * 0.6}
            />

            {/* Camila on sidewalk tapping smartphone */}
            <g transform="translate(105 805)">
              <ellipse cx="150" cy="495" rx="135" ry="20" fill="#020617" opacity="0.5" />
              <CamilaTorso />
              <CamilaArm d="M 58 242 Q 40 340 62 440" />
              <CamilaArm d="M 242 242 Q 302 282 332 232" />
              <CamilaHand cx={62} cy={444} r={17} />
              <CamilaHand cx={334} cy={228} r={17} />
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

            {/* Shaded ride-share car + soft headlight beam + GPS map pin */}
            <g transform={`translate(${carX} 1185)`}>
              <ellipse cx="190" cy="184" rx="195" ry="22" fill="#020617" opacity="0.6" />
              <polygon points="0,120 -170,70 -170,175 0,145" fill="url(#es4-headlight)" />
              <rect x="0" y="50" width="380" height="115" rx="28" fill="url(#es4-car-body)" stroke="#FEF08A" strokeOpacity="0.35" strokeWidth="3" />
              <path d="M 60 50 L 115 -10 H 275 L 330 50 Z" fill="#FDE047" />
              <rect x="115" y="4" width="150" height="40" rx="8" fill="#0F172A" />
              <circle cx="85" cy="165" r="36" fill="#0F172A" stroke="#CBD5E1" strokeWidth="6" />
              <circle cx="85" cy="165" r="14" fill="#64748B" />
              <circle cx="295" cy="165" r="36" fill="#0F172A" stroke="#CBD5E1" strokeWidth="6" />
              <circle cx="295" cy="165" r="14" fill="#64748B" />
              <path d="M 190 -24 C 170 -52 162 -64 162 -80 A 28 28 0 1 1 218 -80 C 218 -64 210 -52 190 -24 Z" fill="#38BDF8" />
              <circle cx="190" cy="-80" r="10" fill="#0F172A" />
            </g>
          </svg>
        </div>
        </CamilaScope>
      )}

      {/* BEAT 3 (335..502): Natural smartphone videocall split — Camila at night & friend in sunny country */}
      {step === 3 && (
        <CamilaScope>
          <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center'}}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{display: 'block'}}>
            <defs>
              <CamilaDefs />
              <linearGradient id="es4-night-half" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#070B16" />
                <stop offset="100%" stopColor="#131E3A" />
              </linearGradient>
              <linearGradient id="es4-day-half" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0369A1" />
                <stop offset="70%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#BAE6FD" />
              </linearGradient>
              <linearGradient id="es4-hill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22C55E" />
                <stop offset="100%" stopColor="#15803D" />
              </linearGradient>
              <linearGradient id="es4-friend-skin" x1="0.15" y1="0" x2="0.85" y2="1">
                <stop offset="0%" stopColor="#E6AC84" />
                <stop offset="55%" stopColor="#D2956E" />
                <stop offset="100%" stopColor="#9C5D3D" />
              </linearGradient>
              <linearGradient id="es4-friend-shirt" x1="0" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#FB923C" />
                <stop offset="55%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#9A3412" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="540" height="1920" fill="url(#es4-night-half)" />
            <circle cx="135" cy="635" r="32" fill="#FEF3C7" />
            <circle cx="148" cy="627" r="28" fill="#070B16" />

            <rect x="540" y="0" width="540" height="1920" fill="url(#es4-day-half)" />
            <circle cx="920" cy="635" r="46" fill="#FEF08A" />
            <path d="M 540 1320 Q 810 1245 1080 1310 L 1080 1920 L 540 1920 Z" fill="url(#es4-hill)" />

            {/* Camila on videocall */}
            <g transform="translate(75 840)">
              <CamilaTorso />
              <CamilaArm d={`M 58 242 Q 16 175 ${24 + waveHand * 0.6} 115`} width={36} />
              <CamilaHand cx={24 + waveHand * 0.6} cy={110} r={17} />
              <CamilaArm d="M 242 242 Q 305 245 335 168" />
              <CamilaHand cx={337} cy={166} r={17} />
              <rect x="322" y="72" width="56" height="98" rx="12" fill="#0F172A" stroke="#4ADE80" strokeWidth="4" />
              <rect x="330" y="84" width="40" height="72" rx="6" fill="#0284C7" />
              <circle cx="350" cy="116" r="12" fill="#EA580C" />
              <circle cx="350" cy="100" r="7" fill="#D2956E" />
              <CamilaHead mood="happy" gazeX={4} />
            </g>

            {/* Shaded friend on videocall */}
            <FriendOnCall waveHand={waveHand} />

            {/* Live encrypted data stream linking both phones */}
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
        </CamilaScope>
      )}

      <SceneAtmosphere
        idPrefix="es4-atm"
        glowColor={step === 1 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(56, 189, 248, 0.18)'}
        beamColor={step === 1 ? 'rgba(253, 230, 138, 0.22)' : 'rgba(186, 230, 253, 0.22)'}
        particleColor={step === 1 ? '#FDE68A' : '#E0F2FE'}
        vignette={step === 3 ? 0.38 : 0.54}
      />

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
