# Gjallr

Gjallr picks through dead backed-up websites for the gold a builder needs.

It started with WordPress because WordPress leaves excellent rubble. The larger job is messier: find the source root, pair the right SQL dump, inspect safely, recover the material, and make the evidence readable before anyone starts rebuilding.

Project site: <https://odinns.github.io/gjallr/>

## What It Does

- Recovers textual content, comments, captions, forms, menus, slugs, dates, and metadata.
- Inventories media, assets, downloads, upload records, and missing files.
- Inspects SQL tables and structured data before choosing an importer.
- Preserves routes, redirects, canonical hints, and SEO clues.
- Extracts colors, typography, spacing clues, layout regions, and screenshot evidence.
- Compares Wayback snapshots when the archive is useful and bounded.
- Writes builder dossiers and static rescue reports for human and AI reconstruction work.

## What It Does Not Do

- Repair WordPress.
- Emulate plugins or themes.
- Generate a finished website by magic.
- Turn into a CMS with a fake moustache.
- Run old PHP, plugins, themes, cron jobs, shell files, uploaded code, or old-site JavaScript.

## Analyze A Source

Defaults are wired to the local sample paths in `config/gjallr.php`, but real work should pass paths explicitly:

```bash
php artisan gjallr:analyze-source \
  --sql-dump=/path/to/site.sql.gz \
  --site-path=/path/to/site-root \
  --source-label="my old site"
```

Add `--json` for the full profile on stdout. Artifacts are written under `storage/app/gjallr/analysis/`.

Add `--with-wayback` to run a bounded Internet Archive availability check for the detected `home_url` or `site_url`:

```bash
php artisan gjallr:analyze-source \
  --sql-dump=/path/to/site.sql.gz \
  --site-path=/path/to/site-root \
  --source-label="my old site" \
  --with-wayback
```

Set a real user agent before making archive requests:

```env
WAYBACK_MACHINE_USER_AGENT="gjallr-site-rescue/1.0 (you@example.com)"
```

## Import And Browse The Rescued Site

```bash
php artisan gjallr:import \
  --sql-dump=/path/to/site.sql.gz \
  --site-path=/path/to/site-root \
  --source-label="my old site"
```

After import, Gjallr is already a runnable Laravel app. It serves the rescued homepage, content pages, taxonomy archives, navigation menus, comments, and media through normal Laravel routes. No WordPress boot. No plugin roulette. Just the rescued material in a clean runtime.

Open the app at whatever host you use for local development or deployment:

```text
https://your-rescue-app.test/
```

Each content page also exposes AI-friendly JSON:

```text
https://your-rescue-app.test/some-page?format=json
```

That JSON includes the site metadata, page body HTML, SEO fields, route path, taxonomies, media, comments, and menus. It is meant for builders and AI agents that need structured evidence while rebuilding the site as a real Laravel application.

Gjallr stores media URLs as `/rescued-media/{path}`. Runtime media lookup checks the old local WordPress upload first, then Gjallr-owned recovered storage. If neither exists, it returns 404.

## Wayback Rescue

Recover missing uploads:

```bash
php artisan gjallr:wayback:recover-media \
  --source-label="my old site" \
  --limit=50
```

Use `--dry-run` before downloading. Use `--force` only when replacing already recovered files is intentional.

Find archived HTML paths that are not represented by current content, taxonomy routes, or redirect rules:

```bash
php artisan gjallr:wayback:discover-urls \
  --source-label="my old site" \
  --limit=500
```

This writes suggestions only. It does not create redirects. Archive evidence is useful, not law.

## Build Dossier

`gjallr:build` is the handoff from salvage to reconstruction.

It does not generate the final site. It writes a dossier for a builder, or for a builder working with AI, so the revived Laravel app can be designed deliberately instead of becoming a WordPress-shaped shadow.

```bash
php artisan gjallr:build \
  --source-label="my old site" \
  --format=both
```

The dossier includes:

- site metadata
- content and route inventory
- taxonomy paths
- media paths and local availability
- redirect rules
- safety findings and uncertainty
- visual tokens and layout evidence when available
- builder notes and an AI frontend brief

Artifacts are written under `storage/app/gjallr/build/`.

## Static Rescue Reports

The rescue skill can also produce a static report from extracted evidence. It opens from the local filesystem, uses Gjallr-owned HTML/CSS/JS, and does not run old-site scripts.

The report is for inspection, not performance. It shows the verdict, safety findings, source roots, SQL matches, content samples, media status, color swatches, layout notes, Wayback comparison notes, and the rebuild brief.

Recovered colors are evidence swatches, not the report skin. The builder drives the final site.

## Agent Rescue Skill

Gjallr includes a bundled agent skill at `skills/dead-site-rescue/SKILL.md`.

Use it when the source is not obviously WordPress, when the database dump sits beside the site instead of inside it, or when the goal is a safety-first material dossier and static rescue report. The skill forces the agent to inspect filesystem signals, SQL schema, content, media, colors, layout evidence, and Wayback clues before deciding what kind of rescue is possible.

Gjallr’s frontend defaults are Laravel, Blade, Tailwind v4, and Alpine.js. No UI kit is added by default. Modern tools are defaults, not taste.

## Development

```bash
composer install
composer test
composer analyse
composer format:test
composer refactor:test
composer test:all
```

`composer test:all` is the release gate.

## Versioning

Versions come from Git tags. Do not add a `version` field to `composer.json`.

## Contributing

Keep changes small. Preserve the ingestion, transformation, and runtime boundaries. If a change makes Gjallr behave more like a CMS, it is probably wrong.

## Security

Report security issues privately. Downloaded archives and imported WordPress data are untrusted input.

## License

MIT.
