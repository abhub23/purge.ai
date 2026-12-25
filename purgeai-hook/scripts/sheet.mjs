// One picture with the middle frame of every scene, to check the film by eye.
// Uses ffmpeg from PATH when present; otherwise the ffmpeg and headless browser that Remotion already installed.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { cuts } from '../src/timeline.ts';

const root = resolve(import.meta.dirname, '..');
const frames = cuts.map((c) => (c.id === 'name' ? c.end - 2 : Math.floor((c.at + c.end) / 2)));

function onPath(bin) {
  try { execFileSync(bin, ['-version'], { stdio: 'ignore' }); return true; } catch { return false; }
}

if (onPath('ffmpeg')) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', 'out/hook.mp4', '-vf', `select='${frames.map((n) => `eq(n,${n})`).join('+')}',scale=480:-1,tile=5x6:padding=4`, '-fps_mode', 'passthrough', '-frames:v', '1', 'out/sheet.png'], { stdio: 'inherit', cwd: root });
} else {
  const compositor = readdirSync(join(root, 'node_modules/@remotion')).find((d) => d.startsWith('compositor-'));
  const ffmpeg = join(root, 'node_modules/@remotion', compositor, process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg');
  const chrome = (function find(dir) {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) { const hit = find(p); if (hit) return hit; }
      else if (/^chrome-headless-shell(\.exe)?$/.test(e.name)) return p;
    }
    return null;
  })(join(root, 'node_modules/.remotion'));
  if (!existsSync(ffmpeg) || !chrome) throw new Error('No ffmpeg on PATH and no bundled Remotion ffmpeg/browser found');
  const dir = join(root, 'out/sheet-frames');
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const tiles = cuts.map((c, i) => {
    const file = join(dir, `${String(i).padStart(2, '0')}-${c.id}.png`);
    execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', ((frames[i] + 0.5) / 60).toFixed(4), '-i', join(root, 'out/hook.mp4'), '-frames:v', '1', '-vf', 'scale=480:-1', file], { stdio: 'inherit' });
    return file;
  });
  const html = join(dir, 'sheet.html');
  writeFileSync(html, `<!doctype html><body style="margin:0;background:#000;display:grid;grid-template-columns:repeat(5,480px);gap:4px;padding:4px">${tiles.map((f) => `<img src="file:///${f.replace(/\\/g, '/')}" width="480" height="270">`).join('')}</body>`);
  const { chromium } = await import('playwright-core');
  const browser = await chromium.launch({ executablePath: chrome });
  const page = await browser.newPage({ viewport: { width: 5 * 480 + 6 * 4, height: 6 * 270 + 7 * 4 }, deviceScaleFactor: 1 });
  await page.goto(`file:///${html.replace(/\\/g, '/')}`);
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: join(root, 'out/sheet.png') });
  await browser.close();
}
console.log(`out/sheet.png: ${cuts.map((c) => c.id).join(', ')}`);
