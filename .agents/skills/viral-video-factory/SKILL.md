---
name: viral-video-factory
description: Estándar del proyecto para crear videos verticales virales en Remotion (1080x1920, 60fps, SVG/React procedural, voz Fenrir natural y escenas explicativas por beats). Activar cuando el usuario proponga una nueva idea de video, pida crear un nuevo proyecto en Remotion Studio o quiera ajustar escenas/voz bajo este formato.
---

# Fábrica Estándar de Videos Virales (Remotion)

Este repo usa **Remotion Studio** como selector multiproyecto: cada video vive en su propia carpeta bajo `src/videos/<VideoId>/` y reutiliza utilidades de `src/shared/`.

## Estructura del repositorio

- `src/shared/` — base común para todos los videos:
  - `KineticCaptions.tsx`: subtítulos cinéticos en `top: 15%`, ancho `85%`, Inter bold `58px`, selección palabra por palabra limpia (**sin recuadro ni puntos en las esquinas**: palabras futuras tenues al `42%`, palabra activa blanca con escala/brillo sutil).
  - `StatBadge.tsx`: cápsulas flotantes (`yellow | orange | green | red`) con entrada `spring` y `startAt` opcional (usar con moderación sólo si aporta un dato claro).
  - `SeriesHud.tsx`: barra inferior sutil de estado, cronómetro `mm:ss / mm:ss` y progreso global.
  - `BackgroundScene.tsx` y `Character.tsx`: componentes heredados/opcionales; **no repetir el mismo fondo oscuro con grilla ni el mismo personaje en todas las escenas o videos**.
  - `audioDuration.ts` y `anim.ts`: utilidades de duración WAV y funciones deterministas (`TAU`, `seeded`, `clamp01`, `pulse`, `smoothstep`, `lerp`, `bell`).
- `src/videos/<VideoId>/` — cada proyecto individual (`voice.json`, `timeline.ts`, `captions.ts`, `<VideoId>.tsx`, `components/`, `scenes/`).
- `src/Root.tsx` — registra cada video dentro de `<Folder name="Videos">`.
- `scripts/generar_voz.py` y `scripts/alinear_tiempos.py` — generación de audio TTS y extracción de tiempos Whisper + RMS.

## Reglas obligatorias de diseño y calidad

1. **Formato y márgenes:** `1080×1920`, `60 fps`, `100%` SVG/React sin imágenes ni videos externos (salvo `public/audio/<VideoId>.wav`). Todo texto clave dentro de márgenes laterales `≥ 80px`.
2. **Escenarios naturales según la narración, cambiantes y con acabado visual cinematográfico:**
   - Cada escena debe construir un **ambiente real propio de la historia** con paredes, pisos, ventanas, muebles, cielo, sombras proyectadas y luz coherente con el lugar.
   - **El entorno puede cambiar dentro de una misma escena** cuando la narración cambia de idea o lugar.
   - **Acabado volumétrico y realista (cero estilo plano):** evitar rellenos sólidos planos. Todo personaje y escenario debe lucir volumen, profundidad y atmósfera mediante **gradientes direccionales multicapa (`linearGradient` / `radialGradient`) en piel, ojos (esclerótica e iris), cabello, vestimenta y mobiliario**, luces de borde, reflejos en vidrios o pantallas, halos luminosos suaves, haces de luz coherentes con las fuentes reales del lugar, partículas flotantes sutiles y viñeta cinematográfica adaptada a la iluminación del escenario.
   - **Integridad estructural y soporte físico real:** cada objeto o elemento natural del escenario debe dibujarse completo con todas sus partes estructurales para que sea inequívocamente reconocible.
   - **No usar un único fondo oscuro azul/técnico con grilla repetido en todas las escenas.** Si se usa atmósfera o grano, debe adaptarse a la luz real del escenario (evitando filtros pesados recalculados frame a frame cuando basten gradientes radiales limpios).
3. **Cero estilo "diapositiva / PowerPoint con IA":**
   - **Prohibido** hacer escenas basadas en rectángulos/tarjetas con listas de texto o pizarras llenas de palabras, ni poner encabezados técnicos artificiales (`EN VIVO`, `FASE 24 H`, `MODO ACTIVO`) si la escena no muestra realmente una pantalla o instrumento.
   - En vez de enumerar lo que ocurre con etiquetas escritas, represéntalo directamente mediante el entorno, los objetos reales y la interacción del personaje.
4. **Coherencia causal con la premisa del video (cero literalismo fuera de contexto):**
   - Cada acción, gesto, dispositivo y escenario debe tener **sentido lógico dentro de la tesis general del video**, no responder solo de forma aislada o superficial a las palabras sueltas de la frase.
   - Antes de dibujar una acción, valida el mecanismo real por el cual ocurre en el contexto del tema elegido, evitando atajos convencionales que contradigan lo que se está explicando.
5. **Personajes actuando y reaccionando en tiempo real a cada frase (PROHIBIDO dejar al personaje inmóvil toda la escena):**
   - Diseñar personajes nuevos para cada tema (vestimenta, rasgos y paleta acordes) y **variar su postura y encuadre entre escenas y dentro de la misma escena**.
   - **Integridad anatómica completa y encuadre justificado:** en planos abiertos o de cuerpo entero, todo personaje debe incluir extremidades inferiores y calzado apoyados o caminando sobre la superficie real del lugar. Los encuadres parciales solo son válidos cuando un elemento físico en primer plano ocluye de forma natural la parte inferior del cuerpo, nunca dejando torsos cortados o suspendidos en el aire.
   - **El personaje NO debe quedarse quieto ni solo respirando todos los segundos de la escena:** debe **accionar y reaccionar visiblemente según la narración**.
6. **Frame 0 de impacto:** el primer fotograma ya debe mostrar una escena viva completa y la pregunta gancho centrada en 3 líneas.
7. **Voz estándar (`Fenrir` natural latino):** usar `model="gemini-3.8-flash-tts"`, `VOICE = "Fenrir"` y `DEFAULT_STYLE` en `scripts/generar_voz.py` (`"Natural Latin-American Spanish documentary narrator, neutral Mexican accent, warm, clear and engaging, natural pacing."`). Mantener `<long pause>` entre párrafos/escenas.
8. **Escenas explicativas por beats (prohibido loops tipo GIF):** cada escena debe avanzar visualmente en **2 a 4 beats reales** sincronizados con las frases de la narración.
9. **IDs SVG únicos por instancia (`useId()`):** todo `<linearGradient>`, `<radialGradient>`, `<filter>` o `<pattern>` referenciado con `url(#...)` debe generar su `id` por instancia mediante `useId()` de React (o prefijos únicos por instancia montada), nunca IDs globales compartidos entre escenas o componentes, para evitar que al cambiar de escena o previsualizar múltiples fotogramas en Remotion Studio los rellenos desaparezcan y queden transparentes.
10. **Seguridad y limpieza:** nunca incrustar `GEMINI_API_KEY` en código ni imprimirla; se lee desde `.env`. `npm run lint` (`eslint src && tsc`) debe pasar sin errores.

## Flujo estándar en 5 pasos para cada nuevo video

1. **Idea → Guion + `voice.json`:**
   - Estructurar 5–6 escenas (~130–160 palabras, ~50–65 s):
     - **Escena 1 — Gancho (0–7 s):** pregunta directa en frame `0` + primer giro visual.
     - **Escenas 2–5 — Desarrollo puro (7–54 s):** 4 escenas narrativas con escenarios naturales distintos, personajes en acción y cero relleno de texto.
     - **Escena 6 — Cierre documental directo (últimos 4–8 s):** remate contundente sobre el mismo tema cerrando con una frase directa al espectador del estilo *"Así que ya sabes..."* / *"Ahora ya sabes..."* / *"Así que la próxima vez que..."*.
   - Crear `src/videos/<VideoId>/voice.json` con `"voice": "Fenrir"` (sin `style` para usar el `DEFAULT_STYLE` ganador).
2. **Generar audio:** `python scripts/generar_voz.py --video <VideoId>`.
3. **Extraer tiempos reales:** `python scripts/alinear_tiempos.py --video <VideoId>` para construir `timeline.ts` y `captions.ts` (`wordFrames` reales).
4. **Construir escenas naturales por beats:** crear componentes propios bajo `src/videos/<VideoId>/` con escenarios completos variados, personajes actuando y registrar `<Composition>` en `src/Root.tsx`.
5. **Verificar y entregar:** correr `npm run lint`, `npx remotion compositions` y revisar fotogramas clave de cada escena antes de dar por terminado.
