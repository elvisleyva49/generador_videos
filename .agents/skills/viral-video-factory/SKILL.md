---
name: viral-video-factory
description: Estándar del proyecto para crear videos verticales virales en Remotion (1080x1920, 60fps, SVG/React procedural, voz Fenrir natural y escenas explicativas por beats). Activar cuando el usuario proponga una nueva idea de video, pida crear un nuevo proyecto en Remotion Studio o quiera ajustar escenas/voz bajo este formato.
---

# Fábrica Estándar de Videos Virales (Remotion)

Este repo usa **Remotion Studio** como selector multiproyecto: cada video vive en su propia carpeta bajo `src/videos/<VideoId>/` y reutiliza el sistema visual de `src/shared/`.

## Estructura del repositorio

- `src/shared/` — ADN visual compartido entre todos los videos:
  - `BackgroundScene.tsx`: atmósferas profundas (`room | brain | screen | split | body | sleep`), grano SVG animado, haces de luz, partículas deterministas (`seeded`), zoom virtual lento.
  - `Character.tsx`: personaje vectorial paramétrico (`expression`, `darkCircles`, `xrayMode`, `brainPower`, `gaze`, `fullBody`).
  - `KineticCaptions.tsx`: subtítulos cinéticos en `top: 15%`, ancho `85%`, Inter bold `58px`, palabras futuras al `45%`, palabra activa en caja `#3B82F6` con 4 esquinas blancas; recibe `cues` desde cada video.
  - `StatBadge.tsx`: cápsulas flotantes (`yellow | orange | green | red`) con entrada `spring` y `startAt` opcional.
  - `SeriesHud.tsx`: barra inferior de estado, cronómetro `mm:ss / mm:ss` y progreso global.
  - `audioDuration.ts`: `getAudioDurationMetadata(audioPath, FPS)` para que `Root.tsx` ajuste `durationInFrames` automáticamente al largo exacto del WAV.
  - `anim.ts`: `TAU`, `seeded`, `clamp01`, `pulse`, `smoothstep`, `lerp`, `bell`.
- `src/videos/<VideoId>/` — cada proyecto individual:
  - `voice.json`: guion por escenas, voz (`Fenrir`), estilo natural y ruta del WAV (`public/audio/<VideoId>.wav`).
  - `timeline.ts`: `FPS = 60`, `SCENE_CUTS`, `SCENE_DURATIONS`, `TOTAL_FRAMES` y constantes de beats locales.
  - `captions.ts`: `CAPTION_CUES` con `wordFrames` sincronizados palabra por palabra.
  - `<VideoId>.tsx`: composición principal con `<Audio>`, `<Sequence>` por escena, `<KineticCaptions cues={CAPTION_CUES} />` y `<SeriesHud />`.
  - `scenes/*.tsx`: escenas individuales del video.
- `src/Root.tsx` — registra cada video dentro de `<Folder name="Videos">` para verlo y renderizarlo desde Remotion Studio.
- `scripts/generar_voz.py` y `scripts/alinear_tiempos.py` — generación de audio TTS y extracción de tiempos Whisper + RMS.

## Reglas obligatorias de diseño y calidad

1. **Formato y márgenes:** `1080×1920`, `60 fps`, `100%` SVG/React sin imágenes ni videos externos (salvo `public/audio/<VideoId>.wav`). Todo texto clave dentro de márgenes laterales `≥ 80px`.
2. **Mismo estilo vectorial, NO mismos dibujos:** el estándar es la **técnica visual** (ilustración vectorial SVG limpia con gradientes cálidos/profundos, bordes suaves, grano sutil, iluminación volumétrica, `KineticCaptions`, `StatBadge` y `SeriesHud`). **No reciclar siempre el mismo personaje ni el mismo cuarto**: cada nuevo video debe diseñar personajes, vestimenta, escenarios y objetos SVG propios de su historia (astronauta, buzo, ciudad, laboratorio, etc.) usando `Character.tsx` solo si encaja o creando componentes vectoriales nuevos con ese mismo acabado gráfico.
3. **Frame 0 de impacto:** el primer fotograma ya debe mostrar la escena completa y la pregunta gancho centrada en 3 líneas (sin fades de entrada ni pantallas negras).
4. **Voz estándar (`Fenrir` natural latino):** usar `model="gemini-3.8-flash-tts"`, `VOICE = "Fenrir"` y el estilo ganador (`"Natural Latin-American Spanish documentary narrator, neutral Mexican accent, warm, clear and engaging, natural pacing."`, ya fijado como `DEFAULT_STYLE` en `scripts/generar_voz.py`). Mantener `<long pause>` entre párrafos/escenas.
5. **Prohibido escenas en loop / tipo GIF:** una escena de 8–15 s **NO** debe ser un único dibujo oscilando con `Math.sin(frame)`. Cada escena debe dividirse en **2 a 4 beats visuales internos** sincronizados con lo que va explicando el narrador en cada frase (por ejemplo: aparición progresiva de etiquetas/indicadores, cambio de foco/zoom, transición de estados del personaje/entorno, o datos que reaccionan justo cuando se mencionan).
6. **Seguridad y limpieza:** nunca incrustar `GEMINI_API_KEY` en código ni imprimirla; se lee desde `.env`. `npm run lint` (`eslint src && tsc`) debe pasar sin errores.

## Flujo estándar en 5 pasos para cada nuevo video

1. **Idea → Guion + `voice.json`:**
   - Definir con el usuario la idea y estructurar 5–6 escenas (~130–160 palabras, ~55–65 s):
     - **Escena 1 — Gancho (0–7 s):** pregunta directa en frame `0` + primer giro visual.
     - **Escenas 2–5 — Desarrollo puro (7–54 s):** 4 bloques explicativos por beats cubriendo el tema sin relleno.
     - **Escena 6 — Cierre documental corto (últimos 4–6 s):** remate contundente o conclusión visual sobre el mismo tema.
   - Crear `src/videos/<VideoId>/voice.json` con `"voice": "Fenrir"` (omitir `style` o usar el `DEFAULT_STYLE` estándar de `scripts/generar_voz.py`).
2. **Generar audio:**
   - Ejecutar `python scripts/generar_voz.py --video <VideoId>` para crear `public/audio/<VideoId>.wav` (24 kHz mono, alineado a múltiplos de 400 muestras = 1 frame a 60 fps).
3. **Extraer tiempos reales:**
   - Ejecutar `python scripts/alinear_tiempos.py --video <VideoId>` para obtener `rms_chunks` y `words`.
   - Calcular `SCENE_CUTS`, `SCENE_DURATIONS`, `TOTAL_FRAMES` en `timeline.ts` y `wordFrames` en `captions.ts` (corrigiendo desvíos de Whisper con los onsets RMS).
4. **Construir escenas explicativas por beats:**
   - Reutilizar `src/shared/` y diseñar cada escena en `src/videos/<VideoId>/scenes/` mapeando cada frase del guion a un cambio visual claro en pantalla.
   - Registrar `<Composition id="<VideoId>" ... />` en `src/Root.tsx` dentro de `<Folder name="Videos">`.
5. **Verificar y entregar:**
   - Correr `npm run lint`.
   - Validar fotogramas clave con `npx remotion still <VideoId> ...` o revisar en Remotion Studio (`npm run dev`).
   - Cuando el usuario apruebe el preview, renderizar con `npx remotion render <VideoId> out/<VideoId>.mp4`.
