# Fábrica de Videos Verticales (Remotion)

Proyecto en **Remotion** (`1080×1920`, `60 fps`) para producir videos verticales estilo documental explicativo con **ilustración vectorial SVG/React 100 % procedural**, subtítulos cinéticos palabra por palabra y narración generada con Gemini TTS (`Fenrir` en español latinoamericano natural).

---

## Proyectos disponibles en Remotion Studio

| ID de composición | Tema | Duración | Audio |
| :--- | :--- | :--- | :--- |
| `VideoViralBase` | ¿Qué pasaría si dejaras de dormir 72 horas? | `70.18 s` (`4211` frames) | `public/audio/VideoViralBase.wav` |
| `Gravedad5Segundos` | ¿Qué pasaría si no hubiera gravedad por 5 segundos? | `61.83 s` (`3710` frames) | `public/audio/Gravedad5Segundos.wav` |
| `SolApagado` | ¿Qué pasaría si el Sol se apagara de repente? | `54.18 s` (`3251` frames) | `public/audio/SolApagado.wav` |

---

## Estructura del repositorio

```text
c:\videos\mi-video2\
├── .env                                 # GEMINI_API_KEY=... (ignorado por Git)
├── .agents/skills/viral-video-factory/  # Reglas y flujo estándar para el asistente
├── public/audio/                        # Audios WAV mono 24 kHz alineados a 60 fps
├── scripts/
│   ├── generar_voz.py                   # Genera el WAV con Gemini TTS (Fenrir latino natural)
│   └── alinear_tiempos.py               # Extrae onsets RMS y marcas por palabra (faster-whisper)
└── src/
    ├── Root.tsx                         # Registra todos los videos bajo <Folder name="Videos">
    ├── shared/                          # Sistema visual común reutilizable
    │   ├── BackgroundScene.tsx          # Atmósferas, haces de luz, partículas y grano
    │   ├── Character.tsx                # Personaje base (uso opcional cuando encaje)
    │   ├── KineticCaptions.tsx          # Subtítulos cinéticos palabra por palabra
    │   ├── SeriesHud.tsx                # HUD inferior con progreso y cronómetro
    │   ├── StatBadge.tsx                # Cápsulas flotantes con spring()
    │   ├── audioDuration.ts             # Calcula durationInFrames exacto desde el WAV
    │   └── anim.ts                      # Utilidades deterministas (seeded, clamp01, bell...)
    └── videos/
        └── <VideoId>/
            ├── voice.json               # Guion por escenas y configuración de voz
            ├── timeline.ts              # Cortes de escena y constantes de beats
            ├── captions.ts              # Bloques de subtítulos con wordFrames
            ├── <VideoId>.tsx            # Composición principal
            ├── components/              # Personajes y elementos SVG propios de ese tema
            └── scenes/                  # Escenas explicativas divididas por beats
```

---

## Comandos frecuentes

### Abrir Remotion Studio (previsualizar todos los proyectos)
```powershell
npm run dev
```

### Verificar TypeScript, ESLint y composiciones
```powershell
npm run lint
npx remotion compositions
```

### Generar narración (`Fenrir` latino natural)
Requiere `GEMINI_API_KEY` en `.env` (o variable de entorno) y `google-genai` en Python:
```powershell
python scripts/generar_voz.py --video <VideoId>
```

### Extraer tiempos reales por palabra y bloque de habla
Requiere `faster-whisper` y `numpy` en Python:
```powershell
python scripts/alinear_tiempos.py --video <VideoId>
```

### Exportar a MP4
```powershell
npx remotion render <VideoId> out/<VideoId>.mp4
```

---

## Estándar para cada video nuevo

1. **Idea → Guion (`voice.json`):** ~130–160 palabras en 5–6 escenas (~50–65 s): Gancho (0–7 s) + 4 escenas de desarrollo explicativo puro + Cierre documental directo (4–6 s rematando con una conclusión para el espectador tipo *"Así que ya sabes..."* o *"La próxima vez que..."*, sin CTAs genéricos ni preguntas meta), usando `<long pause>` entre bloques.
2. **Audio + Alineación:** ejecutar `generar_voz.py` y `alinear_tiempos.py` para fijar `SCENE_CUTS`, `TOTAL_FRAMES` y `wordFrames` reales.
3. **Escenarios cambiantes, acabado volumétrico, integridad física y coherencia causal (cero look plano o de diapositiva):** diseñar escenarios naturales propios de cada escena (pudiendo cambiar de lugar dentro de la misma escena) con **gradientes multicapa en piel, ojos, cabello, ropa y entorno, sombras proyectadas, reflejos, halos de luz, partículas atmosféricas sutiles y viñeta** adaptados a la iluminación real del lugar. Todo elemento y personaje debe estar completo y físicamente apoyado (cuerpo completo con piernas/calzado en planos abiertos; encuadres parciales solo cuando un objeto físico en primer plano los ocluye naturalmente), guardando coherencia lógica con la premisa del video y accionando físicamente según la narración. Subtítulos limpios palabra por palabra sin recuadros ni puntos en las esquinas.
4. **Escenas por beats (sin loops tipo GIF):** cada escena debe avanzar visualmente en 2–4 sub-beats sincronizados con cada frase del narrador.
5. **QA:** pasar `npm run lint` y revisar fotogramas clave antes del render final.
