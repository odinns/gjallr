#!/usr/bin/env node
import { mkdir } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ensureArg, parseArgs, walk, writeJson } from './lib.mjs';

const args = parseArgs(process.argv);
const root = ensureArg(args, 'root');
const out = ensureArg(args, 'out');
const htmlFiles = (await walk(root, { maxFiles: args['max-files'] })).filter((file) => ['.html', '.htm'].includes(extname(file).toLowerCase()));

let chromium;

try {
  ({ chromium } = await import('playwright'));
} catch {
  await writeJson(join(out, 'render-summary.json'), {
    generated_by: 'dead-site-rescue/render_static',
    rendered: [],
    skipped: 'Playwright is not installed.',
  });
  process.exit(0);
}

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const rendered = [];

try {
  for (const file of htmlFiles.slice(0, Number(args.limit ?? 10))) {
    const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 1440, height: 1100 } });
    await page.route('**/*', (route) => {
      const url = route.request().url();
      return url.startsWith('file://') ? route.continue() : route.abort();
    });

    await page.goto(pathToFileURL(file).href, { waitUntil: 'domcontentloaded' });
    const screenshot = `${basename(file).replace(/\W+/g, '-')}.png`;
    await page.screenshot({ path: join(out, screenshot), fullPage: true });
    await page.close();
    rendered.push({ source: file.replace(`${root}/`, ''), screenshot });
  }
} finally {
  await browser.close();
}

await writeJson(join(out, 'render-summary.json'), {
  generated_by: 'dead-site-rescue/render_static',
  rendered,
});
