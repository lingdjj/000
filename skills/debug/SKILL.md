---
name: debug
description: Diagnose and fix bugs with evidence before editing. Use when Codex needs to reproduce an issue, inspect errors, trace behavior, run targeted checks, and apply a minimal fix.
---

# debug

## name

debug

## description

Guide Codex through a focused debugging workflow: reproduce, isolate, fix minimally, and verify.

## when_to_use

- Use when the user reports broken behavior, console errors, failed tests, layout bugs, or regressions.
- Use when the cause is unknown and code should not be changed by guessing.
- Use when a recent change may have introduced a bug.
- Use for frontend, backend, data, style, build, and test failures.

## instructions

1. Capture the symptom: what fails, where it fails, and expected behavior.
2. Reproduce with the fastest reliable method available.
3. Inspect the smallest relevant code path and logs.
4. Form one or two concrete hypotheses.
5. Apply the smallest fix that addresses the confirmed cause.
6. Run targeted verification; broaden only if the touched area is shared.
7. Report the root cause, changed files, and verification result.

## examples

User: "点击 Add to Cart 没反应。"

Codex should inspect the button markup, event listener, cart state, and browser console before changing code.

User: "移动端首屏文字和按钮重叠。"

Codex should reproduce at a mobile viewport, inspect the relevant layout CSS, then adjust only the necessary responsive rules.
