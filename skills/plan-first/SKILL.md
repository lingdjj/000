---
name: plan-first
description: State a brief implementation plan before modifying files. Use when Codex is about to make code, content, style, or structure changes and should clarify assumptions, scope, and validation first.
---

# plan-first

## name

plan-first

## description

Require Codex to explain the intended change before editing, so the work stays scoped and the user can see the reasoning.

## when_to_use

- Use before any non-trivial file modification.
- Use when requirements are broad, ambiguous, or could affect multiple files.
- Use when the user asks for safer changes, fewer surprises, or clearer workflow.
- Skip only for direct mechanical edits where the user specified the exact file and exact change.

## instructions

1. Restate the goal in one sentence.
2. List assumptions if the request is unclear.
3. Name the files or areas likely to change.
4. Explain the planned validation.
5. Keep the plan short; do not turn planning into a full design document.
6. After the plan, proceed with the change unless the assumptions are risky enough to require confirmation.

## examples

User: "把页面做得更适合 TikTok 流量。"

Codex should say it will adjust mobile first-screen copy, product proof, CTA placement, email capture, and trust elements before editing the relevant HTML/CSS/JS files.

User: "修一下商品卡片样式。"

Codex should identify the product card markup and CSS targets, then change only those areas.
