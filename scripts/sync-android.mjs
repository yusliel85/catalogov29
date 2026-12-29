import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const distDir = path.join(rootDir, 'dist');
const androidAssetsPublicDir = path.join(rootDir, 'android', 'app', 'src', 'main', 'assets', 'public');
const androidAssetsRootDir = path.join(rootDir, 'android', 'app', 'src', 'main', 'assets');
const androidAssetsRootBundlesDir = path.join(androidAssetsRootDir, 'assets');
const androidAssetsRootIndexHtml = path.join(androidAssetsRootDir, 'index.html');
const excludedFiles = new Set(['server.cjs', 'server.cjs.map']);

function copyRecursiveSync(src, dest) {
  if (!fs.existsSync(src)) return;
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const child of fs.readdirSync(src)) {
      if (excludedFiles.has(child)) continue;
      copyRecursiveSync(path.join(src, child), path.join(dest, child));
    }
  } else {
    if (excludedFiles.has(path.basename(src))) return;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

if (!fs.existsSync(distDir)) {
  console.error('Error: dist/ directory does not exist. Run "npx vite build" first.');
  process.exit(1);
}

// Clean previous web assets in Android project
if (fs.existsSync(androidAssetsPublicDir)) {
  fs.rmSync(androidAssetsPublicDir, { recursive: true, force: true });
}
fs.mkdirSync(androidAssetsPublicDir, { recursive: true });

if (fs.existsSync(androidAssetsRootBundlesDir)) {
  fs.rmSync(androidAssetsRootBundlesDir, { recursive: true, force: true });
}
if (fs.existsSync(androidAssetsRootIndexHtml)) {
  fs.rmSync(androidAssetsRootIndexHtml, { force: true });
}
for (const oldFile of excludedFiles) {
  const oldRootFile = path.join(androidAssetsRootDir, oldFile);
  if (fs.existsSync(oldRootFile)) {
    fs.rmSync(oldRootFile, { force: true });
  }
}

// Copy dist/* (excluding server.cjs*) to android/app/src/main/assets/public/ and android/app/src/main/assets/
copyRecursiveSync(distDir, androidAssetsPublicDir);
copyRecursiveSync(distDir, androidAssetsRootDir);

console.log('Successfully synced web build from dist/ to android/app/src/main/assets/public/ and android/app/src/main/assets/');
