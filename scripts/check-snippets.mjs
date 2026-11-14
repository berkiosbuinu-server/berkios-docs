// Vérifie que les exemples de code de la doc compilent vraiment.
// Usage : BERKIOS_BIN=/chemin/vers/compiler/bin/berkios.mjs node scripts/check-snippets.mjs
import { readdirSync, readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";

const BIN = process.env.BERKIOS_BIN;
if (!BIN) { console.error("Définissez BERKIOS_BIN (chemin de compiler/bin/berkios.mjs)."); process.exit(2); }
const root = new URL("../content/", import.meta.url).pathname;
const tmp = mkdtempSync(join(tmpdir(), "bk-docs-"));
let ok = 0, ko = 0, n = 0;

for (const dir of ["core", "code", "galerie"]) {
  for (const f of readdirSync(join(root, dir)).filter((x) => x.endsWith(".md"))) {
    const md = readFileSync(join(root, dir, f), "utf8");
    for (const m of md.matchAll(/```text\n([\s\S]*?)```/g)) {
      const src = m[1];
      const isCore = /^\s*(module)\s/.test(src);
      const isBk = /^\s*(langue|language|idioma|lugha)\s/.test(src);
      if (!isCore && !isBk) continue; // fragment volontairement partiel
      const file = join(tmp, `s${++n}${isCore ? ".bks" : ".bk"}`);
      writeFileSync(file, src);
      const args = isCore ? [BIN, "core", file] : [BIN, "valider", file];
      const r = spawnSync("node", args, { encoding: "utf8" });
      if (r.status === 0) ok++; else { ko++; console.log(`✗ ${dir}/${f} (extrait ${n})\n${r.stdout}${r.stderr}`); }
    }
  }
}
console.log(`${ok} extrait(s) valide(s), ${ko} en erreur.`);
process.exit(ko ? 1 : 0);
