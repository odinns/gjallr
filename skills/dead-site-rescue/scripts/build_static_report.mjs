#!/usr/bin/env node
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ensureArg, escapeHtml, parseArgs } from './lib.mjs';

const args = parseArgs(process.argv);
const dossierPath = ensureArg(args, 'dossier');
const out = ensureArg(args, 'out');
const dossier = JSON.parse(await readFile(dossierPath, 'utf8'));

const list = (items, render = (item) => escapeHtml(item)) => {
  if (!items || items.length === 0) {
    return '<p class="muted">No evidence recorded.</p>';
  }

  return `<ul>${items.map((item) => `<li>${render(item)}</li>`).join('')}</ul>`;
};

const swatches = (items = []) =>
  items.length === 0
    ? '<p class="muted">No colors extracted.</p>'
    : `<div class="swatches">${items.map((item) => `<span><i style="background:${escapeHtml(item.value)}"></i>${escapeHtml(item.value)}</span>`).join('')}</div>`;

const pages = dossier.material?.pages ?? dossier.pages ?? [];
const media = dossier.media ?? dossier.source_inventory?.media ?? [];
const colors = dossier.visual_tokens?.colors ?? dossier.colors ?? [];

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Gjallr Rescue Report - ${escapeHtml(dossier.project ?? 'Dead Site')}</title>
  <link rel="stylesheet" href="assets/report.css">
</head>
<body>
  <header>
    <p>Gjallr rescue report</p>
    <h1>${escapeHtml(dossier.project ?? 'Dead Site')}</h1>
    <span>${escapeHtml(dossier.verdict?.confidence ?? 'confidence unknown')}</span>
  </header>
  <main>
    <section class="verdict">
      <h2>Executive Verdict</h2>
      <p>${escapeHtml(dossier.verdict?.summary ?? dossier.verdict?.best_rescue_target ?? 'No verdict recorded.')}</p>
    </section>
    <section>
      <h2>Safety Findings</h2>
      ${list(dossier.safety_findings ?? dossier.source_inventory?.suspicious, (item) => escapeHtml(item.reason ? `${item.path}: ${item.reason}` : item))}
    </section>
    <section>
      <h2>Source Evidence</h2>
      ${list(dossier.source_roots ?? dossier.source_inventory?.source_roots, (item) => escapeHtml(item.path ? `${item.path} (${item.signal ?? 'signal'})` : item))}
    </section>
    <section>
      <h2>Content Inventory</h2>
      ${list(pages.slice(0, 20), (page) => `<strong>${escapeHtml(page.title || page.path)}</strong><br><span>${escapeHtml(page.route_hint ?? page.path ?? '')}</span><p>${escapeHtml(page.text_sample ?? '').slice(0, 280)}</p>`)}
    </section>
    <section>
      <h2>Media Gallery</h2>
      ${list(media.slice(0, 40), (item) => escapeHtml(item.path ?? item.src ?? item))}
    </section>
    <section>
      <h2>Visual Tokens</h2>
      ${swatches(colors)}
    </section>
    <section>
      <h2>Layout Notes</h2>
      ${list(dossier.layout_notes ?? pages.flatMap((page) => page.layout_hints?.likely_regions ?? []).slice(0, 20))}
    </section>
    <section>
      <h2>Wayback Comparison</h2>
      ${list(dossier.wayback_notes)}
    </section>
    <section>
      <h2>Rebuild Brief</h2>
      <p>${escapeHtml(dossier.builder_brief ?? 'Rebuild as a clean Laravel app using Blade, Tailwind v4, and Alpine.js. Preserve evidence. Do not recreate WordPress.')}</p>
    </section>
  </main>
  <script src="assets/report.js"></script>
</body>
</html>
`;

const css = `:root{color-scheme:light;--ink:#171717;--muted:#666;--line:#ddd;--paper:#fafafa;--panel:#fff;--accent:#0f766e}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.55 ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}header{padding:48px min(6vw,72px);background:#151515;color:white}header p{margin:0 0 8px;text-transform:uppercase;letter-spacing:.08em;color:#a7f3d0;font-size:12px}header h1{margin:0;font-size:clamp(36px,7vw,76px);line-height:1}header span{display:inline-block;margin-top:18px;color:#d4d4d4}main{max-width:1180px;margin:0 auto;padding:28px min(4vw,40px) 64px}section{padding:28px 0;border-bottom:1px solid var(--line)}h2{margin:0 0 14px;font-size:22px}ul{margin:0;padding-left:20px}li{margin:0 0 12px}.verdict p{font-size:22px;max-width:820px}.muted{color:var(--muted)}.swatches{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}.swatches span{display:flex;align-items:center;gap:10px;border:1px solid var(--line);background:var(--panel);padding:8px}.swatches i{width:32px;height:32px;border:1px solid rgba(0,0,0,.2)}@media(max-width:720px){header{padding:34px 20px}main{padding:18px 20px 48px}.verdict p{font-size:18px}}`;
const js = `document.documentElement.dataset.reportReady='true';`;

await mkdir(join(out, 'assets'), { recursive: true });
await writeFile(join(out, 'index.html'), html);
await writeFile(join(out, 'assets', 'report.css'), css);
await writeFile(join(out, 'assets', 'report.js'), js);
