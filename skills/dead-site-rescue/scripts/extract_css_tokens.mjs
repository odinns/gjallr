#!/usr/bin/env node
import { extname } from 'node:path';
import { ensureArg, parseArgs, safeReadText, walk, writeJson } from './lib.mjs';

const args = parseArgs(process.argv);
const root = ensureArg(args, 'root');
const out = ensureArg(args, 'out');
const files = (await walk(root, { maxFiles: args['max-files'] })).filter((file) => extname(file).toLowerCase() === '.css');

const uniq = (values) => [...new Set(values.filter(Boolean))].sort();
const colors = [];
const fonts = [];
const breakpoints = [];
const spacing = [];
const selectors = [];

for (const file of files) {
  const css = await safeReadText(file);
  const source = file.replace(`${root}/`, '');

  for (const match of css.matchAll(/#[0-9a-f]{3,8}\b|rgba?\([^)]+\)|hsla?\([^)]+\)/gi)) {
    colors.push({ value: match[0], source });
  }

  for (const match of css.matchAll(/font-family\s*:\s*([^;]+)/gi)) {
    fonts.push({ value: match[1].trim(), source });
  }

  for (const match of css.matchAll(/@media[^{]+\((?:min|max)-width\s*:\s*([^)]+)\)/gi)) {
    breakpoints.push({ value: match[1].trim(), source });
  }

  for (const match of css.matchAll(/(?:margin|padding|gap|width|max-width|min-height|height)\s*:\s*([^;]+)/gi)) {
    spacing.push({ property: match[0].split(':')[0].trim(), value: match[1].trim(), source });
  }

  for (const match of css.matchAll(/(^|})\s*([^{@}][^{]+)\s*\{/g)) {
    selectors.push(...match[2].split(',').map((selector) => ({ value: selector.trim(), source })).filter((selector) => selector.value.length < 90));
  }
}

await writeJson(out, {
  generated_by: 'dead-site-rescue/extract_css_tokens',
  root,
  colors: uniq(colors.map((item) => JSON.stringify(item))).map((item) => JSON.parse(item)),
  fonts: uniq(fonts.map((item) => JSON.stringify(item))).map((item) => JSON.parse(item)),
  breakpoints: uniq(breakpoints.map((item) => JSON.stringify(item))).map((item) => JSON.parse(item)),
  spacing: spacing.slice(0, 200),
  repeated_component_clues: selectors
    .filter((selector) => /(header|nav|hero|card|gallery|product|footer|sidebar|menu|button|content)/i.test(selector.value))
    .slice(0, 100),
});
