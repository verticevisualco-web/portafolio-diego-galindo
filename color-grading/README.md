# Proceso de color grading · interactivo

Página interactiva que muestra el revelado de color de 12 clips en LOG (lago, Barichara y páramo) con Lumetri Color en Premiere Pro: LOG → corrección técnica REC.709 → grade creativo.

- **Página publicada:** `public/color-grading/index.html` → en el sitio, `/color-grading/index.html` (se ve dentro de `/color`).
- **Versión en inglés:** `public/color-grading/en/index.html` (se ve dentro de `/en/color`), generada a partir de la española con `tools/traducir-en.mjs`.
  Es un único archivo autocontenido (imágenes incrustadas en base64), así que también funciona abierto suelto o enviado por correo.
- Para cada clip héroe muestra los valores de la corrección técnica, el grade creativo (balance, creativa, viñeta), los matices por familia de color medidos y la receta paso a paso.

## Contenido de esta carpeta

| Ruta | Qué es |
|---|---|
| `assets/recetas.json` | Valores de Lumetri por grupo de cámara, ajustes por clip, intención del look y punto de partida |
| `assets/recetas_v2.json` | Registro legible del regrade v2 (cambios respecto a v1) |
| `assets/matices.json` | Cambio medido por familia de color (área, giro de matiz, saturación, luz) entre REC.709 y grade de cada héroe |
| `assets/web/*.jpg` | Fotogramas de 1280 px por clip y etapa (`_log`, `_mid` solo héroes, `_grade`) |
| `tools/build-interactivo.mjs` | Genera `public/color-grading/index.html` a partir de los JSON y los fotogramas |
| `tools/traducir-en.mjs` | Genera la versión en inglés (`public/color-grading/en/index.html`) traduciendo la española frase a frase; se detiene si alguna frase ya no existe |
| `tools/analizar-matices.py` | Recalcula `assets/matices.json` (Python con numpy y Pillow) |

## Regenerar

```bash
cd color-grading
python tools/analizar-matices.py C029 HLQR7670 C3698   # solo si cambia el grade
node tools/build-interactivo.mjs
node tools/traducir-en.mjs   # versión en inglés; si falla, actualiza su tabla de traducciones
```

El `matices.json` publicado se midió sobre los fotogramas a 1920 px; si se recalcula con las copias de 1280 px de `assets/web`, las cifras pueden variar ligeramente.
