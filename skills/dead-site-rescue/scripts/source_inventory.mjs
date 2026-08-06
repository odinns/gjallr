#!/usr/bin/env node
import { dirname, extname } from 'node:path';
import {
  ensureArg,
  executableExtensions,
  fileSummary,
  findSuspiciousPatterns,
  mediaExtensions,
  parseArgs,
  safeReadText,
  textExtensions,
  walk,
  writeJson,
} from './lib.mjs';

const args = parseArgs(process.argv);
const root = ensureArg(args, 'root');
const out = ensureArg(args, 'out');
const files = await walk(root, { maxFiles: args['max-files'] });

const summaries = [];
const sourceRoots = [];
const sqlDumps = [];
const media = [];
const suspicious = [];

for (const file of files) {
  const summary = await fileSummary(root, file);
  const extension = summary.extension;
  summaries.push(summary);

  if (['index.php', 'index.html', 'wp-config.php', '.htaccess'].includes(summary.name)) {
    sourceRoots.push({ path: dirname(summary.path), signal: summary.name });
  }

  if (/\.sql(?:\.(?:gz|zip|bz2|xz))?$/i.test(summary.name)) {
    sqlDumps.push(summary);
  }

  if (mediaExtensions.has(extension)) {
    media.push(summary);
  }

  if (executableExtensions.has(extension) && /(?:uploads?|media|files|cache|tmp|temp)\//i.test(summary.path)) {
    suspicious.push({ path: summary.path, reason: 'executable file in writable-looking folder' });
  }

  if (textExtensions.has(extension)) {
    const text = await safeReadText(file);
    const patterns = findSuspiciousPatterns(text);

    if (patterns.length > 0) {
      suspicious.push({ path: summary.path, reason: 'suspicious code or spam marker', patterns });
    }
  }
}

await writeJson(out, {
  generated_by: 'dead-site-rescue/source_inventory',
  root,
  counts: {
    files: summaries.length,
    source_root_signals: sourceRoots.length,
    sql_dumps: sqlDumps.length,
    media: media.length,
    suspicious_findings: suspicious.length,
  },
  source_roots: sourceRoots,
  sql_dumps: sqlDumps,
  media,
  suspicious,
  files: summaries,
});
