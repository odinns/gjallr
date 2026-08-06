# Sandboxed Static Rendering

Only render inert static material.

## Allowed

- Static HTML files from the source tree.
- Safe generated report files.
- Screenshots made by Gjallr tooling.

## Blocked

- PHP execution.
- Old-site JavaScript execution.
- External network requests.
- Plugin or theme bootstraps.
- Upload directories as executable roots.

## Playwright

Playwright is optional. If it is missing, skip rendering and record that limitation. A missing screenshot is better than unsafe execution.
