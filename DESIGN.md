---
version: alpha
name: Gjallr
description: "A sharp, evidence-first design system for a Laravel app that rescues dead backed-up websites without pretending to be WordPress."
colors:
  primary: "#F3F6F8"
  on-primary: "#071018"
  secondary: "#AAB5C4"
  tertiary: "#7DD3FC"
  on-tertiary: "#071018"
  accent: "#B7F36B"
  danger: "#FF8C6B"
  background: "#07090D"
  background-soft: "#0D1118"
  surface: "#111821"
  surface-strong: "#172232"
  line: "#263548"
  line-soft: "#2C3949"
  quiet: "#7E8A9B"
  rescue-background: "#F1ECE2"
  rescue-paper: "#FBF7F1"
  rescue-ink: "#1E1A16"
  rescue-muted: "#6D6459"
  rescue-line: "#D2C6B5"
  rescue-accent: "#8A5D3B"
  rescue-link: "#6D2514"
typography:
  display:
    fontFamily: Inter
    fontSize: 5.2rem
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: 0
  h1:
    fontFamily: Inter
    fontSize: 3.2rem
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: 0
  h2:
    fontFamily: Inter
    fontSize: 2rem
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: 0
  h3:
    fontFamily: Inter
    fontSize: 1.08rem
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: 0
  body:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0
  body-large:
    fontFamily: Inter
    fontSize: 1.08rem
    fontWeight: 400
    lineHeight: 1.72
    letterSpacing: 0
  label:
    fontFamily: Inter
    fontSize: 0.77rem
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: 0.12em
  mono:
    fontFamily: SFMono-Regular
    fontSize: 0.86rem
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0
  rescue-body:
    fontFamily: Georgia
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0
rounded:
  sm: 4px
  md: 8px
  pill: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 88px
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.md}"
    padding: 12px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: 12px
  nav-link:
    backgroundColor: "{colors.background-soft}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.sm}"
    padding: 8px
  nav-link-active:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: 8px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: 18px
  panel-border:
    backgroundColor: "{colors.line-soft}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: 4px
  rule:
    backgroundColor: "{colors.line}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: 4px
  quiet-chip:
    backgroundColor: "{colors.quiet}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    padding: 8px
  terminal:
    backgroundColor: "{colors.background}"
    textColor: "{colors.accent}"
    rounded: "{rounded.md}"
    padding: 16px
  terminal-title:
    backgroundColor: "{colors.background}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.sm}"
    padding: 8px
  warning-chip:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    padding: 8px
  rescue-card:
    backgroundColor: "{colors.rescue-paper}"
    textColor: "{colors.rescue-ink}"
    rounded: "{rounded.sm}"
    padding: 20px
  rescue-shell:
    backgroundColor: "{colors.rescue-background}"
    textColor: "{colors.rescue-muted}"
    rounded: "{rounded.sm}"
    padding: 24px
  rescue-border:
    backgroundColor: "{colors.rescue-line}"
    textColor: "{colors.rescue-ink}"
    rounded: "{rounded.sm}"
    padding: 4px
  rescue-link:
    backgroundColor: "{colors.rescue-paper}"
    textColor: "{colors.rescue-link}"
    rounded: "{rounded.sm}"
    padding: 4px
  rescue-badge:
    backgroundColor: "{colors.rescue-accent}"
    textColor: "{colors.rescue-paper}"
    rounded: "{rounded.pill}"
    padding: 8px
---

## Overview

Gjallr should feel like a salvage rig with good instruments: dark, precise, a little severe, and interested in evidence over flourish.

The product surface uses a dark technical palette, strong contrast, compact 8px geometry, and restrained motion. It should look like something that inspects dangerous old website backups, not a SaaS landing page selling “digital transformation” to a committee with branded mugs.

There is one deliberate exception: the rescued runtime view. Imported sites are shown in a warm paper-and-ink treatment so rescued content reads as archive material. Keep that variant contained to runtime browsing and evidence inspection. Do not let it leak into the product site or command/report UI.

## Colors

The main palette is black steel, pale text, cyan signal, and acid green evidence.

- **Background (#07090D):** Main app and site foundation.
- **Surface (#111821):** Cards, terminals, compact panels, and framed evidence.
- **Surface strong (#172232):** Raised or selected states.
- **Primary (#F3F6F8):** Core text on dark surfaces.
- **Secondary (#AAB5C4):** Body support copy and readable metadata.
- **Quiet (#7E8A9B):** Low-priority labels and terminal chrome.
- **Tertiary / Signal (#7DD3FC):** Primary actions, focus, scan lines, active navigation.
- **Accent (#B7F36B):** Evidence markers, command output, success-like extraction states.
- **Danger (#FF8C6B):** Suspicious code, missing assets, unsafe source warnings.

The rescued runtime variant uses warm archive colors: paper, ink, muted sepia, and old-link red. Use it only when the user is browsing imported material.

## Typography

Use Inter for the Gjallr product surface. It is sharp enough for tools and readable enough for long notes.

Headings are heavy and direct. They should name the thing plainly: “Archive work is evidence, not magic” beats “Unlock your content recovery potential” every day of the week.

Use `SFMono-Regular`, Consolas, or Liberation Mono for command examples, detected paths, SQL names, and extracted evidence. Use Georgia only inside the rescued runtime variant, where the point is slower archive reading.

Do not use negative letter spacing. Labels may use positive tracking because they are short and uppercase.

## Layout

Use full-width sections with a constrained inner shell. The current product site uses an 1160px maximum width; keep that unless there is a real reason to change it.

Prefer dense, scannable layouts over decorative whitespace. Gjallr is a working tool. It can have taste without lounging across the page.

Use grids for repeated evidence cards, pipeline steps, and handoff summaries. Avoid cards inside cards. Avoid giant marketing hero cards. If an element is a tool, make it feel like a tool.

## Elevation & Depth

Depth should be functional. Use borders first, shadow second.

Use the large dark shadow only for substantial framed visuals, terminal stacks, screenshots, and report previews. Small cards should rely on borders and subtle background shifts.

Motion should suggest scanning, sorting, or revealing evidence. Keep it slow and low-ego. Respect `prefers-reduced-motion`.

## Shapes

The product surface uses 8px radius for cards, buttons, terminals, nav groups, and framed visuals. Use 4px for small nested elements and tight technical chrome. Use pill radius only for badges or evidence chips.

The rescued runtime variant can be squarer and quieter. Its job is legibility, not theatricality.

## Components

Primary buttons use cyan backgrounds with dark text. Secondary buttons use dark surfaces with pale text. Both need visible borders, clear focus rings, and no mushy gradients.

Cards should contain one idea. If a card needs sections, it is probably not a card; make it a full section or a table.

Terminal blocks are first-class components. They should use dark backgrounds, green command/output text, compact titles, and horizontal overflow when needed.

Evidence chips are small uppercase labels. Use cyan for neutral signal, green for extracted proof, and orange-red for unsafe or missing material.

Runtime cards use the archive palette and serif text. They must stay read-only and content-first.

## Do's and Don'ts

Do make the boundary between untrusted source material and clean Laravel runtime visible.

Do show evidence: paths, commands, tables, counts, screenshots, recovered files, misses, and uncertainty.

Do keep copy short, dry, and concrete.

Do make warnings look like warnings, not spicy decoration.

Don't turn Gjallr into WordPress nostalgia cosplay.

Don't use warm archive styling for the product surface.

Don't add a UI kit unless the app has enough UI surface to deserve one.

Don't hide uncertainty behind confident language. A missing file is a missing file. Say so.
