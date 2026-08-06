# Safety Gate

Old sites are hostile until proven boring.

## Do First

- Work on a copy when possible.
- Treat PHP, JS, archives, uploads, and config files as untrusted input.
- Read source as text. Do not execute it.
- Keep original paths in evidence so a builder can trace every claim.
- Record findings as `clear`, `suspicious`, `blocked`, or `unknown`.

## Flag These

- PHP in upload or media folders.
- `eval`, `assert`, `base64_decode`, `gzinflate`, `str_rot13`, `shell_exec`, `passthru`, `system`, `proc_open`, `popen`.
- Long unreadable JavaScript strings, packed scripts, `document.write`, hidden iframes, external casino/pharma/spam links.
- `.php`, `.phtml`, `.phar`, `.cgi`, `.pl`, `.sh`, `.exe`, `.dll`, `.so`, `.jar` inside writable-looking folders.
- Freshly modified code inside old backups when the dates do not fit the project.
- Multiple unrelated domains injected into templates, posts, or options.

## Render Rule

Do not render old runtime code. Static HTML can be inspected through a sandbox that blocks scripts and network calls. If the page needs live PHP to appear, capture the evidence another way.
