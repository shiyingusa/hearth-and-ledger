// Hearth & Ledger: the entry point that hands the budget site in to make.fun.
//
// The site itself lives in app/ as plain static files: index.html plus its
// scripts and styles, no build step, nothing loaded over the network. This
// program only packages it: it copies app/ and screenshots/ from beside this
// file into the output directory, then asks the vendored make.fun library to
// write dossier.json, the summary the judge reads. The library decides the
// exact bytes of dossier.json, so this file must leave
// vendor/makefun-frontend.ts untouched and pass it the scorer's caps.
//
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const sourceDir = fileURLToPath(new URL(".", import.meta.url));
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

fs.mkdirSync(destinationDir, { recursive: true });
fs.cpSync(path.join(sourceDir, "app"), path.join(destinationDir, "app"), {
  recursive: true,
});
fs.mkdirSync(path.join(destinationDir, "screenshots"), { recursive: true });
if (fs.existsSync(path.join(sourceDir, "screenshots"))) {
  fs.cpSync(
    path.join(sourceDir, "screenshots"),
    path.join(destinationDir, "screenshots"),
    { recursive: true },
  );
}

// The scorer's caps: text is capped by size, and the rest refuse an entry the
// scorer would refuse (more than 4 screenshots, one over 256 KiB, more than
// 993 entries in app/, or more than 16 MiB of app files).
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};
fs.writeFileSync(
  path.join(destinationDir, "dossier.json"),
  buildDossier(destinationDir, caps),
);
