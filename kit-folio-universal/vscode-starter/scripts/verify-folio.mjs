#!/usr/bin/env node
/**
 * verify-folio.mjs — Validador QA automático para informes HTML «Folio Completo»
 * Sin dependencias externas (Node.js ESM estándar).
 *
 * Uso:
 *   node scripts/verify-folio.mjs <ruta-al-archivo.html>
 *
 * Códigos de salida:
 *   0 -> 0 fallos (FAIL). Puede incluir avisos (WARN) no bloqueantes.
 *   1 -> 1 o más fallos (FAIL) o error de uso/archivo.
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const REQUIRED_THEMES = [
  'lavender-press',
  'newsprint',
  'night-edition',
  'gazette-mono',
  'swiss-poster',
  'forest-ochre',
  'riso-pastel'
];

// Símbolos tipográficos, flechas y formas geométricas permitidos en UI editorial
const ALLOWED_TYPOGRAPHIC_SYMBOLS = new Set([
  '↑', '↓', '→', '←', '↕', '↔', '↖', '↗', '↘', '↙',
  '✓', '✔', '✕', '✖', '×', '!', '—', '–', '·', '•',
  '■', '●', '▲', '◆', '⬟', '○', '□', '△', '◇',
  '▪', '▫', '▶', '◀', '▼', '►', '◄', '▸', '◂', '▾', '▴',
  '⌘', '⌥', '⇧', '⏎', '⌫', '©', '®', '™', '§', '†', '‡', '±', '≈', '≠', '≤', '≥', 'Δ', 'Σ'
]);

const FORBIDDEN_CHART_CDNS = [
  { name: 'ECharts', re: /\becharts(?:\.min)?\.js\b|\/echarts[@/]/i },
  { name: 'Chart.js', re: /\bchart(?:\.umd|\.esm)?(?:\.min)?\.js\b|chart\.js/i },
  { name: 'Plotly', re: /\bplotly(?:-[\w.-]+)?(?:\.min)?\.js\b|\/plotly[@/]/i },
  { name: 'Highcharts', re: /\bhighcharts(?:\.min)?\.js\b|\/highcharts[@/]/i },
  { name: 'D3.js', re: /\bd3(?:\.v\d+)?\.min\.js\b|\/d3(?:@|\/v?\d)/i }
];

const results = [];

function record(status, id, label, detail = '') {
  results.push({ status, id, label, detail });
}

function printReport(targetPath) {
  const counts = { PASS: 0, WARN: 0, FAIL: 0 };
  for (const r of results) counts[r.status] = (counts[r.status] || 0) + 1;

  console.log('');
  console.log('====================================================================');
  console.log(' FOLIO QA VERIFIER — Auditoria Tecnica Local (0 dependencias)');
  console.log('====================================================================');
  console.log(` Archivo : ${targetPath}`);
  console.log('--------------------------------------------------------------------');

  for (const r of results) {
    const tag = `[${r.status.padEnd(4, ' ')}]`;
    console.log(` ${tag} ${r.id} · ${r.label}`);
    if (r.detail) {
      for (const line of String(r.detail).split('\n')) {
        console.log(`        ${line}`);
      }
    }
  }

  console.log('--------------------------------------------------------------------');
  console.log(` Resumen : ${counts.PASS} PASS | ${counts.WARN} WARN | ${counts.FAIL} FAIL`);
  console.log(` Estado  : ${counts.FAIL === 0 ? 'APROBADO (exit 0)' : 'RECHAZADO — corrige los FAIL antes de compartir (exit 1)'}`);
  console.log('====================================================================');
  console.log('');

  return counts.FAIL === 0 ? 0 : 1;
}

/**
 * Sustituye el contenido de bloques (<style>, <script>, comentarios HTML) por
 * espacios y saltos de línea para preservar exactamente los números de línea.
 */
function maskNonVisibleHtml(html) {
  const preserveNewlines = (match) => match.replace(/[^\r\n]/g, ' ');
  return html
    .replace(/<!--[\s\S]*?-->/g, preserveNewlines)
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, preserveNewlines)
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, preserveNewlines);
}

/**
 * Elimina comentarios CSS y cadenas entrecomilladas para validar el balance real de { y }.
 */
function checkCssBraceBalance(css) {
  let depth = 0;
  let minDepth = 0;
  let inSingle = false;
  let inDouble = false;
  let inComment = false;
  let escape = false;

  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    const next = css[i + 1];

    if (inComment) {
      if (ch === '*' && next === '/') {
        inComment = false;
        i++;
      }
      continue;
    }

    if (escape) {
      escape = false;
      continue;
    }

    if (inSingle) {
      if (ch === '\\') escape = true;
      else if (ch === "'") inSingle = false;
      continue;
    }

    if (inDouble) {
      if (ch === '\\') escape = true;
      else if (ch === '"') inDouble = false;
      continue;
    }

    if (ch === '/' && next === '*') {
      inComment = true;
      i++;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      continue;
    }
    if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth < minDepth) minDepth = depth;
    }
  }

  return {
    balanced: depth === 0 && minDepth >= 0 && !inComment && !inSingle && !inDouble,
    depth,
    minDepth,
    unclosedComment: inComment,
    unclosedString: inSingle || inDouble
  };
}

/**
 * Elimina comentarios JS de línea y bloque sin tocar cadenas ni expresiones regulares simples,
 * suficiente para evitar falsos positivos al extraer referencias getElementById / $.
 */
function stripJsComments(code) {
  let out = '';
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  let inLineComment = false;
  let inBlockComment = false;
  let escape = false;

  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const next = code[i + 1];

    if (inLineComment) {
      if (ch === '\n') {
        inLineComment = false;
        out += '\n';
      }
      continue;
    }

    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i++;
      } else if (ch === '\n') {
        out += '\n';
      }
      continue;
    }

    if (escape) {
      escape = false;
      out += ch;
      continue;
    }

    if (inSingle) {
      if (ch === '\\') escape = true;
      else if (ch === "'") inSingle = false;
      out += ch;
      continue;
    }

    if (inDouble) {
      if (ch === '\\') escape = true;
      else if (ch === '"') inDouble = false;
      out += ch;
      continue;
    }

    if (inTemplate) {
      if (ch === '\\') escape = true;
      else if (ch === '`') inTemplate = false;
      out += ch;
      continue;
    }

    if (ch === '/' && next === '/') {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
      out += ch;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      out += ch;
      continue;
    }
    if (ch === '`') {
      inTemplate = true;
      out += ch;
      continue;
    }

    out += ch;
  }

  return out;
}

function getLineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index; i++) {
    if (text.charCodeAt(i) === 10) line++;
  }
  return line;
}

function main() {
  const arg = process.argv[2];
  if (!arg || arg === '-h' || arg === '--help') {
    console.error('Uso: node scripts/verify-folio.mjs <ruta-al-archivo.html>');
    process.exit(1);
  }

  const resolvedPath = path.resolve(process.cwd(), arg);

  // 1. Existencia y estructura HTML base
  if (!fs.existsSync(resolvedPath) || !fs.statSync(resolvedPath).isFile()) {
    record('FAIL', '01', 'Existencia del archivo HTML', `No se encontro el archivo: ${resolvedPath}`);
    process.exit(printReport(resolvedPath));
  }

  const html = fs.readFileSync(resolvedPath, 'utf8');
  const sizeKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);

  const hasDoctype = /<!DOCTYPE\s+html\s*>/i.test(html);
  const hasLang = /<html\b[^>]*\blang\s*=\s*["'][a-zA-Z-]+["']/i.test(html);
  const hasUtf8 = /<meta\b[^>]*\bcharset\s*=\s*["']?utf-8["']?/i.test(html);
  const hasViewport = /<meta\b[^>]*\bname\s*=\s*["']viewport["'][^>]*>/i.test(html);

  const missingBase = [];
  if (!hasDoctype) missingBase.push('<!DOCTYPE html>');
  if (!hasLang) missingBase.push('<html lang="...">');
  if (!hasUtf8) missingBase.push('<meta charset="UTF-8">');
  if (!hasViewport) missingBase.push('<meta name="viewport" ...>');

  if (missingBase.length === 0) {
    record('PASS', '01', 'Estructura HTML5 base', `Archivo valido (${sizeKb} KB): DOCTYPE, lang, UTF-8 y viewport presentes.`);
  } else {
    record('FAIL', '01', 'Estructura HTML5 base', `Faltan elementos obligatorios: ${missingBase.join(', ')}`);
  }

  // 2. Cero dependencias externas de librerias de graficos
  const externalScripts = [];
  const forbiddenHits = [];
  const scriptTagRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  const inlineScripts = [];
  let match;

  while ((match = scriptTagRe.exec(html)) !== null) {
    const attrs = match[1] || '';
    const body = match[2] || '';
    const startLine = getLineNumberAt(html, match.index);
    const srcMatch = attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
    const typeMatch = attrs.match(/\btype\s*=\s*["']([^"']+)["']/i);
    const scriptType = typeMatch ? typeMatch[1].toLowerCase().trim() : '';

    if (srcMatch) {
      const src = srcMatch[1];
      externalScripts.push({ src, line: startLine });
      for (const lib of FORBIDDEN_CHART_CDNS) {
        if (lib.re.test(src)) {
          forbiddenHits.push(`${lib.name} en linea ${startLine} (${src})`);
        }
      }
    } else if (body.trim().length > 0) {
      if (!scriptType || scriptType === 'text/javascript' || scriptType === 'application/javascript' || scriptType === 'module') {
        inlineScripts.push({ body, line: startLine, isModule: scriptType === 'module' });
      }
    }
  }

  if (forbiddenHits.length > 0) {
    record('FAIL', '02', 'Cero librerias CDN de graficos', `Detectadas librerias prohibidas: ${forbiddenHits.join('; ')}`);
  } else if (externalScripts.length > 0) {
    record(
      'WARN',
      '02',
      'Cero librerias CDN de graficos',
      `0 librerias de graficos prohibidas, pero hay ${externalScripts.length} <script src> externo(s): ${externalScripts.map((s) => `${s.src} (L${s.line})`).join(', ')}`
    );
  } else {
    record('PASS', '02', 'Cero librerias CDN de graficos', '0 <script src> externos. Ejecucion 100 % autonoma y compatible con CSP/offline.');
  }

  // 3. Cero emojis decorativos en UI visible
  const visibleHtml = maskNonVisibleHtml(html);
  const emojiMatches = [];
  const pictographicRe = /\p{Extended_Pictographic}/gu;

  while ((match = pictographicRe.exec(visibleHtml)) !== null) {
    const ch = match[0];
    if (ALLOWED_TYPOGRAPHIC_SYMBOLS.has(ch)) continue;
    const lineNum = getLineNumberAt(visibleHtml, match.index);
    const cp = 'U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
    emojiMatches.push(`L${lineNum}: "${ch}" (${cp})`);
  }

  if (emojiMatches.length === 0) {
    record('PASS', '03', 'Cero emojis decorativos en UI', 'Sin pictogramas decorativos en el contenido visible (solo iconografia SVG y simbolos tipograficos permitidos).');
  } else {
    const preview = emojiMatches.slice(0, 10).join(', ');
    const extra = emojiMatches.length > 10 ? ` (+${emojiMatches.length - 10} mas)` : '';
    record('FAIL', '03', 'Cero emojis decorativos en UI', `Se encontraron ${emojiMatches.length} emoji(s): ${preview}${extra}`);
  }

  // 4. Sintaxis JS de todos los bloques <script> inline con node:vm
  if (inlineScripts.length === 0) {
    record('WARN', '04', 'Sintaxis JavaScript inline (node:vm)', 'No se encontraron bloques <script> inline con codigo ejecutable.');
  } else {
    const jsErrors = [];
    for (let i = 0; i < inlineScripts.length; i++) {
      const blk = inlineScripts[i];
      let source = blk.body;
      if (blk.isModule) {
        // Permite compilar sintaxis basica en vm.Script eliminando declaraciones import/export de nivel superior
        source = source.replace(/^\s*(?:import|export)\b.*$/gm, '');
      }
      try {
        new vm.Script(source, {
          filename: `${path.basename(resolvedPath)}#script-${i + 1}`,
          lineOffset: blk.line - 1
        });
      } catch (err) {
        jsErrors.push(`Bloque #${i + 1} (inicio L${blk.line}): ${err.message}`);
      }
    }

    if (jsErrors.length === 0) {
      record('PASS', '04', 'Sintaxis JavaScript inline (node:vm)', `${inlineScripts.length} bloque(s) <script> compilados sin errores de sintaxis.`);
    } else {
      record('FAIL', '04', 'Sintaxis JavaScript inline (node:vm)', jsErrors.join('\n'));
    }
  }

  // 5. Balance de llaves { / } en <style>
  const styleRe = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  const styleBlocks = [];
  while ((match = styleRe.exec(html)) !== null) {
    styleBlocks.push({
      css: match[1] || '',
      line: getLineNumberAt(html, match.index)
    });
  }

  if (styleBlocks.length === 0) {
    record('WARN', '05', 'Balance de llaves CSS en <style>', 'No se encontraron bloques <style> inline (verifica si el CSS externo esta disponible offline).');
  } else {
    const cssErrors = [];
    for (let i = 0; i < styleBlocks.length; i++) {
      const chk = checkCssBraceBalance(styleBlocks[i].css);
      if (!chk.balanced) {
        cssErrors.push(
          `Bloque <style> #${i + 1} (inicio L${styleBlocks[i].line}): desbalance depth=${chk.depth}, minDepth=${chk.minDepth}` +
            (chk.unclosedComment ? ', comentario sin cerrar' : '') +
            (chk.unclosedString ? ', cadena sin cerrar' : '')
        );
      }
    }
    if (cssErrors.length === 0) {
      record('PASS', '05', 'Balance de llaves CSS en <style>', `${styleBlocks.length} bloque(s) <style> con llaves { / } perfectamente balanceadas.`);
    } else {
      record('FAIL', '05', 'Balance de llaves CSS en <style>', cssErrors.join('\n'));
    }
  }

  // 6. Presencia de los 7 temas WCAG 2.2 AA y prefers-reduced-motion
  const missingThemes = REQUIRED_THEMES.filter((t) => !html.includes(t));
  const hasReducedMotion = /prefers-reduced-motion/i.test(html);

  if (missingThemes.length === 0 && hasReducedMotion) {
    record('PASS', '06', '7 temas WCAG 2.2 AA y reduced-motion', 'Los 7 temas editoriales y @media (prefers-reduced-motion) estan presentes.');
  } else {
    const issues = [];
    if (missingThemes.length > 0) issues.push(`Temas faltantes: ${missingThemes.join(', ')}`);
    if (!hasReducedMotion) issues.push('Falta soporte @media (prefers-reduced-motion)');
    record('FAIL', '06', '7 temas WCAG 2.2 AA y reduced-motion', issues.join(' | '));
  }

  // 7. Verificacion de IDs DOM referenciados via getElementById('...') / $('...')
  const declaredIds = new Set();
  const htmlIdRe = /\bid\s*=\s*["']([A-Za-z_][A-Za-z0-9_:-]*)["']/g;
  while ((match = htmlIdRe.exec(html)) !== null) {
    declaredIds.add(match[1]);
  }
  // Tambien reconocer IDs creados dinamicamente via .id = '...'
  const dynamicIdAssignRe = /\.id\s*=\s*["']([A-Za-z_][A-Za-z0-9_:-]*)["']/g;
  const combinedJs = inlineScripts.map((s) => stripJsComments(s.body)).join('\n');
  while ((match = dynamicIdAssignRe.exec(combinedJs)) !== null) {
    declaredIds.add(match[1]);
  }

  const referencedIds = new Set();
  const idRefRe = /(?:document\.getElementById|(?<![.\w$])getElementById|(?<![.\w$])\$)\s*\(\s*["']#?([A-Za-z_][A-Za-z0-9_:-]*)["']\s*\)/g;
  while ((match = idRefRe.exec(combinedJs)) !== null) {
    referencedIds.add(match[1]);
  }

  const missingIds = [...referencedIds].filter((id) => !declaredIds.has(id));
  if (missingIds.length === 0) {
    record('PASS', '07', 'Integridad de IDs DOM en JS', `${referencedIds.size} ID(s) referenciados por getElementById/$ y todos existen en el documento.`);
  } else {
    record(
      'FAIL',
      '07',
      'Integridad de IDs DOM en JS',
      `${missingIds.length} ID(s) referenciados no existen en el HTML: ${missingIds.slice(0, 15).join(', ')}${missingIds.length > 15 ? ' ...' : ''}`
    );
  }

  // 8. Presencia de SVG nativos, accesibilidad, tablas de datos y soporte offline/print
  const hasSvg = /<svg\b/i.test(html) || /createElementNS\s*\(\s*["']http:\/\/www\.w3\.org\/2000\/svg["']/i.test(combinedJs);
  const hasTooltipRole = /role\s*=\s*["']tooltip["']/i.test(html);
  const hasAriaLive = /aria-live\s*=\s*["'](?:polite|assertive)["']/i.test(html);
  const hasTable = /<table\b/i.test(html);
  const hasPrintMedia = /@media\s+print\b/i.test(html);
  const hasTabularNums = /tabular-nums/i.test(html);

  if (hasSvg) {
    const svgCount = (html.match(/<svg\b/gi) || []).length;
    record('PASS', '08a', 'Visualizaciones SVG nativas', `Detectado soporte SVG nativo (${svgCount} etiqueta(s) <svg> estaticas y/o generacion dinamica).`);
  } else {
    record('FAIL', '08a', 'Visualizaciones SVG nativas', 'No se detecto ninguna etiqueta <svg> ni creacion SVG DOM nativa.');
  }

  const missingA11y = [];
  if (!hasTooltipRole) missingA11y.push('role="tooltip"');
  if (!hasAriaLive) missingA11y.push('aria-live="polite"');
  if (missingA11y.length === 0) {
    record('PASS', '08b', 'Accesibilidad editorial (tooltip y live region)', 'Presentes role="tooltip" y region viva aria-live.');
  } else {
    record('FAIL', '08b', 'Accesibilidad editorial (tooltip y live region)', `Faltan atributos accesibles: ${missingA11y.join(', ')}`);
  }

  if (hasTable) {
    const tableCount = (html.match(/<table\b/gi) || []).length;
    record('PASS', '08c', 'Transparencia de datos (<table)', `Detectada(s) ${tableCount} tabla(s) de datos HTML en el documento.`);
  } else {
    record('FAIL', '08c', 'Transparencia de datos (<table)', 'No se encontro ninguna tabla de datos (<table>). Toda figura Folio requiere respaldo tabular.');
  }

  if (hasPrintMedia && hasTabularNums) {
    record('PASS', '08d', 'Soporte impresion y precision numerica', 'Presentes @media print y tabular-nums.');
  } else if (hasPrintMedia || hasTabularNums) {
    const found = hasPrintMedia ? '@media print' : 'tabular-nums';
    const hint = hasPrintMedia
      ? 'Anade font-variant-numeric: lining-nums tabular-nums para alinear columnas numericas.'
      : 'Sugerencia opcional: anade un bloque @media print para optimizar la salida a PDF (Ctrl+P).';
    record('PASS', '08d', 'Soporte impresion y precision numerica', `Presente ${found}. ${hint}`);
  } else {
    record('FAIL', '08d', 'Soporte impresion y precision numerica', 'Faltan tanto @media print como tabular-nums.');
  }

  const exitCode = printReport(resolvedPath);
  process.exit(exitCode);
}

main();
