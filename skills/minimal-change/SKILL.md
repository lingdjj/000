---
name: minimal-change
description: Make the smallest correct change and avoid unrelated refactors. Use when Codex edits existing code, UI, copy, styles, data, or configuration and must preserve local patterns and reduce unintended changes.
---

# minimal-change

## name

minimal-change

## description

Keep edits narrow, reversible, and aligned with the existing project so code modification is faster and safer.

## when_to_use

- Use for all bug fixes and targeted feature updates.
- Use when a task can be solved without changing architecture.
- Use when existing user changes may be present in the working tree.
- Use when the user explicitly asks to avoid context waste, unrelated edits, or broad refactors.

## instructions

1. Prefer existing patterns, naming, file structure, styling conventions, and helper functions.
2. Change only the files required by the task.
3. Avoid formatting churn, dependency changes, large rewrites, and opportunistic cleanup.
4. Do not rename public APIs, classes, IDs, or data fields unless required.
5. Preserve unrelated user edits, even when they are near the target code.
6. If a broader refactor appears useful, mention it as a follow-up instead of doing it inside the current change.

## examples

User: "把邮箱表单加到首屏。"

Codex should add the smallest necessary HTML, CSS, and JS wiring without restructuring the entire page.

User: "修复移动端按钮换行问题。"

Codex should adjust the button/container styles directly instead of redesigning the full layout.
