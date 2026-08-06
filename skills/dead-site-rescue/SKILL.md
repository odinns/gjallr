---
name: dead-site-rescue
description: Recover rebuild material from dead backed-up websites, old WordPress installs, custom PHP apps, static exports, SQL dumps, Wayback evidence, and messy hosting archives. Use when producing a safety-first rescue dossier, static rescue report, or Laravel rebuild brief from inert source material.
---

# Dead Site Rescue

Use this skill when the source is an old website and the job is to recover what a builder needs.

The job is not to resurrect WordPress. The job is to pick through the rubble for the gold: copy, routes, media, tables, colors, layout clues, screenshots, archive evidence, and uncertainty.

```text
Dead source in. Builder dossier and static rescue report out.
```

Gjallr rebuilds with modern defaults: Laravel, Blade, Tailwind v4, and Alpine.js. Those are tools, not design opinions.

## Hard Rules

- Treat every old source tree as untrusted evidence.
- Inspect files as inert text and bytes.
- Never execute old PHP, plugins, themes, cron jobs, shell files, uploaded code, or old-site JavaScript.
- Never load old scripts into the static report.
- Do not assume WordPress. WordPress is one source type.
- Keep ingestion mess out of the runtime. No `wp_*` thinking in Laravel runtime code.
- Label guesses as guesses.
- Prefer recovered evidence over component-library taste.
- Produce material a builder can inspect before rebuilding anything.

## Workflow

1. **Safety gate**
   - Read [safety.md](references/safety.md) when the source includes PHP, JS, uploads, plugins, themes, unknown archives, or anything suspicious.
   - Inventory the source. Flag packed scripts, injected links, shells, strange writable code, spam markers, and executable upload files.
   - Do not render source files until the suspicious surface is understood.

2. **Inventory source roots and dumps**
   - Use `scripts/source_inventory.mjs --root <path> --out <file.json>` for filesystem evidence.
   - Use `scripts/sql_inventory.mjs --root <path> --out <file.json>` or `--dump <dump.sql>` for SQL evidence.
   - Pair roots and dumps by path, names, timestamps, table prefixes, config values, and repeated archive copies.

3. **Extract rebuild material**
   - Read [content-extraction.md](references/content-extraction.md) for content material.
   - Use `scripts/extract_material.mjs --root <site-root> --out <file.json>` for headings, body text, links, images, forms, tables, metadata, and layout hints.
   - Use `scripts/extract_css_tokens.mjs --root <site-root> --out <file.json>` for colors, fonts, breakpoints, selectors, and spacing clues.
   - Read [asset-salvage.md](references/asset-salvage.md) when media, downloads, thumbnails, or missing uploads matter.
   - Read [sql-inspection.md](references/sql-inspection.md) for custom tables and dump pairing.

4. **Use Wayback when it earns the trip**
   - Read [wayback-comparison.md](references/wayback-comparison.md).
   - Prefer an exact snapshot and date when the user provides one.
   - Dry-run first. Compare copy, layout, media, and routes. Treat archive evidence as evidence, not law.

5. **Render safely when useful**
   - Read [static-rendering.md](references/static-rendering.md).
   - Use `scripts/render_static.mjs --root <site-root> --out <dir>` only for static HTML snapshots and only when Playwright is available.
   - The renderer blocks network requests and script execution. Old-site JS remains dead.

6. **Write the dossier and report**
   - Read [builder-handoff.md](references/builder-handoff.md) for the dossier and AI brief.
   - Use `scripts/build_static_report.mjs --dossier <dossier.json> --out <report-dir>` to create a static report.
   - The report is Gjallr-owned HTML/CSS/JS. No CDN. No old runtime dependency. No copied old scripts.

## Dossier Shape

Return or write a dossier with these top-level sections:

```markdown
# Rescue Dossier: <site/project name>

## Verdict
- Likely source type:
- Confidence:
- Best rescue target:
- Main uncertainty:

## Safety Findings
- Suspicious files:
- Suspicious code patterns:
- Executable uploads:
- Safe-to-render status:

## Source Evidence
- Candidate source roots:
- Candidate SQL dumps:
- Matching signals:
- Duplicate copies:
- Wayback or screenshot evidence:

## Recovered Material
- Textual content:
- Routes and SEO clues:
- Media and assets:
- Tables and structured data:
- Colors and visual language:
- Layout evidence:

## Missing Or Uncertain
- Missing files:
- Conflicting evidence:
- Archive-only claims:
- Low-confidence guesses:

## Builder Brief
- What should be reproduced:
- What should be simplified:
- What should not be copied:
- Laravel runtime shape:
- AI frontend brief:
```

## Daddy's Birthday Rule

Use Daddy's Birthday / Daddy's Day Giveaway as the reminder case.

It has old website folders and SQL dumps, but no obvious `wp-config.php`. The WordPress-only detector missed it because the site appears to be an older custom PHP project.

If a task calls Daddy's Birthday Giveaway a WordPress proof case, correct it. It is the example that proves Gjallr must be broader than WordPress.

## Optional References

External UI libraries are references only. Do not add a UI kit dependency by default. Recovered colors, spacing, screenshots, and layout patterns beat a component library every time.
