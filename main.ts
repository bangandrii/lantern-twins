import { rmSync, mkdirSync, cpSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
  GAME_PATH_MAX_BYTES
} from './vendor/makefun-game.ts';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

function setReadablePermissions(dir: string) {
  try {
    const entries = readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = join(dir, entry.name);
      if (entry.isDirectory()) {
        setReadablePermissions(fullPath);
      }
    }
  } catch (err) {
    // Ignore permission adjustment errors if any
  }
}

function copyRecursive(src: string, dest: string) {
  cpSync(src, dest, { recursive: true, force: true });
  setReadablePermissions(dest);
}

function reportProblem(err: unknown) {
  console.error('Dossier build failed:');
  let missingFolders = 0;
  let oversizedScreenshots = 0;
  let badScreenshotNames = 0;

  const msg = err instanceof Error ? err.message : String(err);
  console.error(`  - Error: ${msg}`);

  if (msg.includes('no screenshots/') || msg.includes('no game/')) {
    missingFolders++;
  }
  if (msg.includes('over the') && msg.includes('screenshots')) {
    oversizedScreenshots++;
  }
  if (msg.includes('neither a PNG nor a JPEG') || msg.includes('screenshot') || msg.includes('name')) {
    badScreenshotNames++;
  }

  console.error(`Simple problem counts:`);
  console.error(`  - Missing/invalid folders: ${missingFolders}`);
  console.error(`  - Oversized screenshots: ${oversizedScreenshots}`);
  console.error(`  - Bad screenshot names/types: ${badScreenshotNames}`);

  if (err instanceof DossierError && err.limit) {
    console.error(`  - Limit violated: ${err.limit}`);
  }
}

function main() {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : resolve(__dirname, 'output');

  const gameSrc = resolve(__dirname, 'game');
  const shotsSrc = resolve(__dirname, 'screenshots');
  const gameDest = join(outputDir, 'game');
  const shotsDest = join(outputDir, 'screenshots');

  try {
    rmSync(outputDir, { recursive: true, force: true });
    mkdirSync(outputDir, { recursive: true });

    copyRecursive(gameSrc, gameDest);
    copyRecursive(shotsSrc, shotsDest);

    const caps = {
      text_max_bytes: 163840,
      screenshots: { max: 4, max_bytes: 262144 },
      game_max_files: 993,
      game_max_bytes: 50331648,
      game_path_max_bytes: GAME_PATH_MAX_BYTES
    };

    const dossierBytes = buildDossier(outputDir, caps);
    const dossierPath = join(outputDir, 'dossier.json');
    writeFileSync(dossierPath, dossierBytes);

    console.log(`Successfully built dossier at ${dossierPath} (${dossierBytes.length} bytes).`);
  } catch (err) {
    reportProblem(err);
    process.exitCode = 1;
  }
}

main();
