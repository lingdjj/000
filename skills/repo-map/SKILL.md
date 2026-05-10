---
name: repo-map
description: Build a concise repository map before editing. Use when Codex needs to understand project structure, locate entry points, identify related files, or reduce context waste before code changes.
---

# repo-map

## name

repo-map

## description

Create a lightweight map of the current repository so Codex can understand where changes belong before reading too many files or editing unrelated code.

## when_to_use

- Use at the start of work in an unfamiliar repository.
- Use before feature changes, bug fixes, UI edits, or refactors where file ownership is unclear.
- Use when the user asks to improve speed, reduce context usage, or avoid unrelated changes.
- Skip only for tiny tasks with an obvious single target file.

## instructions

1. List files first with a fast file search.
2. Identify likely entry points, routes, components, styles, data files, assets, tests, and build config.
3. Read only the smallest set of files needed to understand the requested change.
4. Summarize the map in short bullets: purpose, main files, likely edit targets, and files to avoid.
5. Stop mapping once the next edit is clear; do not keep reading for completeness.

## examples

User: "帮我改首页转化率。"

Codex should map `index.html`, main CSS, main JS, product/data files, and assets before editing.

User: "这个按钮点击没反应。"

Codex should locate the rendered button, related event handler, and any data/state file before changing code.
