import sharp from 'sharp';
import { readdir, stat, rename, unlink } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', 'public');

const TARGETS = ['gnomi', 'about', 'branding', 'foto chi sono'];
const MAX_WIDTH = 1600;
const JPG_QUALITY = 78;
const PNG_QUALITY = 80;

let totalBefore = 0;
let totalAfter = 0;
let count = 0;

async function walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) {
      await walk(full);
    } else if (e.isFile()) {
      await process(full);
    }
  }
}

async function process(file) {
  const ext = extname(file).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) return;

  const before = (await stat(file)).size;
  const tmp = file + '.tmp';

  try {
    const pipeline = sharp(file).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true });

    if (ext === '.png') {
      await pipeline
        .png({ quality: PNG_QUALITY, compressionLevel: 9, palette: true })
        .toFile(tmp);
    } else {
      await pipeline
        .jpeg({ quality: JPG_QUALITY, mozjpeg: true, progressive: true })
        .toFile(tmp);
    }

    const after = (await stat(tmp)).size;
    if (after < before) {
      await unlink(file);
      await rename(tmp, file);
      const saved = ((1 - after / before) * 100).toFixed(0);
      console.log(`  ${file.replace(ROOT, '').padEnd(50)} ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB (-${saved}%)`);
      totalBefore += before;
      totalAfter += after;
    } else {
      await unlink(tmp);
      console.log(`  ${file.replace(ROOT, '').padEnd(50)} skipped (already optimal)`);
      totalBefore += before;
      totalAfter += before;
    }
    count++;
  } catch (err) {
    try { await unlink(tmp); } catch {}
    console.error(`  ${file}: FAILED - ${err.message}`);
  }
}

console.log('Optimizing images in public/...\n');
for (const dir of TARGETS) {
  await walk(join(ROOT, dir));
}

const savedMB = ((totalBefore - totalAfter) / 1024 / 1024).toFixed(2);
const pct = ((1 - totalAfter / totalBefore) * 100).toFixed(0);
console.log(`\nDone. ${count} files processed.`);
console.log(`Total: ${(totalBefore / 1024 / 1024).toFixed(2)}MB -> ${(totalAfter / 1024 / 1024).toFixed(2)}MB  (saved ${savedMB}MB, -${pct}%)`);
