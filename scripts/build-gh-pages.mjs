import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const tmpDir = path.join(root, ".gh-pages-tmp");

const serverOnlyTargets = [
  "src/proxy.ts",
  "src/app/admin",
  "src/app/api",
  "src/actions",
  "src/components/admin",
];

function ensureCleanTmp() {
  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.mkdirSync(tmpDir, { recursive: true });
}

function moveAside() {
  ensureCleanTmp();
  for (const rel of serverOnlyTargets) {
    const srcPath = path.join(root, rel);
    if (!fs.existsSync(srcPath)) continue;
    const destPath = path.join(tmpDir, rel);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.renameSync(srcPath, destPath);
  }
}

function restoreAll() {
  for (const rel of serverOnlyTargets) {
    const destPath = path.join(root, rel);
    const savedPath = path.join(tmpDir, rel);
    if (!fs.existsSync(savedPath)) continue;
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.renameSync(savedPath, destPath);
  }
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

try {
  console.log("[gh-pages] Preparing clean static export environment...");
  fs.rmSync(path.join(root, ".next"), { recursive: true, force: true });
  fs.rmSync(path.join(root, "out"), { recursive: true, force: true });
  moveAside();

  console.log("[gh-pages] Running next typegen & static export build...");
  const env = {
    ...process.env,
    STATIC_EXPORT: "true",
    NEXT_PUBLIC_STATIC_EXPORT: "true",
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL || "https://eddogustian.github.io",
    NEXT_PUBLIC_INQUIRY_API_URL:
      process.env.NEXT_PUBLIC_INQUIRY_API_URL ||
      "https://eddogustian.kanandigital.com/api/inquiries",
  };

  execSync("npx next typegen && npx next build", {
    stdio: "inherit",
    env,
  });

  const outDir = path.join(root, "out");
  fs.writeFileSync(path.join(outDir, ".nojekyll"), "");

  // Clean fallback redirect for legacy /id path on GitHub Pages
  const basePath = process.env.PAGES_BASE_PATH || "";
  const targetHome = `${basePath}/`;
  const idDir = path.join(outDir, "id");
  fs.mkdirSync(idDir, { recursive: true });
  fs.writeFileSync(
    path.join(idDir, "index.html"),
    `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=${targetHome}"><link rel="canonical" href="${env.NEXT_PUBLIC_SITE_URL}/"><title>Redirecting...</title></head><body><script>window.location.replace("${targetHome}");</script></body></html>\n`
  );

  console.log("[gh-pages] Static export ready in ./out");
} finally {
  console.log("[gh-pages] Restoring full-stack server files...");
  restoreAll();
  fs.rmSync(path.join(root, ".next"), { recursive: true, force: true });
}
