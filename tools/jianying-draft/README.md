# Jianying Draft Workflow

这个目录用于把 TikTok 短视频剪辑计划转换成剪映草稿。当前接入方式基于开源项目 `pyJianYingDraft`，不是剪映官方 API，也不是直接控制剪映客户端。

## 已验证结论

- `pyJianYingDraft` 可以在 Windows 上生成 `draft_content.json` 和 `draft_meta_info.json`。
- 我已用临时 Python 运行时生成过一个包含视频、音频、文本轨道的测试草稿。
- 当前机器 PATH 里没有可用的 `python` / `py` / `pip`，验证时使用的是临时 `uv` 运行时。
- 草稿生成后仍建议在剪映里人工检查，再手动导出。

## 版本边界

- 新建草稿功能：仓库文档说明支持剪映 5 及以上的大部分版本。
- 模板模式：剪映 6+ 的 `draft_content.json` 加密，开源工具目前只支持 5.9 及以下未加密模板。
- 批量导出：依赖桌面控件自动化，仓库文档说明主要支持剪映 6 及以下；剪映 7+ 控件隐藏后不稳定。

## 一次性环境准备

推荐安装 Python 3.11：

```powershell
winget install Python.Python.3.11
py -m pip install pyJianYingDraft
```

如果不想装全局 Python，也可以用 `uv` 临时运行：

```powershell
uv run --python 3.11 --with pyJianYingDraft python tools\jianying-draft\create_from_plan.py --help
```

## 使用方式

1. 在剪映里查看草稿位置，通常类似：

```text
C:\Users\<你>\Documents\JianyingPro Drafts
```

2. 复制 `sample-plan.json`，把素材路径换成自己的实拍视频、AI 视频或授权素材。路径可以是绝对路径，也可以相对计划文件。

3. 生成草稿：

```powershell
py tools\jianying-draft\create_from_plan.py `
  --draft-root "C:\Users\<你>\Documents\JianyingPro Drafts" `
  --plan tools\jianying-draft\sample-plan.json `
  --draft-name stress_toy_test_v01 `
  --allow-replace
```

4. 打开剪映，刷新草稿列表，进入草稿检查字幕位置、素材缺失、比例、节奏和 CTA，再人工导出。

脚本会同步更新草稿根目录中的 `root_meta_info.json`，这样新草稿更容易出现在剪映草稿列表里。修改前建议先备份该文件；本项目的自动测试会创建形如 `root_meta_info.codex-backup.YYYYMMDD_HHMMSS.json` 的备份。

## JSON 计划字段

- `draft_name`: 默认草稿名称，可被命令行 `--draft-name` 覆盖。
- `canvas`: 画布设置，TikTok 默认 `1080x1920`、`30fps`。
- `caption`: 全局字幕样式与位置。
- `clips`: 视频/图片片段列表，至少需要 `path` 和 `duration`。
- `audio`: 可选背景音乐列表。

每个 `clips[]` 支持：

- `path`: 素材路径。
- `start`: 时间线开始时间，省略时自动顺排。
- `duration`: 片段持续时间，如 `3s`。
- `source_start` / `source_duration`: 从素材内部截取的范围。
- `caption`: 同步字幕。
- `volume`: 视频原声音量。
- `clip_settings`: 画面缩放、位移、旋转等。

## 合规边界

只用于自有实拍、授权素材或自己生成的 AI 素材。不要把别人的视频去水印搬运成草稿，也不要用自动化规避平台审核。生成草稿只是生产辅助，发布前必须人工确认素材版权、商品一致性、字幕和平台披露要求。

## 本机已发现路径

- 剪映草稿根目录：`C:\Users\User\AppData\Local\JianyingPro\User Data\Projects\com.lveditor.draft`
- 本机素材目录：`D:\素材\剪映`
- 已生成测试草稿：`codex_auto_test_20260511_012951`

注意：本机剪映版本为 10.x，已有草稿的 `draft_content.json` 是加密内容。开源工具生成的是明文草稿，测试草稿已能在剪映“导入草稿”窗口中正常显示并导入。
