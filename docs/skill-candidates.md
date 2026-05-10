# Skill Candidates

用于记录可能升级为 Skill 的重复流程或可复用方法。只有当流程重复出现、步骤稳定、能减少上下文消耗或能降低错误率时，才进入候选。

## 候选模板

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

## 当前候选

### jianying-draft-generator

- 来源任务: 剪映草稿自动化接入验证
- 触发场景: 需要把 TikTok 带货视频脚本、分镜和素材清单批量转成剪映草稿，供人工检查和导出。
- 重复频率: candidate，后续每个商品批量生成 5 个以上视频版本时会重复使用。
- 可复用步骤: 读取商品/视频 brief；生成 JSON 剪辑计划；校验素材路径；调用 `pyJianYingDraft` 生成草稿；在剪映中人工检查字幕、比例、节奏、商品一致性和 CTA；记录 A/B 变量。
- 本机补充步骤: 自动定位 `JianyingPro\User Data\Projects\com.lveditor.draft`；生成前备份 `root_meta_info.json`；生成后把草稿登记进 `all_draft_store`。
- 输入: 剪映草稿目录、草稿名称、素材路径、片段时长、字幕、背景音乐、画布配置。
- 输出: 剪映草稿文件夹，包含 `draft_content.json` 和 `draft_meta_info.json`。
- 风险/边界: 不支持搬运/去水印；不默认自动导出；模板模式受剪映版本加密影响；发布前必须人工合规检查。
- 建议 Skill 名称: `jianying-draft-generator`
- 状态: candidate

## 已沉淀

### workflow-logger

- 来源任务: 建立工作流记录系统
- 触发场景: 完成代码修改、页面优化、调试、剪辑 SOP、选品 SOP、独立站转化优化后
- 输出: `docs/workflow-log.md`, `docs/skill-candidates.md`, `docs/decisions.md` 的结构化记录
- 状态: distilled

### skill-distiller

- 来源任务: 建立 Skill 沉淀系统
- 触发场景: 某个流程重复出现，或明显可以复用
- 输出: 新 Skill 的 `SKILL.md`
- 状态: distilled
