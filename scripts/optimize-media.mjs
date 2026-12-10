// Turns the originals into web-ready images.
//
//   originals/<project>/<name>.jpg  →  public/media/<project>/<name>-{thumb,800,1600}.webp
//
// It also records each image's dimensions in src/content/media.json, so pages
// can reserve the right space before an image has loaded.
// The originals folder is ignored by git. Run with: npm run media

import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ORIGINALS = "originals";
const OUTPUT = "public/media";
const MANIFEST = "src/content/media.json";
const IMAGE = /\.(jpe?g|png|webp|avif|tiff?)$/i;

const VARIANTS = [
  { suffix: "thumb", resize: { height: 320 }, quality: 72 },
  { suffix: "800", resize: { width: 800 }, quality: 78 },
  { suffix: "1600", resize: { width: 1600 }, quality: 72 },
];

if (!existsSync(ORIGINALS)) {
  console.error(`No "${ORIGINALS}" folder found. See README.md, "Add a project".`);
  process.exit(1);
}

// Keep existing entries, so originals of older projects need not be present.
const manifest = existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, "utf8")) : {};

const projects = (await readdir(ORIGINALS, { withFileTypes: true })).filter((e) => e.isDirectory());

for (const { name: project } of projects) {
  const outDir = path.join(OUTPUT, project);
  await mkdir(outDir, { recursive: true });
  manifest[project] ??= {};

  for (const file of (await readdir(path.join(ORIGINALS, project))).sort()) {
    if (!IMAGE.test(file)) continue;
    const name = path.parse(file).name;
    // rotate() applies the camera's orientation before the metadata is dropped
    const source = sharp(path.join(ORIGINALS, project, file)).rotate();

    for (const { suffix, resize, quality } of VARIANTS) {
      const output = path.join(outDir, `${name}-${suffix}.webp`);
      const { width, height } = await source
        .clone()
        .resize({ ...resize, withoutEnlargement: true })
        .webp({ quality })
        .toFile(output);
      if (suffix === "1600") manifest[project][name] = { width, height };
      const { size } = await stat(output);
      console.log(`${output.replaceAll("\\", "/")}  ${width}×${height}  ${Math.round(size / 1024)} KB`);
    }
  }
}

const sorted = Object.fromEntries(
  Object.entries(manifest)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([project, images]) => [
      project,
      Object.fromEntries(Object.entries(images).sort(([a], [b]) => a.localeCompare(b))),
    ]),
);
await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
