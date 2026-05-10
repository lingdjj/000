# Workflow Log

用于记录可复盘的任务流程、关键决策、踩坑和验证方法。只记录结构化摘要，不复制完整聊天内容，不记录隐私、账号密码、Cookie、Token、支付信息。

## 记录模板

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

## 记录

### 2026-05-11 - 建立工作流记录与 Skill 沉淀系统

- 类型: 项目规则 / Skill 体系
- 目标: 让 Codex 在任务完成后记录流程、决策、踩坑和验证方法，并在流程可复用时沉淀为 Skill。
- 涉及文件: `AGENTS.md`, `docs/workflow-log.md`, `docs/skill-candidates.md`, `docs/decisions.md`, `skills/workflow-logger/SKILL.md`, `skills/skill-distiller/SKILL.md`
- 执行流程: 读取现有项目规则和 Skill 目录；新增结构化记录文档；新增 workflow-logger 与 skill-distiller 两个 Skill；在 AGENTS.md 中加入记录与沉淀规则。
- 关键决策: 记录保持简洁结构化；敏感信息禁止写入；长期决策单独进入 decisions；可复用流程先进入 skill-candidates，再由 skill-distiller 提炼。
- 踩坑/风险: 避免把完整聊天内容复制进文档；避免为一次性任务过度创建 Skill。
- 验证方法: 检查目标文件路径存在；读取 AGENTS.md 和两个新 SKILL.md 内容确认规则完整。
- 后续可复用点: 任务后复盘记录、复用流程识别、从记录生成 Skill。

### 2026-05-11 - 剪映草稿自动化接入验证

- 类型: 剪辑 SOP / 工具接入
- 目标: 验证 GitHub 上的剪映草稿生成工具是否能用于 TikTok 带货视频批量剪辑工作流。
- 涉及文件: `tools/jianying-draft/create_from_plan.py`, `tools/jianying-draft/sample-plan.json`, `tools/jianying-draft/README.md`, `docs/workflow-log.md`, `docs/skill-candidates.md`, `docs/decisions.md`
- 执行流程: 搜索并选择 `GuanYixuan/pyJianYingDraft`；克隆到临时目录阅读 README、依赖和 demo；用临时 `uv` + Python 3.11 运行 `pyJianYingDraft`；生成包含视频、音频、文本轨道的临时草稿；在项目中新增 JSON 计划转剪映草稿脚本和使用说明。
- 关键决策: 当前只接入“生成剪映草稿”能力；导出和发布保留人工检查；不直接控制剪映客户端作为默认流程。
- 踩坑/风险: 当前机器 PATH 没有实际 Python/pip，需安装 Python 或使用 `uv`；PowerShell 5 写出的 UTF-8 JSON 可能带 BOM，脚本需用 `utf-8-sig` 读取；剪映 6+ 模板草稿加密，模板模式受限；剪映 7+ 自动导出控件隐藏，批量导出不稳定；WebP 素材可能缺少宽高元数据，优先使用 mp4/mov/png/jpg。
- 验证方法: 临时生成 `codex_demo` 草稿，确认 `draft_content.json` 和 `draft_meta_info.json` 落盘，包含 3 条轨道、1 个视频素材、1 个音频素材、1 个文本素材，时长 4 秒。
- 后续可复用点: 用结构化 JSON 计划批量生成 TikTok 商品视频草稿；后续可扩展为字幕导入、模板替换、批量 A/B 版本生成。

### 2026-05-11 - 自动定位剪映草稿目录并生成测试草稿

- 类型: 剪辑 SOP / 调试
- 目标: 用户要求不用手动找路径，由 Codex 自动定位剪映草稿目录和本机素材并生成一个测试草稿。
- 涉及文件: `tools/jianying-draft/create_from_plan.py`, `tools/jianying-draft/README.md`, `docs/workflow-log.md`
- 执行流程: 检查常见 Documents/Videos 草稿目录；定位到 `C:\Users\User\AppData\Local\JianyingPro\User Data\Projects\com.lveditor.draft`；定位到素材目录 `D:\素材\剪映`；备份 `root_meta_info.json`；用 `D:\素材\剪映\5月4日.mp4` 生成 9 秒测试草稿并登记到 root meta。
- 关键决策: 只新增 `codex_auto_test_20260511_012951` 草稿，不改已有草稿；脚本补充 `root_meta_info.json` 登记逻辑，提高新草稿在剪映列表中出现的概率。
- 踩坑/风险: 本机剪映为 10.x，已有 `draft_content.json` 为加密内容；开源工具生成明文草稿，已验证能在剪映“导入草稿”窗口中正常显示并导入。
- 验证方法: 生成草稿路径存在；`draft_content.json` 含 2 条轨道、3 个视频片段、3 个文本片段、时长 9 秒；`root_meta_info.json` 中已登记该草稿；备份文件为 `root_meta_info.codex-backup.20260511_012951.json`；用户确认导入正常。
- 后续可复用点: 自动找草稿根目录、自动找素材目录、生成前备份 root meta、生成后登记 root meta。

### 2026-05-11 - 生成 5 个 TikTok A/B 剪映草稿

- 类型: 剪辑 SOP / 批量草稿生成
- 目标: 基于 `D:\素材\剪映` 的本地竖屏素材生成第一批可导入剪映检查的 TikTok A/B 测试草稿。
- 涉及文件: `docs/workflow-log.md`; 输出草稿位于 `C:\Users\User\AppData\Local\JianyingPro\User Data\Projects\com.lveditor.draft`
- 执行流程: 用 `pymediainfo` 读取素材时长与分辨率；筛选 14-15 秒竖屏 mp4；生成 5 个 12 秒草稿，每个草稿 4 段视频 + 4 条英文短字幕；写入剪映草稿目录并登记 `root_meta_info.json`。
- 关键决策: 第一批只做 12 秒标准测试版，不加复杂特效、不自动导出；字幕保持英文短句，方便 TikTok 流量承接；每版对应不同测试变量：fast hook、detail、gift、CTA、story。
- 踩坑/风险: 生成前已备份 `root_meta_info.json` 到 `root_meta_info.codex-batch-backup.20260511_014218.json`；内容仍需在剪映中人工检查素材画面、字幕位置和商品一致性。
- 验证方法: 5 个草稿均存在并登记进剪映索引；每个草稿包含 2 条轨道、4 个视频片段、4 条文本字幕、时长 12 秒。
- 后续可复用点: 同一素材目录可继续批量生成 7 秒极短版、18 秒完整转化版，或按商品 brief 自动生成更具体的字幕和 CTA。

### 2026-05-11 - 生成 7 秒与 18 秒第二批剪映草稿

- 类型: 剪辑 SOP / 批量草稿生成
- 目标: 在 12 秒标准测试版之后，补齐 7 秒极短停留测试版和 18 秒完整转化测试版。
- 涉及文件: `docs/workflow-log.md`; 输出草稿位于 `C:\Users\User\AppData\Local\JianyingPro\User Data\Projects\com.lveditor.draft`
- 执行流程: 生成前备份 `root_meta_info.json`；用同一素材目录生成 5 个 7 秒版和 5 个 18 秒版；7 秒版每条 3 段视频 + 3 条字幕；18 秒版每条组合两条素材，6 段视频 + 6 条字幕；写入剪映草稿目录并登记索引。
- 关键决策: 7 秒版只测最强画面和短 CTA；18 秒版补充使用场景、细节信任和购买理由；仍不加复杂特效、不自动导出。
- 踩坑/风险: 18 秒版单条素材时长不足，因此组合两条源素材；生成前备份为 `root_meta_info.codex-second-batch-backup.20260511_014659.json`。
- 验证方法: 10 个草稿均存在并登记进剪映索引；7 秒版均为 2 条轨道、3 个视频片段、3 条字幕；18 秒版均为 2 条轨道、6 个视频片段、6 条字幕。
- 后续可复用点: 按视频表现把 7/12/18 秒版本做成固定三档测试矩阵，后续结合商品 brief 自动替换字幕和 CTA。
