import { lstat, mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { basename, dirname, extname, join, relative } from 'node:path';

export const textExtensions = new Set([
  '.css',
  '.htm',
  '.html',
  '.js',
  '.json',
  '.md',
  '.php',
  '.phtml',
  '.txt',
  '.xml',
]);

export const mediaExtensions = new Set([
  '.avif',
  '.gif',
  '.ico',
  '.jpeg',
  '.jpg',
  '.mp3',
  '.mp4',
  '.pdf',
  '.png',
  '.svg',
  '.webm',
  '.webp',
]);

export const executableExtensions = new Set([
  '.cgi',
  '.dll',
  '.exe',
  '.jar',
  '.phar',
  '.php',
  '.phtml',
  '.pl',
  '.sh',
  '.so',
]);

export const suspiciousPatterns = [
  /base64_decode\s*\(/i,
  /\beval\s*\(/i,
  /\bassert\s*\(/i,
  /\bgzinflate\s*\(/i,
  /\bstr_rot13\s*\(/i,
  /\bshell_exec\s*\(/i,
  /\bpassthru\s*\(/i,
  /\bsystem\s*\(/i,
  /\bproc_open\s*\(/i,
  /\bpopen\s*\(/i,
  /document\.write\s*\(/i,
  /<iframe\b[^>]*(?:display\s*:\s*none|width=["']?0|height=["']?0)/i,
  /\bcasino\b|\bpharma\b|\bviagra\b|\bpoker\b|\bpayday\b/i,
];

export const parseArgs = (argv) => {
  const args = {};

  for (let index = 2; index < argv.length; index += 1) {
    const value = argv[index];

    if (!value.startsWith('--')) {
      continue;
    }

    const [rawKey, inlineValue] = value.slice(2).split('=', 2);
    const next = argv[index + 1];

    if (inlineValue != null) {
      args[rawKey] = inlineValue;
    } else if (next != null && !next.startsWith('--')) {
      args[rawKey] = next;
      index += 1;
    } else {
      args[rawKey] = true;
    }
  }

  return args;
};

export const ensureArg = (args, key) => {
  if (!args[key]) {
    throw new Error(`Missing --${key}`);
  }

  return String(args[key]);
};

export const walk = async (root, options = {}) => {
  const maxFiles = Number(options.maxFiles ?? 5000);
  const skipDirs = new Set(['.git', 'node_modules', 'vendor', 'storage/framework', 'bootstrap/cache']);
  const files = [];
  const directories = [root];

  while (directories.length > 0 && files.length < maxFiles) {
    const current = directories.pop();
    let entries = [];

    try {
      entries = await readdir(current, { withFileTypes: true });
    } catch {
      continue;
    }

    for (const entry of entries) {
      const fullPath = join(current, entry.name);
      const relPath = relative(root, fullPath) || '.';

      if (entry.isDirectory()) {
        if (!skipDirs.has(relPath) && !skipDirs.has(entry.name)) {
          directories.push(fullPath);
        }
        continue;
      }

      if (entry.isFile()) {
        files.push(fullPath);
      }
    }
  }

  return files;
};

export const fileSummary = async (root, file) => {
  const info = await stat(file);
  const extension = extname(file).toLowerCase();

  return {
    path: relative(root, file),
    name: basename(file),
    extension,
    bytes: info.size,
    modified_at: info.mtime.toISOString(),
  };
};

export const safeReadText = async (file, limit = 1024 * 1024) => {
  const info = await lstat(file);

  if (info.size > limit) {
    return '';
  }

  return readFile(file, 'utf8').catch(() => '');
};

export const findSuspiciousPatterns = (text) =>
  suspiciousPatterns
    .filter((pattern) => pattern.test(text))
    .map((pattern) => pattern.source);

export const writeJson = async (path, value) => {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, `${JSON.stringify(value, null, 2)}\n`);
};

export const escapeHtml = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
