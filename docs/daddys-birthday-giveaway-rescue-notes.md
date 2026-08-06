# Daddy's Birthday Giveaway Rescue Notes

Started: 2026-05-08

## Purpose

Use Gjallr on Daddy's Birthday Giveaway and keep notes that can become documentation and real use-case material.

This is not a WordPress proof case. Daddy's Birthday Giveaway is the case that proves Gjallr needs the broader dead-site rescue path. The source appears to be an older custom PHP site with SQL dumps, not an obvious WordPress install.

## Success Criteria

- Identify the real source root or roots.
- Identify candidate SQL dumps and pair them with the right source root.
- Inspect safety before rendering anything.
- Extract content, routes, media, forms, metadata, visual clues, and database structure.
- Use Wayback only when it adds evidence.
- Produce a builder dossier and static rescue report that can guide a Laravel rebuild.
- Record what was missing, guessed, or uncertain.

## Procedure

1. Find the source archive, extracted site root, and SQL dumps.
2. Run the safety-first inventory over the whole rescue source.
3. Inspect SQL dumps and decide whether this is WordPress, custom PHP, static, or mixed.
4. Pair source roots and SQL dumps using paths, names, timestamps, config values, table names, and repeated URLs.
5. Extract rebuild material from inert files.
6. Extract CSS and layout evidence.
7. Recover or inventory media.
8. Compare Wayback snapshots if the live source is incomplete.
9. Write the dossier and static report.
10. Convert findings into documentation improvements for Gjallr.

## Initial Command Shape

Replace paths with the real rescue folder once found:

```bash
node skills/dead-site-rescue/scripts/source_inventory.mjs \
  --root /path/to/daddys-birthday-giveaway \
  --out storage/app/gjallr/use-cases/daddys-birthday-giveaway/source-inventory.json

node skills/dead-site-rescue/scripts/sql_inventory.mjs \
  --root /path/to/daddys-birthday-giveaway \
  --out storage/app/gjallr/use-cases/daddys-birthday-giveaway/sql-inventory.json

node skills/dead-site-rescue/scripts/extract_material.mjs \
  --root /path/to/daddys-birthday-giveaway/site-root \
  --out storage/app/gjallr/use-cases/daddys-birthday-giveaway/material.json

node skills/dead-site-rescue/scripts/extract_css_tokens.mjs \
  --root /path/to/daddys-birthday-giveaway/site-root \
  --out storage/app/gjallr/use-cases/daddys-birthday-giveaway/css-tokens.json
```

After those artifacts exist, assemble a dossier JSON with this shape:

```json
{
  "project": "Daddy's Birthday Giveaway",
  "verdict": {},
  "source_inventory": {},
  "sql_inventory": {},
  "material": {},
  "visual_tokens": {},
  "media": [],
  "layout_notes": [],
  "wayback_notes": [],
  "builder_brief": ""
}
```

Then build the static report:

```bash
node skills/dead-site-rescue/scripts/build_static_report.mjs \
  --dossier storage/app/gjallr/use-cases/daddys-birthday-giveaway/dossier.json \
  --out storage/app/gjallr/use-cases/daddys-birthday-giveaway/report
```

## Notes

- The bundled `dead-site-rescue` skill explicitly names Daddy's Birthday / Daddy's Day Giveaway as the reminder case for non-WordPress rescue.
- Do not start with `php artisan gjallr:import`. That path assumes WordPress tables and will probably waste time here.
- The WordPress commands still matter if SQL inspection finds WordPress-style `posts`, `options`, and `users` tables. Until then, treat WordPress as unproven.
- Old PHP is evidence, not runtime. Read it. Do not execute it.

## Run Log

### 2026-05-08

Source path:

```text
/Users/odinn/Projects/odinns/daddys-birthday-giveaway
```

Initial folder shape:

- Total source size: about 4.5 GB.
- File count: about 28,374 files.
- Major visible roots: `backup-20080217-1830`, `GWM2-Script-20080218`, `gwm2-dbg-edition-20080225`, `giveaway40`, `old/giveaway40`, `giveaway/giveaway/41`.
- There are duplicate historical copies. This is not one tidy source tree. Treat it like an archaeological dig with timestamps.

Inventory artifacts written:

```text
storage/app/gjallr/use-cases/daddys-birthday-giveaway/source-inventory.json
storage/app/gjallr/use-cases/daddys-birthday-giveaway/sql-inventory.json
storage/app/gjallr/use-cases/daddys-birthday-giveaway/giveaway40-source-inventory.json
storage/app/gjallr/use-cases/daddys-birthday-giveaway/material.json
storage/app/gjallr/use-cases/daddys-birthday-giveaway/css-tokens.json
storage/app/gjallr/use-cases/daddys-birthday-giveaway/dossier.json
storage/app/gjallr/use-cases/daddys-birthday-giveaway/report/index.html
```

Current verdict:

- Primary public rescue target: `http://www.daddysbirthday.com/giveaway/`.
- Primary local app evidence: `gwm2-dbg-edition-20080225/script` and `backup-20080219-0208`.
- Domain root evidence: Wayback shows a WordPress 2.3.1 blog using the Cutline 1.1 theme.
- Giveaway app evidence: `/giveaway/` is a custom Giveaway Manager PHP flow, not WordPress.
- Later related project: `giveaway40/` is useful, but it is not the target for this Wayback pass.
- Previous correction: treating `giveaway40/` as the main rescue target was too broad for the user's `daddysbirthday.com` Wayback request.

Main SQL tables in the post-launch dump:

- `users`: about 4,702 rows.
- `products`: about 469 rows.
- `salespages`: about 112 rows.
- `sales`: about 221 rows.
- `paypal`: about 221 rows.
- `commissions`: about 255 rows.
- `banners`: about 84 rows.
- `categories`: about 94 rows.
- `track`: about 3,767 rows.

Detected runtime routes from controllers:

- `gifts`: `index`, `page`.
- `members`: home, settings, gifts, financials, signup, thank-you, confirmation, activation, login, logout.
- `partners`: home, settings, products, gifts, financials, stats, signup, upgrade, offer flow, activation, login, logout.
- `products`: list, add, edit, view, link, sales page.
- `admin`: users, products, campaigns, financials, stats, settings.

Safety findings:

- Do not render the old app directly.
- `countdown.js` uses `document.write`.
- `wip` contains suspicious or noisy material, including `eval` in copied sales-page assets and spam-marker text in `categories.php`.
- Snapshot config files trip `popen` pattern checks. This may be framework constant noise, but it still belongs in the safety bucket until reviewed.

Media evidence:

- `giveaway40/snapshot-20090219/pictures` has about 859 files.
- `giveaway40/snapshot-20090217/pictures` has about 807 files.
- `giveaway40/snapshot-20090216-2/pictures` has about 670 files.
- Root `giveaway40/pictures` only has a few files, so the snapshots may carry the richer product image evidence.

Documentation improvement notes:

- Gjallr needs clearer docs for custom PHP apps where SQL and source pairing is the main job.
- The current WordPress CLI path is not the right first move here.
- The rescue skill scripts are useful, but the dossier assembly step is still manual. That should become a first-class command or documented recipe.
- Gjallr also needs docs for mixed-domain rescues: one public domain can contain a WordPress root, a custom app under a path, and later unrelated or successor apps in the same archive pile.

Wayback pass:

- `available` API returned no closest snapshots for several URLs, but direct Wayback playback worked. Do not trust one archive endpoint as final.
- Useful archived root page: `http://www.daddysbirthday.com/`.
- Useful archived giveaway landing page: `http://www.daddysbirthday.com/giveaway/`.
- Useful archived member signup page: `http://www.daddysbirthday.com/giveaway/members.php`.
- Useful archived contributor signup page: `http://www.daddysbirthday.com/giveaway/contributor.php`.
- Failed or low-value archived endpoints at the probed timestamp: `/giveaway/index.php`, `/giveaway/show_gifts.php`.
- Recovered archived images: `daddys-birthday-header.jpg`, `daddys-birthday-footer.jpg`, `daddysbirthday-770x140.jpg`.

Wayback findings:

- Root page title: `Daddys Birthday -- Celebrating The Independence Day of Odinn Sorensen`.
- Root generator: WordPress 2.3.1.
- Root links include feed, archives, about, sitemap, category pages, and posts.
- Root post evidence includes `Daddys Birthday Giveaway Contributor News #1`, dated February 16, 2008.
- `/giveaway/` page confirms launch copy, contributor/member login link, contributor signup link, member signup link, countdown, CHD awareness banner, header/footer images, Histats, and Google Analytics.
- `/giveaway/members.php` confirms launched-state member signup page with testimonials and opt-in form surface.
- `/giveaway/contributor.php` confirms contributor/JV invitation page, event details/rules, JV contest, and a status line claiming 321 contributors and 122 gifts after 4 days.
- The rebuild target should be a read-only 2008 campaign rescue. Do not revive login, PayPal/IPN, autoresponder, tracking, or old JavaScript behavior.
