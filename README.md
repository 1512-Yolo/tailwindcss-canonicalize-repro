# Tailwind CSS plugin calls during canonicalization

This example registers a single `glyph` component using `matchComponents`. The callback records each value it receives and returns an empty object. The script clears the log after each step.

## Run

Tested with Node.js v22.23.4 and npm 10.9.9 on macOS 26.3 (arm64). The only dependency is Tailwind CSS v4.3.5.

```sh
npm ci
npm run repro
```

## Observed output

```text
Unrelated classes: [ '10px' ]
Explicit glyph, same instance: []
Explicit glyph, fresh instance: [ '10px' ]
Single arbitrary property: [ 'vertical-rl', 'vertical-rl' ]
```

## What to look for

1. Canonicalizing `flex rounded-[10px]` calls the `glyph` plugin with `10px`.
2. Requesting `glyph-[10px]` on the same instance produces no new callback.
3. Requesting that class on a fresh instance calls the plugin with `10px`.
4. On another fresh instance, `[writing-mode:vertical-rl]` also reaches the plugin with collapsing disabled.

A plugin that warns about invalid inputs can emit a warning for an unrelated class and then stay silent when that value is explicitly requested. The callback log makes the timing visible without requiring Iconify, a linter, or a browser.
