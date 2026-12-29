#!/usr/bin/env node
'use strict';

/**
 * Empaqueta el Kit Universal «Folio Completo» en un archivo ZIP reproducible,
 * multiplataforma (rutas con `/` y codificación UTF-8) y sin dependencias npm.
 *
 * Salida:
 *   assets/folio-kit/Kit_Folio_Universal_VSCode_M365.zip
 *
 * Estructura dentro del ZIP (lista para descomprimir directamente en cualquier
 * carpeta de proyecto y abrir en VS Code local):
 *   - Contenido de `kit-folio-universal/vscode-starter/` en la raíz del ZIP
 *     (`.github/`, `.vscode/settings.json`, `scripts/verify-folio.mjs`, `DESIGN.md`, `tokens.css`)
 *   - Documentación raíz y plantilla maestra de `kit-folio-universal/` en la raíz del ZIP
 *     (`folio-plantilla-maestra.html`, `README_USO_RAPIDO.md`, `GUIA_MULTIAGENTE_VSCODE_Y_LIMITES.md`,
 *      `COPILOT_365_AGENTE_Y_PROMPTS.md`, `PROJECT_BRIEF_Y_DATOS_TEMPLATE.md`)
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const REPO_ROOT = path.resolve(__dirname, '..');
const SOURCE_DIR = path.join(REPO_ROOT, 'kit-folio-universal');
const STARTER_SUBDIR = 'vscode-starter';
const OUTPUT_ZIP = path.join(
  REPO_ROOT,
  'assets',
  'folio-kit',
  'Kit_Folio_Universal_VSCode_M365.zip'
);
const PUBLIC_MIRROR_DIR = path.join(REPO_ROOT, 'assets', 'folio-kit', 'files');

const PUBLIC_MIRROR_MAP = new Map([
  ['.vscode/settings.json', 'settings.json'],
  ['.github/copilot-instructions.md', 'copilot-instructions.md'],
  ['.github/instructions/folio-ui.instructions.md', 'folio-ui.instructions.md'],
  ['.github/agents/folio-orchestrator.agent.md', 'folio-orchestrator.agent.md'],
  ['.github/agents/folio-data-architect.agent.md', 'folio-data-architect.agent.md'],
  ['.github/agents/folio-ui-builder.agent.md', 'folio-ui-builder.agent.md'],
  ['.github/agents/folio-critic.agent.md', 'folio-critic.agent.md'],
  ['.github/skills/folio-design-system/SKILL.md', 'SKILL-folio-design-system.md'],
  ['.github/skills/folio-svg-charts/SKILL.md', 'SKILL-folio-svg-charts.md'],
  ['.github/skills/folio-data-reconciliation/SKILL.md', 'SKILL-folio-data-reconciliation.md'],
  ['.github/skills/folio-qa-and-export/SKILL.md', 'SKILL-folio-qa-and-export.md'],
  ['.github/prompts/folio-multiagent-run.prompt.md', 'folio-multiagent-run.prompt.md'],
  ['.github/prompts/build-folio-from-data.prompt.md', 'build-folio-from-data.prompt.md'],
  ['.github/prompts/figma-to-folio.prompt.md', 'figma-to-folio.prompt.md'],
  ['.github/prompts/visual-audit-folio.prompt.md', 'visual-audit-folio.prompt.md'],
  ['.github/prompts/folio-share-pack.prompt.md', 'folio-share-pack.prompt.md'],
]);

const IGNORED_NAMES = new Set([
  '.DS_Store',
  'Thumbs.db',
  'desktop.ini',
  'node_modules',
  '.git',
]);

const IGNORED_EXTS = new Set(['.tmp', '.bak', '.swp', '.swo', '.log']);

const REQUIRED_ENTRIES = [
  '.github/copilot-instructions.md',
  '.github/instructions/folio-ui.instructions.md',
  '.github/agents/folio-orchestrator.agent.md',
  '.github/agents/folio-data-architect.agent.md',
  '.github/agents/folio-ui-builder.agent.md',
  '.github/agents/folio-critic.agent.md',
  '.github/skills/folio-design-system/SKILL.md',
  '.github/skills/folio-svg-charts/SKILL.md',
  '.github/skills/folio-data-reconciliation/SKILL.md',
  '.github/skills/folio-qa-and-export/SKILL.md',
  '.github/prompts/folio-multiagent-run.prompt.md',
  '.github/prompts/folio-share-pack.prompt.md',
  '.github/prompts/build-folio-from-data.prompt.md',
  '.github/prompts/figma-to-folio.prompt.md',
  '.github/prompts/visual-audit-folio.prompt.md',
  '.vscode/settings.json',
  'scripts/verify-folio.mjs',
  'DESIGN.md',
  'tokens.css',
  'folio-plantilla-maestra.html',
  'GUIA_MULTIAGENTE_VSCODE_Y_LIMITES.md',
  'README_USO_RAPIDO.md',
  'COPILOT_365_AGENTE_Y_PROMPTS.md',
  'PROJECT_BRIEF_Y_DATOS_TEMPLATE.md',
];

// Tabla CRC-32 IEEE 802.3
const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let crc = 0xffffffff;
  for (let i = 0; i < buffer.length; i++) {
    crc = CRC32_TABLE[(crc ^ buffer[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function toDosDateTime(date) {
  const year = Math.max(1980, Math.min(2107, date.getFullYear()));
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = Math.floor(date.getSeconds() / 2);

  const dosTime = ((hours & 0x1f) << 11) | ((minutes & 0x3f) << 5) | (seconds & 0x1f);
  const dosDate = (((year - 1980) & 0x7f) << 9) | ((month & 0x0f) << 5) | (day & 0x1f);
  return { dosTime, dosDate };
}

function shouldIgnore(name) {
  if (IGNORED_NAMES.has(name)) return true;
  if (name.endsWith('~')) return true;
  const ext = path.extname(name).toLowerCase();
  if (IGNORED_EXTS.has(ext)) return true;
  return false;
}

function collectFiles(rootDir) {
  const collected = [];
  const seenZipPaths = new Map();

  function walk(currentDir) {
    const dirents = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const dirent of dirents) {
      if (shouldIgnore(dirent.name)) continue;

      const absPath = path.join(currentDir, dirent.name);
      if (dirent.isDirectory()) {
        walk(absPath);
      } else if (dirent.isFile()) {
        const relFromSource = path
          .relative(rootDir, absPath)
          .split(path.sep)
          .join('/');

        // Promueve `vscode-starter/*` a la raíz del ZIP para que VS Code detecte
        // `.github/`, `.vscode/settings.json`, `scripts/`, `DESIGN.md` y `tokens.css`
        // inmediatamente al descomprimir en cualquier proyecto.
        const starterPrefix = `${STARTER_SUBDIR}/`;
        const zipPath = relFromSource.startsWith(starterPrefix)
          ? relFromSource.slice(starterPrefix.length)
          : relFromSource;

        if (!zipPath || zipPath.startsWith('/') || zipPath.includes('\\')) {
          throw new Error(`Ruta ZIP inválida generada para ${absPath}: "${zipPath}"`);
        }
        if (seenZipPaths.has(zipPath)) {
          throw new Error(
            `Colisión de ruta en el ZIP "${zipPath}": ${seenZipPaths.get(zipPath)} y ${absPath}`
          );
        }

        seenZipPaths.set(zipPath, absPath);
        collected.push({ absPath, zipPath });
      }
    }
  }

  walk(rootDir);
  collected.sort((a, b) => (a.zipPath < b.zipPath ? -1 : a.zipPath > b.zipPath ? 1 : 0));
  return collected;
}

function createZipBuffer(files) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const file of files) {
    const rawData = fs.readFileSync(file.absPath);
    const stat = fs.statSync(file.absPath);
    const { dosTime, dosDate } = toDosDateTime(stat.mtime);
    const nameBuf = Buffer.from(file.zipPath, 'utf8');
    const checksum = crc32(rawData);

    const deflated = zlib.deflateRawSync(rawData, { level: 9 });
    const useDeflate = deflated.length < rawData.length;
    const method = useDeflate ? 8 : 0;
    const payload = useDeflate ? deflated : rawData;

    // Local File Header (30 bytes + filename)
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0); // signature
    localHeader.writeUInt16LE(20, 4);         // version needed (2.0)
    localHeader.writeUInt16LE(0x0800, 6);     // general purpose bit flag (UTF-8)
    localHeader.writeUInt16LE(method, 8);     // compression method
    localHeader.writeUInt16LE(dosTime, 10);   // mod time
    localHeader.writeUInt16LE(dosDate, 12);   // mod date
    localHeader.writeUInt32LE(checksum, 14);  // crc-32
    localHeader.writeUInt32LE(payload.length, 18); // compressed size
    localHeader.writeUInt32LE(rawData.length, 22); // uncompressed size
    localHeader.writeUInt16LE(nameBuf.length, 26); // file name length
    localHeader.writeUInt16LE(0, 28);         // extra field length

    localParts.push(localHeader, nameBuf, payload);

    // Central Directory File Header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0); // signature
    centralHeader.writeUInt16LE((3 << 8) | 20, 4); // version made by (Unix, 2.0)
    centralHeader.writeUInt16LE(20, 6);         // version needed (2.0)
    centralHeader.writeUInt16LE(0x0800, 8);     // general purpose bit flag (UTF-8)
    centralHeader.writeUInt16LE(method, 10);    // compression method
    centralHeader.writeUInt16LE(dosTime, 12);   // mod time
    centralHeader.writeUInt16LE(dosDate, 14);   // mod date
    centralHeader.writeUInt32LE(checksum, 16);  // crc-32
    centralHeader.writeUInt32LE(payload.length, 20); // compressed size
    centralHeader.writeUInt32LE(rawData.length, 24); // uncompressed size
    centralHeader.writeUInt16LE(nameBuf.length, 28); // file name length
    centralHeader.writeUInt16LE(0, 30);         // extra field length
    centralHeader.writeUInt16LE(0, 32);         // file comment length
    centralHeader.writeUInt16LE(0, 34);         // disk number start
    centralHeader.writeUInt16LE(0, 36);         // internal file attributes
    centralHeader.writeUInt32LE((0o100644 << 16) >>> 0, 38); // external file attributes
    centralHeader.writeUInt32LE(offset, 42);    // relative offset of local header

    centralParts.push(centralHeader, nameBuf);

    offset += localHeader.length + nameBuf.length + payload.length;
  }

  const centralDirBuffer = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);              // EOCD signature
  eocd.writeUInt16LE(0, 4);                       // disk number
  eocd.writeUInt16LE(0, 6);                       // start disk
  eocd.writeUInt16LE(files.length, 8);            // entries on disk
  eocd.writeUInt16LE(files.length, 10);           // total entries
  eocd.writeUInt32LE(centralDirBuffer.length, 12); // central dir size
  eocd.writeUInt32LE(offset, 16);                 // central dir offset
  eocd.writeUInt16LE(0, 20);                      // comment length

  return Buffer.concat([...localParts, centralDirBuffer, eocd]);
}

function readZipCentralDirectory(zipBuffer) {
  // Localiza EOCD desde el final del buffer
  let eocdOffset = -1;
  for (let i = zipBuffer.length - 22; i >= Math.max(0, zipBuffer.length - 65557); i--) {
    if (zipBuffer.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error('ZIP corrupto: no se encontró el registro EOCD.');
  }

  const totalEntries = zipBuffer.readUInt16LE(eocdOffset + 10);
  const cdOffset = zipBuffer.readUInt32LE(eocdOffset + 16);
  const entries = [];
  let cursor = cdOffset;

  for (let idx = 0; idx < totalEntries; idx++) {
    if (zipBuffer.readUInt32LE(cursor) !== 0x02014b50) {
      throw new Error(`ZIP corrupto: firma Central Directory inválida en índice ${idx}.`);
    }
    const method = zipBuffer.readUInt16LE(cursor + 10);
    const expectedCrc = zipBuffer.readUInt32LE(cursor + 16);
    const compSize = zipBuffer.readUInt32LE(cursor + 20);
    const uncompSize = zipBuffer.readUInt32LE(cursor + 24);
    const nameLen = zipBuffer.readUInt16LE(cursor + 28);
    const extraLen = zipBuffer.readUInt16LE(cursor + 30);
    const commentLen = zipBuffer.readUInt16LE(cursor + 32);
    const localOffset = zipBuffer.readUInt32LE(cursor + 42);
    const name = zipBuffer.subarray(cursor + 46, cursor + 46 + nameLen).toString('utf8');

    // Verifica que el contenido se descomprime y coincide con CRC-32 y tamaño
    const localNameLen = zipBuffer.readUInt16LE(localOffset + 26);
    const localExtraLen = zipBuffer.readUInt16LE(localOffset + 28);
    const dataStart = localOffset + 30 + localNameLen + localExtraLen;
    const compData = zipBuffer.subarray(dataStart, dataStart + compSize);
    const rawData = method === 8 ? zlib.inflateRawSync(compData) : compData;
    if (rawData.length !== uncompSize) {
      throw new Error(`Tamaño descomprimido incorrecto para "${name}".`);
    }
    if (crc32(rawData) !== expectedCrc) {
      throw new Error(`CRC-32 inválido para "${name}".`);
    }

    entries.push({ name, compSize, uncompSize, method });
    cursor += 46 + nameLen + extraLen + commentLen;
  }

  return entries;
}

function syncPublicMirror(files) {
  fs.mkdirSync(PUBLIC_MIRROR_DIR, { recursive: true });
  const byZipPath = new Map(files.map((f) => [f.zipPath, f.absPath]));
  const mirrored = [];

  for (const [zipPath, publicName] of PUBLIC_MIRROR_MAP.entries()) {
    const srcPath = byZipPath.get(zipPath);
    if (!srcPath) {
      throw new Error(`No se encontró en origen el archivo espejo obligatorio: ${zipPath}`);
    }
    const dstPath = path.join(PUBLIC_MIRROR_DIR, publicName);
    const raw = fs.readFileSync(srcPath);
    fs.writeFileSync(dstPath, raw);
    mirrored.push({ zipPath, publicName, bytes: raw.length });
  }

  return mirrored;
}

function main() {
  if (!fs.existsSync(SOURCE_DIR)) {
    console.error(`[ERROR] No existe la carpeta origen: ${SOURCE_DIR}`);
    process.exit(1);
  }

  const files = collectFiles(SOURCE_DIR);
  if (files.length === 0) {
    console.error('[ERROR] No se encontraron archivos en kit-folio-universal/.');
    process.exit(1);
  }

  const mirrored = syncPublicMirror(files);
  const zipBuffer = createZipBuffer(files);
  fs.mkdirSync(path.dirname(OUTPUT_ZIP), { recursive: true });
  fs.writeFileSync(OUTPUT_ZIP, zipBuffer);

  // Verificación inmediata del ZIP escrito en disco
  const writtenBuffer = fs.readFileSync(OUTPUT_ZIP);
  const verifiedEntries = readZipCentralDirectory(writtenBuffer);
  const entryNames = new Set(verifiedEntries.map((e) => e.name));

  const missingRequired = REQUIRED_ENTRIES.filter((req) => !entryNames.has(req));
  const invalidPaths = verifiedEntries
    .map((e) => e.name)
    .filter((n) => n.includes('\\') || n.startsWith('/'));

  if (missingRequired.length > 0) {
    console.error('[ERROR] Faltan rutas obligatorias dentro del ZIP:');
    for (const m of missingRequired) console.error(`  - ${m}`);
    process.exit(1);
  }
  if (invalidPaths.length > 0) {
    console.error('[ERROR] Se detectaron rutas con separadores inválidos en el ZIP:');
    for (const p of invalidPaths) console.error(`  - ${p}`);
    process.exit(1);
  }

  const totalUncompressed = verifiedEntries.reduce((acc, e) => acc + e.uncompSize, 0);
  const sizeKB = (writtenBuffer.length / 1024).toFixed(2);
  const ratio = ((1 - writtenBuffer.length / totalUncompressed) * 100).toFixed(1);

  console.log(`OK: ${path.relative(REPO_ROOT, OUTPUT_ZIP).split(path.sep).join('/')}`);
  console.log(
    `Entradas verificadas (CRC-32 + inflate): ${verifiedEntries.length} archivos | ` +
      `Tamaño ZIP: ${writtenBuffer.length} bytes (${sizeKB} KB) | ` +
      `Sin comprimir: ${totalUncompressed} bytes (compresión ${ratio} %)`
  );
  for (const e of verifiedEntries) {
    console.log(`  - ${e.name} (${e.uncompSize} B -> ${e.compSize} B)`);
  }
  console.log(
    `Espejo público sincronizado en ${path.relative(REPO_ROOT, PUBLIC_MIRROR_DIR).split(path.sep).join('/')}: ${mirrored.length} archivos`
  );
}

main();
