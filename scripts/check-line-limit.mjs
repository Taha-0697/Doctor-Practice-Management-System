import fs from "node:fs";
import path from "node:path";

const MAX_LINES = 50;
const ROOTS = ["apps", "packages"];
const EXTS = new Set([".ts", ".tsx"]);
const IGNORE = new Set(["node_modules", ".next", ".expo", "dist"]);
const violations = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (EXTS.has(path.extname(entry.name))) {
      const lines = fs.readFileSync(full, "utf8").split(/\r?\n/).length;
      if (lines > MAX_LINES) violations.push({ file: full, lines });
    }
  }
}

ROOTS.forEach((r) => walk(r));
if (violations.length > 0) {
  console.error(`Files exceeding ${MAX_LINES} lines:`);
  violations.forEach((v) => console.error(`  ${v.file}: ${v.lines} lines`));
  process.exit(1);
}
console.log(`All source files are <= ${MAX_LINES} lines.`);

