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

1. **Recorte con contexto completo (`95–130 s` recomendados, ~`260–320` palabras, ampliable si la historia lo exige):**
   - No resumir a prisa una trama larga ni alargarla con pausas vacías; desarrollar un **arco concreto** dentro de un universo o episodio real con el nivel de detalle narrativo necesario (~2 minutos reales) para explicar su trasfondo y consecuencias.
   - **Continuidad narrativa y contexto causal entre escenas:** toda transición entre escenas debe quedar justificada en la narración (**quién actúa, qué motiva su decisión y por qué la escena siguiente ocurre como consecuencia de la anterior**). Prohibido introducir de golpe un personaje, amenaza o escenario nuevo sin haber establecido brevemente su origen o vínculo narrativo.
   - Si algún detalle canónico requiere confirmación antes de redactar, verificarlo primero mediante búsqueda documental o con el usuario para mantener fidelidad estricta con la historia elegida.
2. **Estructura dramática cinematográfica (cero tono didáctico):**
   - **Apertura en frame `0` (pregunta directa + contexto):** abrir siempre desde el primer fotograma con una pregunta directa del tipo *«¿Qué pasaría si…?»* enfocada en el giro concreto del episodio (centrada en 3 líneas), enlazando inmediatamente con el contexto causal de la historia.
   - **Desarrollo escénico (`3–4` escenas):** progresión continua de causa y efecto, despliegue de habilidades y consecuencias visuales sin saltos bruscos ni huecos argumentales.
   - **Cierre estilo Observador Cósmico:** concluir con una reflexión solemne propia de un observador del multiverso sobre cómo una sola decisión reescribió el destino de ese mundo, acompañada visualmente de una apertura hacia un plano cósmico/estelar (**prohibido** usar cierres educativos o llamadas a la acción).
3. **Voz estándar (`Charon` natural y fluida):** usar `model="gemini-3.8-flash-tts"`, `VOICE = "Charon"` con un **ritmo narrativo natural, constante y claro** de documental/relato cinematográfico sobrio.

## Reglas visuales y técnicas

4. **Estilo visual Cómic *Cel-Shaded* Cinematográfico de alto detalle sin emblemas registrados:**
   - **Acabado anatómico y pictórico más realista en SVG:** construir personajes y objetos con proporciones anatómicas creíbles —articulación definida de hombros, codos, muñecas, cintura, caderas y rodillas; rostro esculpido con cejas, pómulos, tabique nasal, mandíbula y cuello; pliegues reales de tela y placas de armadura con biseles— evitando figuras formadas por rectángulos o trapecios planos.
   - **Iluminación multicapa y profundidad:** aplicar **trazos de tinta editorial (*ink outlines*)** con jerarquía de grosores, **sombreado duro por planos (*cel shading*) en 3–4 saltos tonales**, **reflejos especulares** en metal, cuero, ojos y cristal, **oclusión en pliegues** y **luces de borde (*rim lighting*)** coherentes con la fuente luminosa de la escena, alternando planos abiertos, medios, primeros planos de rostro y ángulos dinámicos.
   - Respetar con precisión silueta, paleta cromática, indumentaria, armaduras, accesorios y efectos de energía propios de cada personaje dentro del universo representado, **omitiendo o dejando limpias insignias, emblemas, escudos heráldicos, logotipos y tipografías registradas** sobre trajes, equipamiento y títulos visibles en pantalla.
5. **Formato, pantalla limpia y subtítulos:** `1080×1920`, `60 fps`, `100%` SVG/React sin imágenes ni videos externos (salvo `public/audio/<EpisodioId>.wav`). Todo texto clave dentro de márgenes laterales `≥ 80px`, subtítulos cinéticos palabra por palabra limpios (sin recuadros ni puntos en esquinas), **cero cápsulas flotantes de texto y cero barra inferior HUD**.
6. **Escenarios cinematográficos con profundidad real e integridad física:**
   - Construir ambientes realistas y detallados con **tres planos visuales diferenciados** (fondo atmosférico lejano, plano medio arquitectónico o natural con perspectiva real, y plano cercano con texturas/gradientes y sombras de contacto). **El entorno, el encuadre y el ángulo deben cambiar dentro de una misma escena** cuando la narración avance de idea, acción o ubicación; prohibido dejar la escena estancada en un único plano fijo.
   - No usar un único fondo oscuro genérico repetido entre escenas; adaptar paleta, rebotes de color, haces de luz y sombras al entorno real de la historia (evitando filtros SVG pesados recalculados por frame cuando basten gradientes multicapa y geometría detallada).
   - **Integridad estructural y soporte físico real:** cada objeto o elemento natural del escenario debe dibujarse completo con todas sus partes estructurales para ser inequívocamente reconocible y descansar sobre su soporte o base física real, nunca flotando en el vacío.
7. **Coherencia causal y cero estética de diapositiva:**
   - Prohibido sustituir acción visual por tarjetas o listados de texto. Toda acción, energía, combate o desplazamiento debe obedecer causalmente a la lógica de la situación narrada.
8. **Integridad anatómica completa, orden estricto de capas y acción continua:**
   - **Integridad anatómica completa y encuadre justificado:** en planos abiertos o medios, todo personaje debe incluir **ambos brazos articulados con manos proporcionales** y **extremidades inferiores completas con calzado apoyadas o caminando sobre la superficie real del lugar**. Los encuadres parciales solo son válidos cuando un elemento físico en primer plano ocluye de forma natural la parte inferior del cuerpo justo en el borde visible, nunca dejando torsos cortados o suspendidos en el aire ni brazos omitidos sin motivo.
   - **Orden estricto de capas SVG (*z-order*) coherente con cada pose:** las extremidades en retroceso o reposo detrás del cuerpo deben dibujarse antes del torso/prendas, mientras que todo brazo o mano que acciona, señala, abraza o empuña un objeto por delante del cuerpo **debe renderizarse encima del torso y del abrigo/armadura**, evitando que la extremidad quede atrapada o atravesada por detrás de piezas del pecho o solapas.
   - **Ritmo visual continuo (máximo `3–4 s` por beat visual):** nunca mantener un mismo plano con personajes inmóviles durante varios segundos seguidos; si un fragmento narrado se prolonga, dividirlo mediante desplazamiento real, gestos, interacción con el entorno o un nuevo corte de cámara y encuadre sincronizado con cada frase.
9. **IDs SVG únicos por instancia (`useId()`):** todo `<linearGradient>`, `<radialGradient>`, `<filter>` o `<pattern>` referenciado con `url(#...)` debe generar `id` único por instancia con `useId()`, evitando colisiones al cambiar de escena o previsualizar fotogramas en Remotion Studio.
10. **Seguridad y verificación:** nunca incrustar ni imprimir `GEMINI_API_KEY`; comprobar `npm run lint`, `npx remotion compositions` e inspeccionar fotogramas clave antes de dar por terminado el episodio.

## Flujo en 5 pasos

1. **Selección de arco real con contexto → Guion + `voice.json`:** definir arco canónico con continuidad causal completa (`95–130 s` recomendados, ~`260–320` palabras) y guardar `src/whatif/<EpisodioId>/voice.json` con `"voice": "Charon"`, `"pauseTag": ""`, `"style"` narrativo de ritmo natural/fluido sin dramatización excesiva ni aceleración, y `"audioFile": "public/audio/<EpisodioId>.wav"`.
2. **Generar audio:** `python scripts/generar_voz.py --video <EpisodioId>`.
3. **Extraer tiempos reales:** `python scripts/alinear_tiempos.py --video <EpisodioId>` para fijar `timeline.ts` y `captions.ts` (`wordFrames`).
4. **Construir personajes, escenarios detallados y escenas por beats:** crear componentes propios en `src/whatif/<EpisodioId>/` asegurando cuerpo y extremidades completas, *z-order* estricto entre torso/brazos/manos, acabado cel-shaded multicapa realista, escenarios con profundidad, uniformes sin emblemas e IDs únicos, y registrar `<Composition>` bajo `<Folder name="WhatIf">` en `src/Root.tsx`.
5. **Verificar:** ejecutar `npm run lint`, `npx remotion compositions` y revisar fotogramas clave de cada escena.
