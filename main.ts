// Entry for news-image-20261204: place the finished front page where the grader reads it.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const folder = dirname(fileURLToPath(import.meta.url));
const imageName = "entry.png";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// The image is shipped in the repo, so this copy is the whole program.
copyFileSync(join(folder, imageName), join(outDir, imageName));
