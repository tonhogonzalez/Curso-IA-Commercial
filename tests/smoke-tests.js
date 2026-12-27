/**
 * CURSO IA COMMERCIAL - Smoke Tests
 * Verifica que todas las páginas HTML cargan correctamente y que los módulos JS
 * no lanzan errores de inicialización.
 * 
 * Ejecutar con: node tests/smoke-tests.js
 * 
 * Usa Node.js FS para verificar estructura y parseo básico de HTML.
 * Para tests en navegador real, se recomienda Playwright o Puppeteer.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

let passed = 0;
let failed = 0;
const errors = [];

function assert(condition, message) {
  if (condition) {
    passed++;
    console.log(`  ✅ ${message}`);
  } else {
    failed++;
    errors.push(message);
    console.log(`  ❌ ${message}`);
  }
}

function fileExists(relativePath) {
  return fs.existsSync(path.join(ROOT, relativePath));
}

function readFile(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf-8');
}

// ============================
// 1. Estructura de archivos
// ============================
console.log('\n📁 1. VERIFICACIÓN DE ESTRUCTURA DE ARCHIVOS\n');

const requiredFiles = [
  'index.html',
  'recursos.html',
  'examen.html',
  'muro.html',
  'manifest.json',
  'sw.js',
  'css/styles.css',
  'js/main.js',
  'js/simulations.js',
  'js/simulations-advanced.js',
  'js/exam-data.js',
  'js/exam-engine.js',
  'js/quiz.js',
  'js/flashcards.js',
  'js/search.js',
  'js/search-worker.js',
  'js/highlighter.js',
  'js/muro.js',
  'js/tts.js',
  'js/glossary.js',
  'js/playground.js',
  'js/diagrams.js',
  'js/ai-tutor.js',
  'js/text-zoom.js',
  'js/concept-map.js',
  'js/achievements.js',
  'js/annotations.js',
  'js/model-compare.js',
  'cuadernos/01-pep-martorell.html',
  'cuadernos/02-javier-ideami.html',
  'cuadernos/03-compendio-tecnico.html',
  'cuadernos/04-el-universo-del-transformer.html',
  'cuadernos/05-paradigmas-y-computacion.html',
  'cuadernos/06-m365-copilot-banca-comercial.html',
  'cuadernos/07-migracion-chatgpt-copilot-m365.html',
  'cuadernos/08-agente-copilot-confluence-po-tier1.html',
  'cuadernos/09-agentes-m365-copilot-ui-pptx-xlsx.html',
  'cuadernos/10-agentes-vscode-ux-dashboards.html',
  'cuadernos/11-ingenieria-visual-databricks-m365-vscode.html',
  'cuadernos/12-spec-driven-analytics-databricks.html',
  'cuadernos/13-autoresearch-ratchet-pyspark-databricks.html',
  'cuadernos/14-presentaciones-cinematograficas-scrolltide.html',
  'cuadernos/15-arquitectura-chatbot-agentes-a2a-commercial.html',
  'cuadernos/16-consultoria-decks-hire-your-mck-vscode.html',
  'cuadernos/17-sistema-editorial-folio-anti-slop.html',
  'assets/m365-agents/M365_Agent_Frontend_Design_UI.zip',
  'assets/m365-agents/M365_Agent_PPTX_Executive.zip',
  'assets/m365-agents/M365_Agent_XLSX_Architect.zip',
  'assets/autoresearch-pyspark/Autoresearch_PySpark_Databricks_Kit.zip',
  'assets/hire-your-mck-vscode/Hire_Your_McK_VSCode_ES_Kit.zip',
  'assets/folio-kit/Kit_Folio_Universal_VSCode_M365.zip',
  'skills/m365-agents-suite/PROMPTS_MAESTROS_3_AGENTES_M365.md',
  'presentacion-ridge-ia-digital-commercial.html',
  'cuadernos/_template.html'
];

requiredFiles.forEach(file => {
  assert(fileExists(file), `Archivo existe: ${file}`);
});

// ============================
// 2. HTML válido (basic checks)
// ============================
console.log('\n🔍 2. VERIFICACIÓN DE HTML\n');

const htmlFiles = [
  'index.html', 'recursos.html', 'examen.html', 'muro.html',
  'cuadernos/01-pep-martorell.html', 'cuadernos/02-javier-ideami.html',
  'cuadernos/03-compendio-tecnico.html', 'cuadernos/04-el-universo-del-transformer.html',
  'cuadernos/05-paradigmas-y-computacion.html', 'cuadernos/06-m365-copilot-banca-comercial.html',
  'cuadernos/07-migracion-chatgpt-copilot-m365.html', 'cuadernos/08-agente-copilot-confluence-po-tier1.html',
  'cuadernos/09-agentes-m365-copilot-ui-pptx-xlsx.html',
  'cuadernos/10-agentes-vscode-ux-dashboards.html',
  'cuadernos/11-ingenieria-visual-databricks-m365-vscode.html',
  'cuadernos/12-spec-driven-analytics-databricks.html',
  'cuadernos/13-autoresearch-ratchet-pyspark-databricks.html',
  'cuadernos/14-presentaciones-cinematograficas-scrolltide.html',
  'cuadernos/15-arquitectura-chatbot-agentes-a2a-commercial.html',
  'cuadernos/16-consultoria-decks-hire-your-mck-vscode.html',
  'cuadernos/17-sistema-editorial-folio-anti-slop.html'
];

htmlFiles.forEach(file => {
  if (!fileExists(file)) return;
  const content = readFile(file);
  
  assert(content.includes('<!DOCTYPE html>'), `${file}: tiene DOCTYPE`);
  assert(content.includes('<html lang="es">'), `${file}: tiene lang="es"`);
  assert(content.includes('<meta charset="UTF-8">'), `${file}: tiene charset UTF-8`);
  assert(content.includes('viewport'), `${file}: tiene meta viewport`);
  assert(content.includes('</html>'), `${file}: cierra tag html`);
  assert(content.includes('manifest.json'), `${file}: enlaza manifest.json`);
  const htmlNoScripts = content.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const openIframes = (htmlNoScripts.match(/<iframe\b/gi) || []).length;
  const closeIframes = (htmlNoScripts.match(/<\/iframe>/gi) || []).length;
  assert(openIframes === closeIframes, `${file}: tags <iframe> balanceados (${openIframes}/${closeIframes})`);
});

// ============================
// 3. Script tags completos
// ============================
console.log('\n📜 3. VERIFICACIÓN DE SCRIPT TAGS\n');

// Cuadernos deben tener annotations.js y achievements.js
const cuadernoFiles = [
  'cuadernos/01-pep-martorell.html', 'cuadernos/02-javier-ideami.html',
  'cuadernos/03-compendio-tecnico.html', 'cuadernos/04-el-universo-del-transformer.html',
  'cuadernos/05-paradigmas-y-computacion.html', 'cuadernos/06-m365-copilot-banca-comercial.html',
  'cuadernos/07-migracion-chatgpt-copilot-m365.html', 'cuadernos/08-agente-copilot-confluence-po-tier1.html',
  'cuadernos/09-agentes-m365-copilot-ui-pptx-xlsx.html',
  'cuadernos/10-agentes-vscode-ux-dashboards.html',
  'cuadernos/11-ingenieria-visual-databricks-m365-vscode.html',
  'cuadernos/12-spec-driven-analytics-databricks.html',
  'cuadernos/13-autoresearch-ratchet-pyspark-databricks.html',
  'cuadernos/14-presentaciones-cinematograficas-scrolltide.html',
  'cuadernos/15-arquitectura-chatbot-agentes-a2a-commercial.html',
  'cuadernos/16-consultoria-decks-hire-your-mck-vscode.html',
  'cuadernos/17-sistema-editorial-folio-anti-slop.html'
];

cuadernoFiles.forEach(file => {
  if (!fileExists(file)) return;
  const content = readFile(file);
  assert(content.includes('annotations.js'), `${file}: incluye annotations.js`);
  assert(content.includes('achievements.js'), `${file}: incluye achievements.js`);
  assert(content.includes('quiz.js'), `${file}: incluye quiz.js`);
  assert(content.includes('main.js'), `${file}: incluye main.js`);
});

// Index debe tener concept-map y achievements
{
  const content = readFile('index.html');
  assert(content.includes('concept-map.js'), 'index.html: incluye concept-map.js');
  assert(content.includes('achievements.js'), 'index.html: incluye achievements.js');
  assert(content.includes('concept-map-target'), 'index.html: tiene concept-map-target div');
}

// Recursos debe tener nuevos simuladores y model-compare
{
  const content = readFile('recursos.html');
  assert(content.includes('simulations-advanced.js'), 'recursos.html: incluye simulations-advanced.js');
  assert(content.includes('model-compare.js'), 'recursos.html: incluye model-compare.js');
  assert(content.includes('backprop-visualizer-target'), 'recursos.html: tiene backprop target div');
  assert(content.includes('gradient-descent-target'), 'recursos.html: tiene gradient-descent target div');
  assert(content.includes('model-compare-target'), 'recursos.html: tiene model-compare target div');
  assert(content.includes('rope-visualizer-target'), 'recursos.html: tiene rope-visualizer target div');
  assert(content.includes('moe-router-target'), 'recursos.html: tiene moe-router target div');
  assert(content.includes('attention-variants-target'), 'recursos.html: tiene attention-variants target div');
  assert(content.includes('lora-visualizer-target'), 'recursos.html: tiene lora-visualizer target div');
  assert(content.includes('13 Simuladores'), 'recursos.html: badge muestra 13 simuladores');
}

// ============================
// 4. JS sintaxis (basic check)
// ============================
console.log('\n⚙️  4. VERIFICACIÓN DE SINTAXIS JS\n');

const jsFiles = [
  'js/simulations-advanced.js',
  'js/concept-map.js',
  'js/achievements.js',
  'js/annotations.js',
  'js/model-compare.js',
  'js/ai-tutor.js',
  'js/exam-engine.js',
  'js/muro.js'
];

jsFiles.forEach(file => {
  if (!fileExists(file)) return;
  const content = readFile(file);
  
  // Basic structural checks
  assert(content.includes("'use strict'"), `${file}: usa strict mode`);
  assert(content.length > 1000, `${file}: tiene contenido sustancial (${content.length} bytes)`);
  
  // Accurate syntax check using Node vm module
  let syntaxOk = true;
  let syntaxErr = '';
  try {
    const vm = require('vm');
    new vm.Script(content, { filename: file });
  } catch (e) {
    syntaxOk = false;
    syntaxErr = e.message;
  }
  assert(syntaxOk, `${file}: sintaxis JS válida (AST parse) ${syntaxErr ? '- ' + syntaxErr : ''}`);
});

// ============================
// 5. PWA Manifest
// ============================
console.log('\n📱 5. VERIFICACIÓN DE PWA\n');

{
  const content = readFile('manifest.json');
  let manifest;
  try {
    manifest = JSON.parse(content);
    assert(true, 'manifest.json: es JSON válido');
  } catch (e) {
    assert(false, `manifest.json: error de parseo JSON: ${e.message}`);
  }

  if (manifest) {
    assert(manifest.name && manifest.name.length > 0, 'manifest.json: tiene name');
    assert(manifest.short_name && manifest.short_name.length > 0, 'manifest.json: tiene short_name');
    assert(manifest.start_url, 'manifest.json: tiene start_url');
    assert(manifest.display === 'standalone', 'manifest.json: display = standalone');
    assert(manifest.icons && manifest.icons.length >= 5, `manifest.json: tiene ${manifest.icons?.length || 0} iconos (mínimo 5)`);
    assert(manifest.lang === 'es', 'manifest.json: lang = es');
    assert(manifest.shortcuts && manifest.shortcuts.length >= 3, `manifest.json: tiene ${manifest.shortcuts?.length || 0} shortcuts`);
  }
}

// Service Worker
{
  const content = readFile('sw.js');
  assert(content.includes('simulations-advanced.js'), 'sw.js: cachea simulations-advanced.js');
  assert(content.includes('concept-map.js'), 'sw.js: cachea concept-map.js');
  assert(content.includes('achievements.js'), 'sw.js: cachea achievements.js');
  assert(content.includes('annotations.js'), 'sw.js: cachea annotations.js');
  assert(content.includes('model-compare.js'), 'sw.js: cachea model-compare.js');
  assert(content.includes('katex'), 'sw.js: cachea KaTeX CDN');
}

// ============================
// 6. CSS Responsive
// ============================
console.log('\n🎨 6. VERIFICACIÓN DE CSS RESPONSIVE\n');

{
  const content = readFile('css/styles.css');
  assert(content.includes('prefers-reduced-motion'), 'styles.css: tiene prefers-reduced-motion');
  assert(content.includes('max-width: 480px'), 'styles.css: tiene breakpoint 480px (extra small)');
  assert(content.includes('max-width: 768px'), 'styles.css: tiene breakpoint 768px (mobile)');
  assert(content.includes('mobile-open'), 'styles.css: tiene clase mobile-open para nav');
  assert(content.includes('skip-to-content'), 'styles.css: tiene skip-to-content accesibilidad');
  assert(content.includes('focus-visible'), 'styles.css: tiene estilos focus-visible');
}

// ============================
// 7. Bóveda Scrolltide (92 .mp4 limpios + 92 posters + sintaxis JS inline)
// ============================
console.log('\n🎬 7. VERIFICACIÓN DE SCROLLTIDE STUDIO & VÍDEOS .MP4 LIMPIOS\n');

const scrolltideSlugs = [
  // 37 Plantillas Hero .MP4 Limpias
  'ridge', 'zephyr', 'synapse', 'selene', 'helix', 'nebula', 'dune', 'rednova',
  'aurora', 'glacier', 'eclipse', 'nocturne', 'meridian', 'kage', 'anchor',
  'clover', 'ember', 'frost', 'tide', 'comet', 'tundra', 'twilight', 'oasis',
  'monsoon', 'harbor', 'aethera', 'monoio', 'glowinn', 'lagoon-hero', 'brook',
  'prairie', 'meadow', 'willow', 'arbor', 'orchid', 'garden', 'flying-garden',
  // 55 Shaders Abstractos .MP4 Limpios
  'shader-chrome', 'shader-chrome-gold', 'shader-chrome-melt', 'shader-chrome-oil', 'shader-chrome-rose',
  'shader-halftone', 'shader-halftone-cyan', 'shader-halftone-sun', 'shader-halftone-forest', 'shader-halftone-mono',
  'shader-cobalt', 'shader-cell', 'shader-cell-violet', 'shader-cell-slate', 'shader-cell-amber', 'shader-cell-coral',
  'shader-aurora-noir', 'shader-aurora-solar', 'shader-aurora-ice', 'shader-aurora-rose', 'shader-aurora-veil',
  'shader-noir-mesh', 'shader-dusk-mesh', 'shader-mesh-drift', 'shader-mesh-ocean', 'shader-mesh-arctic',
  'shader-mesh-indigo', 'shader-mesh-sunset', 'shader-mesh-neon', 'shader-mesh-plum', 'shader-mesh-rust',
  'shader-mesh-mocha', 'shader-mesh-sage', 'shader-mesh-matcha', 'shader-mesh-lavender', 'shader-mesh-citrus',
  'shader-mesh-sorbet', 'shader-mesh-candy', 'shader-mesh-blush', 'shader-mint-haze',
  'shader-magma-flow', 'shader-jade-flow', 'shader-orchid-flow', 'shader-ash-flow',
  'shader-flame-azure', 'shader-flame-violet', 'shader-flame-viridian', 'shader-flame-mono', 'shader-flame-ember',
  'shader-swirl-tide', 'shader-swirl-mono', 'shader-swirl-rose', 'shader-swirl-citrus', 'shader-swirl-band',
  'shader-ember-wash'
];

scrolltideSlugs.forEach(slug => {
  assert(fileExists(`assets/scrolltide/${slug}.mp4`), `Vídeo limpio existe: assets/scrolltide/${slug}.mp4`);
  assert(fileExists(`assets/scrolltide/${slug}-poster.jpg`), `Poster limpio existe: assets/scrolltide/${slug}-poster.jpg`);
});

['presentacion-ridge-ia-digital-commercial.html', 'cuadernos/14-presentaciones-cinematograficas-scrolltide.html'].forEach(file => {
  const html = readFile(file);
  assert(!html.includes('r2.dev/previews/'), `${file}: no utiliza vídeos con texto quemado (r2.dev/previews/)`);
  const vm = require('vm');
  const inlineScripts = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)];
  assert(inlineScripts.length > 0, `${file}: contiene bloque <script> inline`);
  inlineScripts.forEach((m, idx) => {
    let ok = true, err = '';
    try { new vm.Script(m[1], { filename: `${file}#inline-${idx}` }); } catch (e) { ok = false; err = e.message; }
    assert(ok, `${file}: sintaxis JS inline #${idx + 1} válida (AST parse)${err ? ' - ' + err : ''}`);
  });
});

// Verificación específica Cuaderno 09 (Suite 3 Agentes M365 Copilot: JSON + JS AST + Prompts)
(function checkCuaderno09() {
  const c09Path = 'cuadernos/09-agentes-m365-copilot-ui-pptx-xlsx.html';
  if (!fileExists(c09Path)) return;
  const html = readFile(c09Path);
  const vm = require('vm');
  const jsonMatch = html.match(/<script type="application\/json" id="c14-agents-data">([\s\S]*?)<\/script>/);
  assert(!!jsonMatch, `${c09Path}: contiene bloque JSON #c14-agents-data`);
  if (jsonMatch) {
    let parsed = null;
    try { parsed = JSON.parse(jsonMatch[1]); } catch (e) {}
    assert(!!parsed && Array.isArray(parsed.agents) && parsed.agents.length === 3, `${c09Path}: JSON válido con exactamente 3 agentes declarativos`);
    if (parsed && Array.isArray(parsed.agents)) {
      parsed.agents.forEach(a => {
        assert(a.instructionsOriginal.length > 0 && a.instructionsOriginal.length < 8000, `${c09Path}: ${a.key} instrucciones originales < 8.000 chars (${a.instructionsOriginal.length})`);
        assert(a.instructionsExtended.length > 0 && a.instructionsExtended.length < 8000, `${c09Path}: ${a.key} instrucciones extendidas < 8.000 chars (${a.instructionsExtended.length})`);
      });
    }
    assert(!!parsed && Array.isArray(parsed.prompts) && parsed.prompts.length === 12, `${c09Path}: contiene exactamente 12 Mega-Prompts`);
    if (parsed && Array.isArray(parsed.prompts)) {
      parsed.prompts.forEach(p => {
        assert(p.lines >= 75 && p.chars >= 5500 && p.prompt.includes('=== CONTEXTO DEL PROYECTO'), `${c09Path}: Mega-Prompt ${p.code} cumple >=75 líneas (${p.lines}), >=5500 chars (${p.chars}) y bloque contexto`);
      });
    }
  }
  const inlineJsScripts = [...html.matchAll(/<script(?![^>]*src=)(?![^>]*type="application\/json")[^>]*>([\s\S]*?)<\/script>/gi)];
  assert(inlineJsScripts.length > 0, `${c09Path}: contiene bloque <script> JS inline`);
  inlineJsScripts.forEach((m, idx) => {
    let ok = true, err = '';
    try { new vm.Script(m[1], { filename: `${c09Path}#inline-${idx}` }); } catch (e) { ok = false; err = e.message; }
    assert(ok, `${c09Path}: sintaxis JS inline #${idx + 1} válida (AST parse)${err ? ' - ' + err : ''}`);
  });
})();

// Verificación específica Cuaderno 13 (Autoresearch PySpark -> Databricks)
(function checkCuaderno13() {
  const c13Path = 'cuadernos/13-autoresearch-ratchet-pyspark-databricks.html';
  if (!fileExists(c13Path)) return;
  const html = readFile(c13Path);
  const vm = require('vm');
  const jsonMatch = html.match(/<script type="application\/json" id="ar-kit-data">([\s\S]*?)<\/script>/);
  assert(!!jsonMatch, `${c13Path}: contiene bloque JSON #ar-kit-data`);
  if (jsonMatch) {
    let parsed = null;
    try { parsed = JSON.parse(jsonMatch[1]); } catch (e) {}
    assert(!!parsed && Array.isArray(parsed) && parsed.length === 12, `${c13Path}: JSON válido con exactamente 12 ficheros del kit`);
    if (Array.isArray(parsed)) {
      parsed.forEach(item => {
        const diskPath = `skills/autoresearch-pyspark-databricks/${item.path}`;
        assert(fileExists(diskPath), `${c13Path}: existe fichero espejo en disco ${diskPath}`);
      });
    }
  }
  const inlineJsScripts = [...html.matchAll(/<script(?![^>]*src=)(?![^>]*type="application\/json")[^>]*>([\s\S]*?)<\/script>/gi)];
  assert(inlineJsScripts.length > 0, `${c13Path}: contiene bloque <script> JS inline`);
  inlineJsScripts.forEach((m, idx) => {
    let ok = true, err = '';
    try { new vm.Script(m[1], { filename: `${c13Path}#inline-${idx}` }); } catch (e) { ok = false; err = e.message; }
    assert(ok, `${c13Path}: sintaxis JS inline #${idx + 1} válida (AST parse)${err ? ' - ' + err : ''}`);
  });
})();

// Verificación específica Cuaderno 16 (hire-your-mck VS Code ES/€)
(function checkCuaderno16() {
  const c16Path = 'cuadernos/16-consultoria-decks-hire-your-mck-vscode.html';
  if (!fileExists(c16Path)) return;
  const html = readFile(c16Path);
  const vm = require('vm');
  const jsonMatch = html.match(/<script type="application\/json" id="mck-kit-data">([\s\S]*?)<\/script>/);
  assert(!!jsonMatch, `${c16Path}: contiene bloque JSON #mck-kit-data`);
  if (jsonMatch) {
    let parsed = null;
    try { parsed = JSON.parse(jsonMatch[1]); } catch (e) {}
    assert(!!parsed && Array.isArray(parsed) && parsed.length === 12, `${c16Path}: JSON válido con exactamente 12 ficheros del kit`);
    if (Array.isArray(parsed)) {
      parsed.forEach(item => {
        const diskPath = `skills/hire-your-mck-vscode/${item.path}`;
        assert(fileExists(diskPath), `${c16Path}: existe fichero espejo en disco ${diskPath}`);
        if (fileExists(diskPath)) {
          assert(readFile(diskPath) === item.content, `${c16Path}: contenido coincide byte a byte con ${diskPath}`);
        }
      });
    }
  }
  const inlineJsScripts = [...html.matchAll(/<script(?![^>]*src=)(?![^>]*type="application\/json")[^>]*>([\s\S]*?)<\/script>/gi)];
  assert(inlineJsScripts.length > 0, `${c16Path}: contiene bloque <script> JS inline`);
  inlineJsScripts.forEach((m, idx) => {
    let ok = true, err = '';
    try { new vm.Script(m[1], { filename: `${c16Path}#inline-${idx}` }); } catch (e) { ok = false; err = e.message; }
    assert(ok, `${c16Path}: sintaxis JS inline #${idx + 1} válida (AST parse)${err ? ' - ' + err : ''}`);
  });
})();

// Integridad global de enlaces y cobertura 01-15
(function checkOrderAndLinks() {
  const legacySlugs = [
    'cuadernos/08-agentes-',
    'cuadernos/09-ingenieria-',
    'cuadernos/10-spec-',
    'cuadernos/11-presentaciones-',
    'cuadernos/12-arquitectura-',
    'cuadernos/13-agente-',
    'cuadernos/14-agentes-',
    'cuadernos/15-autoresearch-'
  ];
  const filesToScan = ['index.html', 'recursos.html', 'sw.js', 'js/main.js', 'js/concept-map.js', 'js/quiz.js', ...cuadernoFiles];
  filesToScan.forEach(f => {
    if (!fileExists(f)) return;
    const txt = readFile(f);
    legacySlugs.forEach(slug => {
      assert(!txt.includes(slug), `${f}: sin enlaces rotos al slug antiguo (${slug})`);
    });
  });

  const quizTxt = readFile('js/quiz.js');
  const mainTxt = readFile('js/main.js');
  cuadernoFiles.forEach(f => {
    const id = f.replace('cuadernos/', '').replace('.html', '');
    assert(quizTxt.includes(`"${id}"`), `js/quiz.js contiene cuestionario para ${id}`);
    assert(mainTxt.includes(`${id}.html`), `js/main.js incluye paginación para ${id}.html`);
  });
})();

// ============================
// Resumen
// ============================
console.log('\n' + '='.repeat(50));
console.log(`\n📊 RESULTADOS: ${passed} pasaron, ${failed} fallaron de ${passed + failed} tests\n`);

if (errors.length > 0) {
  console.log('❌ Fallos:');
  errors.forEach(e => console.log(`   • ${e}`));
}

console.log('');
process.exit(failed > 0 ? 1 : 0);
