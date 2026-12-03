import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const line = "I'm sorry. I was 99.9% confident the bug was in auth.py. It was in auth.py — the other auth.py, on the other server.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = resolve(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, line, "utf8");
