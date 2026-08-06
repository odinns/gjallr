#!/usr/bin/env node
import { basename } from 'node:path';
import { ensureArg, fileSummary, parseArgs, safeReadText, walk, writeJson } from './lib.mjs';

const args = parseArgs(process.argv);
const out = ensureArg(args, 'out');
const dumpPaths = [];

if (args.dump) {
  dumpPaths.push(String(args.dump));
} else {
  const root = ensureArg(args, 'root');
  const files = await walk(root, { maxFiles: args['max-files'] });
  dumpPaths.push(...files.filter((file) => /\.sql$/i.test(file)));
}

const tablePattern = /(?:CREATE\s+TABLE|INSERT\s+INTO)\s+(?:IF\s+NOT\s+EXISTS\s+)?[`"]?([a-zA-Z0-9_]+)[`"]?/gi;
const urlPattern = /https?:\/\/[^'"\s<>)]+/gi;

const dumps = [];

for (const dump of dumpPaths) {
  const text = await safeReadText(dump, 8 * 1024 * 1024);
  const tables = [...new Set([...text.matchAll(tablePattern)].map((match) => match[1]))].sort();
  const prefixes = [...new Set(tables.map((table) => table.includes('_') ? `${table.split('_')[0]}_` : '').filter(Boolean))].sort();
  const urls = [...new Set((text.match(urlPattern) ?? []).slice(0, 50))];
  const lowerTables = tables.map((table) => table.toLowerCase());

  dumps.push({
    ...(await fileSummary(process.cwd(), dump)),
    file: basename(dump),
    tables,
    prefixes,
    urls,
    likely_wordpress: ['posts', 'options', 'users'].every((name) =>
      lowerTables.some((table) => table === name || table.endsWith(`_${name}`)),
    ),
    content_like_tables: tables.filter((table) => /(post|page|content|article|news|event|product|entry)/i.test(table)),
    media_like_tables: tables.filter((table) => /(media|file|asset|image|upload|attachment)/i.test(table)),
    user_like_tables: tables.filter((table) => /(user|member|customer|account)/i.test(table)),
  });
}

await writeJson(out, {
  generated_by: 'dead-site-rescue/sql_inventory',
  dumps,
});
