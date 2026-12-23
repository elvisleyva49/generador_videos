---
name: marvel-whatif
description: Estándar separado del proyecto para crear micro-episodios narrativos verticales (1080x1920, 60fps, SVG/React procedural estilo Cómic Cel-Shaded, ~90-130 s o lo necesario) basados en historias reales y líneas temporales alternas de universos superheroicos/cómics, con uniformes reconocibles sin emblemas registrados y lógica aislada de los videos explicativos. Activar cuando el usuario pida un episodio estilo What If, universo alterno o escena superheroica.
---

# Fábrica de Micro-Episodios What If (Remotion)

Flujo **completamente independiente** de `viral-video-factory` para producir escenas o micro-episodios (`90–130 s` recomendados, o la duración que exija la historia para entenderse con contexto completo) centrados en momentos reales de historias y universos alternos superheroicos, reutilizando únicamente la infraestructura técnica neutra del proyecto.

## Separación estricta y estructura

- **Sin contaminar el flujo explicativo:** no modificar `.agents/skills/viral-video-factory/SKILL.md` ni mezclar escenas en `src/videos/`.
- `src/whatif/<EpisodioId>/` — cada episodio vive aislado con `voice.json`, `timeline.ts`, `captions.ts`, `<EpisodioId>.tsx`, `components/` y `scenes/`.
- `src/Root.tsx` — registrar cada episodio dentro de `<Folder name="WhatIf">` (separado de `<Folder name="Videos">`).
- `src/shared/` — reutilizar únicamente utilidades agnósticas neutras (`KineticCaptions.tsx`, `audioDuration.ts`, `anim.ts`). **No usar cápsulas flotantes (`StatBadge`) ni barra inferior (`SeriesHud`)**: el encuadre debe mantenerse limpio y cinematográfico.
- `scripts/generar_voz.py` y `scripts/alinear_tiempos.py` — detectan proyectos tanto en `src/videos/` como en `src/whatif/`.

## Reglas de guion, rigor canónico y voz

1. **Recorte con contexto completo (`90–130 s` recomendados, ~`230–320` palabras, ampliable si la historia lo exige):**
   - No resumir a prisa una trama larga completa ni inventar hechos ajenos a la obra; elegir un **arco concreto** dentro de un universo o episodio real con el tiempo necesario para explicar su trasfondo.
   - **Continuidad narrativa y contexto causal entre escenas:** toda transición entre escenas debe quedar justificada en la narración (**quién actúa, qué motiva su decisión y por qué la escena siguiente ocurre como consecuencia de la anterior**). Prohibido introducir de golpe un personaje, amenaza o escenario nuevo sin haber establecido brevemente su origen o vínculo narrativo.
   - Si algún detalle canónico requiere confirmación antes de redactar, verificarlo primero mediante búsqueda documental o con el usuario para mantener fidelidad estricta con la historia elegida.
2. **Estructura dramática cinematográfica (cero tono didáctico):**
   - **Apertura en frame `0`:** escena viva desde el primer fotograma + planteamiento claro de la línea original vs el punto de quiebre temporal (con el subtítulo de apertura centrado en 3 líneas).
   - **Desarrollo escénico (`3–4` escenas):** progresión continua de causa y efecto, despliegue de habilidades y consecuencias visuales sin saltos bruscos ni huecos argumentales.
   - **Desenlace narrativo:** remate dramático o epílogo conectado al arco mostrado (**prohibido** usar cierres explicativos, moralejas educativas o llamadas a la acción).
3. **Voz estándar (`Charon` narrativo):** usar `model="gemini-3.8-flash-tts"`, `VOICE = "Charon"` con estilo narrativo grave, pausado y enigmático de observador cinematográfico definido en `voice.json`, manteniendo `<long pause>` entre escenas.

## Reglas visuales y técnicas

4. **Estilo visual Cómic *Cel-Shaded* Cinematográfico sin emblemas registrados:**
   - **Estética obligatoria propia de esta skill:** utilizar anatomía estilizada de proporciones heroicas y angulosas (desmarcándose por completo de figuras redondeadas simples), **trazos de tinta editorial (*ink outlines*)**, **sombreado duro por planos (*cel shading*) de alto contraste** y **luces de borde (*rim lighting*)** acordes a la fuente luminosa de la escena, alternando planos abiertos, medios, primeros planos de rostro y ángulos dinámicos.
   - Respetar con precisión silueta, paleta cromática, indumentaria, armaduras, accesorios y efectos de energía propios de cada personaje dentro del universo representado, **omitiendo o dejando limpias insignias, emblemas, escudos heráldicos, logotipos y tipografías registradas** sobre trajes, equipamiento y títulos visibles en pantalla.
5. **Formato, pantalla limpia y subtítulos:** `1080×1920`, `60 fps`, `100%` SVG/React sin imágenes ni videos externos (salvo `public/audio/<EpisodioId>.wav`). Todo texto clave dentro de márgenes laterales `≥ 80px`, subtítulos cinéticos palabra por palabra limpios (sin recuadros ni puntos en esquinas), **cero cápsulas flotantes de texto y cero barra inferior HUD**.
6. **Escenarios cinematográficos cambiantes, transición continua e integridad física:**
   - Construir ambientes reales y variados propios de cada momento del relato. **El entorno, el encuadre y el ángulo pueden y deben cambiar dentro de una misma escena** en cuanto la narración avance de idea, acción o ubicación; prohibido dejar la escena estancada en un único plano fijo.
   - No usar un único fondo oscuro azul/técnico repetido entre escenas; adaptar toda atmósfera e iluminación a la luz real del lugar (evitando filtros pesados recalculados por frame cuando basten gradientes radiales limpios).
   - Acabado volumétrico multicapa mediante gradientes direccionales y radiales (`linearGradient` / `radialGradient`) en anatomía, vestimenta, metal/armaduras y entorno, reflejos, haces de luz coherentes, partículas atmosféricas y viñeta.
   - **Integridad estructural y soporte físico real:** cada objeto o elemento natural del escenario debe dibujarse completo con todas sus partes estructurales para ser inequívocamente reconocible (sin reducirlo a figuras geométricas sueltas) y descansar sobre su soporte o base física real, nunca flotando en el vacío.
7. **Coherencia causal y cero estética de diapositiva:**
   - Prohibido sustituir acción visual por tarjetas o listados de texto. Toda acción, energía, combate o desplazamiento debe obedecer causalmente a la lógica de la situación narrada.
8. **Personajes en acción continua, reacciones vivas e integridad anatómica:**
   - Variar poses, expresiones, planos y desplazamientos de forma continua sincronizados con cada frase; los personajes deben accionar y reaccionar físicamente en todo momento, nunca permanecer inmóviles o en loops repetitivos.
   - Diferenciar completamente su acabado del estilo redondeado explicativo mediante poses de acción marcadas, escorzos y sombreado duro de cómic cinematográfico.
   - En planos abiertos, todo personaje debe incluir cuerpo completo con extremidades inferiores y calzado apoyados sobre el suelo real; los encuadres parciales solo son válidos cuando un elemento físico en primer plano ocluye naturalmente la parte inferior.
9. **IDs SVG únicos por instancia (`useId()`):** todo `<linearGradient>`, `<radialGradient>`, `<filter>` o `<pattern>` referenciado con `url(#...)` debe generar `id` único por instancia con `useId()`, evitando colisiones al cambiar de escena o previsualizar fotogramas en Remotion Studio.
10. **Seguridad y verificación:** nunca incrustar ni imprimir `GEMINI_API_KEY`; comprobar `npm run lint`, `npx remotion compositions` e inspeccionar fotogramas clave antes de dar por terminado el episodio.

## Flujo en 5 pasos

1. **Selección de arco real con contexto → Guion + `voice.json`:** definir arco canónico con continuidad causal completa (`90–130 s` recomendados o lo necesario) y guardar `src/whatif/<EpisodioId>/voice.json` con `"voice": "Charon"`, `"style"` narrativo grave/cinematográfico y `"audioFile": "public/audio/<EpisodioId>.wav"`.
2. **Generar audio:** `python scripts/generar_voz.py --video <EpisodioId>`.
3. **Extraer tiempos reales:** `python scripts/alinear_tiempos.py --video <EpisodioId>` para fijar `timeline.ts` y `captions.ts` (`wordFrames`).
4. **Construir personajes, efectos y escenas por beats:** crear componentes propios en `src/whatif/<EpisodioId>/` aplicando uniformes sin emblemas, acabado volumétrico e IDs únicos, y registrar `<Composition>` bajo `<Folder name="WhatIf">` en `src/Root.tsx`.
5. **Verificar:** ejecutar `npm run lint`, `npx remotion compositions` y revisar fotogramas clave de cada escena.
