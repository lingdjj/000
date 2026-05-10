---
name: workflow-logger
description: Record concise task workflows, decisions, pitfalls, validation methods, and reusable process candidates after code changes, page optimization, debugging, editing SOPs, product-selection SOPs, or ecommerce conversion work. Use when Codex finishes a task that should update docs/workflow-log.md, docs/skill-candidates.md, or docs/decisions.md.
---

# workflow-logger

## name

workflow-logger

## description

Maintain lightweight project memory for task workflows, key decisions, pitfalls, validation methods, and reusable process candidates without copying full conversations or sensitive data.

## when_to_use

- Use after tasks involving code modification, page optimization, debugging, video editing SOPs, product-selection SOPs, independent store conversion optimization, or repeatable operating workflows.
- Use when a task produces a verification method, a reusable checklist, or a decision that future work should remember.
- Use when a process starts appearing repeatedly and should be evaluated as a Skill candidate.
- Skip for pure Q&A, one-off explanation, or tasks that do not create reusable project knowledge.

## instructions

1. Decide which record files need updates:
   - Update `docs/workflow-log.md` for task flow, pitfalls, validation, and reusable points.
   - Update `docs/skill-candidates.md` when the process repeats or is clearly reusable.
   - Update `docs/decisions.md` when the task creates a long-term project decision.
2. Keep each entry concise and structured.
3. Record facts, decisions, and validation methods, not full chat history.
4. Use relative file paths and short summaries.
5. Do not record secrets or private data.
6. If no record is needed, mention why in the final task summary.

## 什么时候记录

- 完成代码修改后。
- 完成页面优化后，尤其是独立站转化优化。
- 完成调试、报错修复、兼容性修复后。
- 完成剪辑 SOP、选品 SOP、短视频带货流程设计后。
- 形成可复用检查表、模板、操作步骤后。
- 做出长期项目规则、架构、内容策略或运营策略决策后。

## 记录什么

- 任务类型和目标。
- 涉及文件或模块。
- 实际执行流程。
- 关键决策及原因。
- 踩坑、风险和边界。
- 验证方法和结果。
- 后续可复用点。
- 是否需要升级为 Skill 候选。

## 不记录什么

- 账号、密码、Cookie、Token、支付信息。
- 用户隐私、客户数据、未授权素材细节。
- 完整聊天记录。
- 大段源码或大段日志。
- 与复盘无关的临时想法。
- 无法验证的猜测。

## workflow-log.md 模板

```md
### YYYY-MM-DD - 任务名称

- 类型:
- 目标:
- 涉及文件:
- 执行流程:
- 关键决策:
- 踩坑/风险:
- 验证方法:
- 后续可复用点:
```

## decisions.md 模板

```md
### YYYY-MM-DD - 决策标题

- 背景:
- 决策:
- 原因:
- 影响范围:
- 验证/回看方式:
- 状态: active | superseded
```

## skill-candidates.md 模板

```md
### 候选名称

- 来源任务:
- 触发场景:
- 重复频率:
- 可复用步骤:
- 输入:
- 输出:
- 风险/边界:
- 建议 Skill 名称:
- 状态: candidate | distilled | rejected
```

## examples

User: "修复移动端 Add to Cart 报错。"

Codex should update `docs/workflow-log.md` with the bug symptom, root cause, changed files, and verification. If the same debugging pattern repeats, add a candidate to `docs/skill-candidates.md`.

User: "以后独立站首屏都按这个结构做。"

Codex should record the long-term decision in `docs/decisions.md` and add any reusable page-building workflow to `docs/skill-candidates.md`.
