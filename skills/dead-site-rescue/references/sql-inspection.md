# SQL And Table Inspection

SQL dumps are source material. Inspect before importing.

## Inventory

- Dump path, size, modified time, compression type.
- Database names, table names, prefixes, row-count hints when available.
- Content-like tables, settings tables, media/file tables, users/members, comments, routes/slugs, taxonomies, orders/forms/events.
- Values that match source config files: database name, table prefix, site URL, upload path, domain.

## Pairing Signals

Strong matches: config credentials, table prefix, project/domain strings, shared backup date, matching upload paths.

Weak matches: nearby folder name, same owner name, generic database names like `wordpress`, `site`, or `backup`.

## Rule

If the schema is custom, write a mapping plan. Do not contort it into WordPress-shaped tables.
