// Senja GP hand-in program for make.fun (Node 22, standard library only).
// It copies the offline game and its screenshots to the output directory,
// then writes the dossier the judge reads with the vendored make.fun library.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repositoryRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDirectory, { recursive: true });
cpSync(join(repositoryRoot, 'game'), join(outputDirectory, 'game'), {
  recursive: true,
});
cpSync(
  join(repositoryRoot, 'screenshots'),
  join(outputDirectory, 'screenshots'),
  { recursive: true },
);

const dossier = buildDossier(outputDirectory, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});

writeFileSync(join(outputDirectory, 'dossier.json'), dossier);
console.log('Senja GP dossier written to', join(outputDirectory, 'dossier.json'));
