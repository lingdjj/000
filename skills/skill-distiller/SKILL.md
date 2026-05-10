---
name: skill-distiller
description: Convert repeated workflows from docs/workflow-log.md and docs/skill-candidates.md into concise Codex Skills. Use when a process appears repeatedly, has stable steps, clear inputs and outputs, meaningful validation, and would reduce future context waste or unrelated changes.
---

# skill-distiller

## name

skill-distiller

## description

Turn repeated project workflows into reusable Codex Skills with clear triggers, compact instructions, examples, and validation guidance.

## when_to_use

- Use when the same workflow appears in multiple `docs/workflow-log.md` entries.
- Use when `docs/skill-candidates.md` contains a candidate with stable steps and clear reuse value.
- Use when a process can reduce repeated explanation, context waste, debugging time, or unrelated edits.
- Use when a project decision becomes an operating procedure that Codex should follow consistently.

## instructions

1. Read the relevant entries from `docs/workflow-log.md`, `docs/skill-candidates.md`, and `docs/decisions.md`.
2. Identify the repeated trigger, inputs, outputs, steps, risks, and validation method.
3. Decide whether the process should become a Skill.
4. If yes, create `skills/<skill-name>/SKILL.md` with concise frontmatter and body.
5. Keep the Skill focused on reusable procedure, not one task's full history.
6. Mark the candidate as `distilled` in `docs/skill-candidates.md`.
7. Add a short workflow log entry for the new Skill creation.

## 什么时候把流程升级为 Skill

- 同类任务已经出现两次以上。
- 虽然只出现一次，但流程明显会重复使用。
- 流程有稳定步骤、明确输入、明确输出。
- 流程能降低上下文消耗、减少无关修改或降低出错率。
- 流程包含重要领域知识，例如 TikTok 独立站、短视频剪辑、选品 SOP、调试 SOP。

## 如何判断流程是否可复用

优先升级满足这些条件的流程：

- 触发场景清楚，能写进 frontmatter description。
- 执行步骤稳定，不依赖单次聊天上下文。
- 输入材料可描述，例如文件路径、商品信息、页面目标、错误现象。
- 输出结果可验证，例如文件变更、检查表、脚本、页面效果、发布前报告。
- 风险边界明确，例如不要记录隐私、不要搬运未授权素材、不要重构无关代码。

暂不升级这些流程：

- 只适合一次性任务。
- 步骤仍然混乱或无法验证。
- 依赖敏感信息。
- 只是普通常识，没有项目特异性。

## 如何从 workflow-log.md 提取 Skill

1. 搜索相同类型、相同目标或相同验证方法的记录。
2. 合并重复步骤，删除一次性细节。
3. 保留能影响未来执行质量的信息：触发场景、步骤、边界、验证。
4. 从踩坑记录中提炼 "不要做什么"。
5. 从验证方法中提炼 Skill 的完成标准。
6. 用 2-3 个真实但简短的例子说明何时调用。

## 新 Skill 的 SKILL.md 标准模板

```md
---
name: skill-name
description: One concise trigger-focused description. Include what the Skill does and when Codex should use it.
---

# skill-name

## name

skill-name

## description

Short explanation of the reusable workflow.

## when_to_use

- Use when ...
- Use when ...
- Skip when ...

## instructions

1. Step one.
2. Step two.
3. Step three.

## validation

- Confirm ...
- Check ...
- Report ...

## examples

User: "Example request."

Codex should ...
```

## 创建后如何验证 Skill 是否有效

1. 检查文件路径为 `skills/<skill-name>/SKILL.md`。
2. 检查 YAML frontmatter 只有 `name` 和 `description`，且名称与目录一致。
3. 检查 description 是否包含触发场景，而不是只写用途。
4. 检查正文是否包含 `when_to_use`、`instructions`、`examples`。
5. 用一个真实任务描述反推：Codex 能否知道何时调用、读哪些文件、怎么验证。
6. 确认 Skill 没有复制完整聊天、敏感信息或一次性细节。
7. 如有候选记录，将其状态更新为 `distilled`。

## examples

User: "我们已经多次按同一套移动端首屏结构优化独立站，把它沉淀成 Skill。"

Codex should read workflow logs and candidates, extract the stable landing-page workflow, create a focused Skill, and mark the candidate as distilled.

User: "把最近几次调试 Add to Cart 的流程整理成一个 Skill。"

Codex should extract reproducible debugging steps, common files, risks, and verification methods, then create a debug-focused Skill without copying logs verbatim.
