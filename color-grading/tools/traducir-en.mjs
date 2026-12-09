// Genera la versión en inglés del interactivo a partir de la española ya generada.
// Uso (desde la carpeta color-grading, después de build-interactivo.mjs): node tools/traducir-en.mjs
// Cada frase debe existir en la página española: si alguna cambió, el script se detiene
// en lugar de publicar una página a medio traducir.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "..", "public", "color-grading", "index.html");
const OUT = path.join(ROOT, "..", "public", "color-grading", "en", "index.html");

/** [español, inglés] — los nombres de controles siguen la versión inglesa de Lumetri Color. */
const T = [
  // Documento y encabezado
  ['<html lang="es">', '<html lang="en">'],
  ["<title>Proceso de color · interactivo</title>", "<title>Color process · interactive</title>"],
  ['<div class="box">CORRECCIÓN DE COLOR</div>', '<div class="box">COLOR GRADING</div>'],
  [
    "<p>Proceso LOG → REC.709 → GRADE en Lumetri Color (Premiere Pro). Cambia de etapa en los clips héroe y arrastra el divisor en cada clip para comparar el material LOG con el grade final. Todos los valores son los aplicados en el proyecto.</p>",
    "<p>LOG → REC.709 → GRADE process in Lumetri Color (Premiere Pro). Switch stages on the hero clips and drag the divider on each clip to compare the LOG footage with the final grade. All values are the ones applied in the project.</p>",
  ],
  ["<h2>Clips héroe · por etapas</h2>", "<h2>Hero clips · stage by stage</h2>"],
  ["<h2>Los 12 clips · antes / después</h2>", "<h2>All 12 clips · before / after</h2>"],

  // Datos: grupos, intención, punto de partida, ajustes por clip
  ['"name":"Lago"', '"name":"Lake"'],
  [
    "Calentar el atardecer del lago y quitar la dominante verde del ProRes RAW sin ensuciar la piel.",
    "Warm up the sunset over the lake and remove the green cast of the ProRes RAW without muddying the skin.",
  ],
  [
    "ProRes RAW decodificado en Premiere con el perfil de cámara; imagen plana, verdosa y con negros lavados.",
    "ProRes RAW decoded in Premiere with the camera profile; a flat, greenish image with washed-out blacks.",
  ],
  [
    "Piedra y tejas cálidas pero creíbles, cielo azul limpio y piel natural en las calles de Barichara.",
    "Warm but believable stone and roof tiles, a clean blue sky and natural skin in the streets of Barichara.",
  ],
  [
    "Apple Log: muy plano, negros en gris medio y colores apagados; base neutra, casi sin dominante.",
    "Apple Log: very flat, blacks at mid-gray and muted colors; a neutral base with almost no cast.",
  ],
  [
    "Romper el frío del S-Log del páramo: agua y cielo hacia un cian más profundo, vegetación hacia ocre.",
    "Break the coldness of the páramo S-Log: water and sky toward a deeper cyan, vegetation toward ochre.",
  ],
  [
    "S-Log de la Sony: dominante azul-cian fuerte, bajo contraste y vegetación verde-azulada.",
    "Sony S-Log: a strong blue-cyan cast, low contrast and blue-green vegetation.",
  ],
  ["contraluz al sol, se abre el primer plano", "backlit by the sun, the foreground is opened up"],
  ["la piedra se iba a naranja", "the stone was drifting orange"],
  ["farol a contraluz del cielo", "street lamp backlit against the sky"],
  ["interior con luz calida", "interior with warm light"],
  ["ladera en sombra", "hillside in shade"],
  ['"familia":"Rojos"', '"familia":"Reds"'],
  ['"familia":"Naranjas / piel"', '"familia":"Oranges / skin"'],
  ['"familia":"Amarillos"', '"familia":"Yellows"'],
  ['"familia":"Verdes"', '"familia":"Greens"'],
  ['"familia":"Cian"', '"familia":"Cyan"'],
  ['"familia":"Azules"', '"familia":"Blues"'],
  [
    "Curvas RGB, curvas de tono/saturación, ruedas de color, HSL secundaria, Look/LUT, Faded Film y Sharpen en neutro (comprobado en Lumetri).",
    "RGB curves, hue/saturation curves, color wheels, secondary HSL, Look/LUT, Faded Film and Sharpen left at neutral (checked in Lumetri).",
  ],

  // Nombres y descripciones de los controles
  [
    'const ES = { Exposure:"Exposición", Contrast:"Contraste", Highlights:"Resaltados", Shadows:"Sombras", Whites:"Blancos", Blacks:"Negros", Temperature:"Temperatura", Tint:"Matiz", Saturation:"Saturación", Vibrance:"Intensidad", Vignette:"Viñeta" };',
    'const ES = { Exposure:"Exposure", Contrast:"Contrast", Highlights:"Highlights", Shadows:"Shadows", Whites:"Whites", Blacks:"Blacks", Temperature:"Temperature", Tint:"Tint", Saturation:"Saturation", Vibrance:"Vibrance", Vignette:"Vignette" };',
  ],
  ['"Nivel general; deja los medios en clave baja como la referencia"', '"Overall level; keeps the midtones low-key like the reference"'],
  ['"Separa luces y sombras: saca la imagen del aspecto plano del LOG"', '"Separates lights and shadows: takes the image out of the flat LOG look"'],
  ['"Recupera detalle en cielo y reflejos"', '"Recovers detail in the sky and reflections"'],
  ['"Densidad de los tonos bajos"', '"Density of the low tones"'],
  ['"Fija el punto blanco: las altas llegan arriba"', '"Sets the white point: the highlights reach the top"'],
  ['"Fija el punto negro: negros densos"', '"Sets the black point: dense blacks"'],
  ['"Cálido (+) / frío (\\u2212): calienta toda la imagen"', '"Warm (+) / cool (\\u2212): warms the whole image"'],
  ['"Magenta (+) / verde (\\u2212): quita la dominante verde"', '"Magenta (+) / green (\\u2212): removes the green cast"'],
  ['"Saturación global (100 = sin cambio)"', '"Global saturation (100 = no change)"'],
  ['"Satura los colores apagados y protege la piel"', '"Saturates muted colors and protects skin tones"'],
  ['"Oscurece bordes y lleva la mirada al centro"', '"Darkens the edges and draws the eye to the center"'],

  // Corrección técnica
  ["Corrección técnica · Lumetri › Corrección básica › Luz", "Technical correction · Lumetri › Basic Correction › Light"],
  ["<b>Punto de partida:</b> ", "<b>Starting point:</b> "],
  ['" Sin LUT de entrada, HDR desactivado, secuencia Rec.709. "', '" No input LUT, HDR off, Rec.709 sequence. "'],
  [
    '"En esta etapa el color queda neutro (Temperatura 0, Matiz 0, Saturación 100): solo se fija el rango tonal.</div>"',
    '"At this stage color stays neutral (Temperature 0, Tint 0, Saturation 100): only the tonal range is set.</div>"',
  ],

  // Grade creativo
  ["Grade creativo · intención", "Creative grade · intent"],
  ["1 · Balance de color · Corrección básica › Color", "1 · Color balance · Basic Correction › Color"],
  ["2 · Creativa</div>", "2 · Creative</div>"],
  ['plain("Look / LUT creativo", "ninguno", "c")', 'plain("Creative Look / LUT", "none", "c")'],
  ['plain("Película desvaída", "0", "c")', 'plain("Faded Film", "0", "c")'],
  ['plain("Nitidez", "0", "c")', 'plain("Sharpen", "0", "c")'],
  ['plain("Saturación creativa", "100", "c")', 'plain("Creative saturation", "100", "c")'],
  ["3 · Viñeta</div>", "3 · Vignette</div>"],
  ['plain("Cantidad", ', 'plain("Amount", '],
  ['plain("Punto medio", ', 'plain("Midpoint", '],
  ['plain("Redondez", ', 'plain("Roundness", '],
  ['plain("Calado", ', 'plain("Feather", '],
  ["4 · Matices por color · cómo cambia cada familia (REC.709 → grade)", "4 · Hue by color · how each family shifts (REC.709 → grade)"],
  [
    '<span>Familia</span><span class="opt">Área</span><span>Giro de matiz</span><span>Saturación</span><span class="opt">Luz</span>',
    '<span>Family</span><span class="opt">Area</span><span>Hue shift</span><span>Saturation</span><span class="opt">Light</span>',
  ],
  ["'<div class=\"note\">Global: saturación ' + pct(m.global.sat) + \", luz \"", "'<div class=\"note\">Global: saturation ' + pct(m.global.sat) + \", light \""],
  [
    '" puntos. Área = parte del cuadro que ocupa cada familia; giro negativo = el color rota en el círculo cromático hacia el lado amarillo-rojo; positivo = hacia azul-magenta. "',
    '" points. Area = share of the frame each family covers; a negative shift = the color rotates on the color wheel toward yellow-red; positive = toward blue-magenta. "',
  ],
  [
    '"No se usaron curvas de matiz ni HSL secundaria: estos giros salen del balance cálido, el matiz magenta y la saturación actuando sobre cada color.</div>"',
    '"No hue curves or secondary HSL were used: these shifts come from the warm balance, the magenta tint and saturation acting on each color.</div>"',
  ],

  // Paso a paso
  ["Cómo llegar a este look · paso a paso", "How to get this look · step by step"],
  ['"<li>Secuencia Rec.709, Lumetri Color en el clip, <b>sin LUT de entrada</b>.</li>"', '"<li>Rec.709 sequence, Lumetri Color on the clip, <b>no input LUT</b>.</li>"'],
  ['"<li><b>Rango tonal</b> (Luz): Contraste "', '"<li><b>Tonal range</b> (Light): Contrast "'],
  ['", Negros "', '", Blacks "'],
  ['", Blancos "', '", Whites "'],
  ['"; luego Resaltados "', '"; then Highlights "'],
  ['" y Sombras "', '" and Shadows "'],
  ['"<li><b>Nivel</b>: Exposición "', '"<li><b>Level</b>: Exposure "'],
  ['" hasta que los medios queden en clave baja.</li>"', '" until the midtones sit low-key.</li>"'],
  ['"<li><b>Balance</b> (Color): Temperatura "', '"<li><b>Balance</b> (Color): Temperature "'],
  ['" y Matiz "', '" and Tint "'],
  ['"; Saturación "', '"; Saturation "'],
  ['"<li><b>Creativa</b>: Intensidad "', '"<li><b>Creative</b>: Vibrance "'],
  ['"; sin Look.</li>"', '"; no Look.</li>"'],
  ['"<li><b>Viñeta</b>: Cantidad "', '"<li><b>Vignette</b>: Amount "'],
  ['", punto medio "', '", midpoint "'],
  ['", calado "', '", feather "'],
  ['"<li><b>Copiar</b> el Lumetri al resto de clips del grupo"', '"<li><b>Copy</b> the Lumetri effect to the other clips in the group"'],
  ['" y retocar por clip: "', '" and adjust per clip: "'],
  ["<div class=\"note\">Sin usar: '", "<div class=\"note\">Not used: '"],

  // Clips héroe y cuadrícula
  ['aria-label="Etapa"', 'aria-label="Stage"'],
  ['<button data-s="mid">Corrección · REC.709</button>', '<button data-s="mid">Correction · REC.709</button>'],
  ['<button data-s="split">Dividido</button>', '<button data-s="split">Split</button>'],
  ['alt="${id} corrección REC.709"', 'alt="${id} REC.709 correction"'],
  ["Material original de cámara · sin ajustes", "Original camera footage · no adjustments"],
  ["<span>AJUSTE POR CLIP</span>", "<span>PER-CLIP ADJUSTMENT</span>"],
  ['aria-label="Comparar LOG y grade de ${c}"', 'aria-label="Compare LOG and grade of ${c}"'],
  ['" · héroe"', '" · hero"'],
  ["// ---- héroes ----", "// ---- hero clips ----"],
  ["// ---- 12 clips con cortinilla ----", "// ---- 12 clips with wipe ----"],
];

let html = fs.readFileSync(SRC, "utf8");
const missing = [];
for (const [es, en] of T) {
  if (!html.includes(es)) missing.push(es);
  else html = html.split(es).join(en);
}
if (missing.length) {
  console.error("Frases que ya no están en la página española (actualiza la tabla T):\n- " + missing.join("\n- "));
  process.exit(1);
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, html);
console.log("ok public/color-grading/en/index.html");
