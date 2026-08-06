#!/usr/bin/env node
import { dirname, extname } from 'node:path';
import { ensureArg, escapeHtml, parseArgs, safeReadText, walk, writeJson } from './lib.mjs';

const args = parseArgs(process.argv);
const root = ensureArg(args, 'root');
const out = ensureArg(args, 'out');
const files = await walk(root, { maxFiles: args['max-files'] });
const htmlFiles = files.filter((file) => ['.html', '.htm', '.php', '.phtml'].includes(extname(file).toLowerCase()));

const cleanText = (value) =>
  value
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const takeMatches = (text, pattern, mapper) => [...text.matchAll(pattern)].slice(0, 100).map(mapper);

const pages = [];

for (const file of htmlFiles) {
  const html = await safeReadText(file);

  if (!html) {
    continue;
  }

  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? '';
  const metaDescription = html.match(/<meta\s+[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i)?.[1] ?? '';
  const headings = takeMatches(html, /<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (match) => ({
    level: Number(match[1]),
    text: cleanText(match[2]),
  })).filter((item) => item.text !== '');
  const links = takeMatches(html, /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (match) => ({
    href: match[1],
    text: cleanText(match[2]),
  }));
  const images = takeMatches(html, /<img\b[^>]*src=["']([^"']+)["'][^>]*>/gi, (match) => ({
    src: match[1],
    alt: match[0].match(/\balt=["']([^"']*)["']/i)?.[1] ?? '',
  }));
  const tables = takeMatches(html, /<table\b[^>]*>[\s\S]*?<\/table>/gi, (match) => ({
    text: cleanText(match[0]).slice(0, 500),
  }));
  const forms = takeMatches(html, /<form\b[^>]*>[\s\S]*?<\/form>/gi, (match) => ({
    labels: takeMatches(match[0], /<label\b[^>]*>([\s\S]*?)<\/label>/gi, (label) => cleanText(label[1])),
    inputs: takeMatches(match[0], /<(?:input|textarea|select)\b[^>]*(?:name=["']([^"']+)["'])?[^>]*>/gi, (input) => input[1] ?? ''),
  }));
  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? html;

  pages.push({
    path: file.replace(`${root}/`, ''),
    route_hint: `/${file.replace(`${root}/`, '').replace(/(?:index)?\.(?:html?|php|phtml)$/i, '').replace(/\/$/, '')}`,
    title: cleanText(title),
    meta_description: metaDescription,
    headings,
    links,
    images,
    tables,
    forms,
    text_sample: cleanText(body).slice(0, 2000),
    layout_hints: {
      source_directory: dirname(file.replace(`${root}/`, '')),
      likely_regions: ['header', 'nav', 'main', 'aside', 'footer'].filter((region) => new RegExp(`<${region}\\b|class=["'][^"']*${region}`, 'i').test(html)),
    },
  });
}

await writeJson(out, {
  generated_by: 'dead-site-rescue/extract_material',
  root,
  pages,
  html_evidence_note: escapeHtml('Old scripts and styles were stripped from text extraction. Source files were not executed.'),
});
