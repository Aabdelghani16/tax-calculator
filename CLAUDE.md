 # CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Vanilla JS web calculator with TVA (VAT) support — no build step, no dependencies. Open `index.html` directly in a browser to run it.

## Tests

```bash
node --test lib.test.js          # run all tests
node --test --test-name-pattern="calcHTValue" lib.test.js  # run a single suite
```

Uses Node's built-in test runner (`node:test`) — no npm install needed.

## Architecture

Four files with distinct responsibilities:

- **`lib.js`** — pure functions with zero DOM dependency. Exports via `module.exports` for Node (tests) and exposes globals for the browser. All computation lives here.
- **`script.js`** — DOM layer only. Reads/writes `expression` string and display elements, then delegates all computation to `lib.js` functions.
- **`index.html`** — button grid + TVA section. Buttons call functions via `onclick`; `lib.js` is loaded before `script.js`.
- **`style.css`** — CSS Grid layout (`repeat(4, 1fr)`). `.span2` / `.span4` span columns. TVA section is visually separated with a green (`#68d391`) accent.

### Key patterns

- `expression` — single mutable string in `script.js` that accumulates input (e.g. `"12+3*4"`).
- `evaluateExpression(expr)` in `lib.js` — replaces `%` with `/100`, then uses `Function()` to evaluate; returns `null` on error or non-finite result.
- TVA buttons operate on the **current displayed result**, not the raw expression. `calcHTValue(v, rate)` divides by `(1 + rate/100)`; `calcTTCValue(v, rate)` multiplies. The TVA rate input defaults to 20 and is read at call time.
- `buildExpression(current, value)` guards against consecutive operators and duplicate dots within the same number segment.
