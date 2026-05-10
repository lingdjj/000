# TikTok全托管增长中枢

英文目录 / 标识名：`tiktok-fullmanaged-growth-hub`

## 项目定位

这是一个用于 TikTok 跨境电商全托管业务的 AI 运营中枢，围绕“选品、内容、商品页、承接、复盘、SOP 沉淀”来组织。

核心目标：

- 选出适合美国 TikTok 市场的低客单小件商品。
- 支持 TikTok Shop / 全托管的商品筛选、挂车内容和转化优化。
- 批量生成短视频带货脚本、剪辑结构、字幕、CTA 和复盘动作。
- 用独立站、商品链接聚合页或落地页承接 TikTok 流量。
- 把选品、剪辑、商品页、数据复盘沉淀成可重复调用的 skills。

当前优先方向：

- 情绪玩具
- 解压玩具
- keycap
- 桌面小物
- 小礼品
- 低售后小件
- 适合短视频展示、低客单、容易冲动购买和挂车成交的商品

当前阶段默认不优先做服装类目，原因是尺码、版型、退货、库存、素材和售后复杂度高。

## 当前已有 Skills

### 业务核心 Skills

- `skills/tiktok-product-selection/SKILL.md`  
  TikTok 跨境电商 / TikTok Shop / 全托管低客单小件选品评分 skill。用于美国市场选品、类目排除、竞品拆解、利润测算、短视频内容可拍性判断、售后风险判断、挂车转化潜力判断。

- `skills/tiktok-editing/SKILL.md`  
  TikTok 跨境电商短视频剪辑与素材运营 skill。用于自有或授权素材的采集、整理、去重、AI 视频 + 实拍混剪、批量剪辑、字幕脚本、挂车成交和发布前合规检查。

- `skills/landing-page/SKILL.md`  
  独立站 / 商品落地页优化 skill。用于移动端首屏、商品展示、CTA、邮箱收集、信任证明、短英文文案和加载速度优化。

### 通用工作流 Skills

- `skills/repo-map/SKILL.md`：理解项目结构、入口文件和相关模块。
- `skills/plan-first/SKILL.md`：修改文件前先明确范围、假设和验证方式。
- `skills/minimal-change/SKILL.md`：保持小改动，避免无关重构。
- `skills/debug/SKILL.md`：定位并修复问题，先复现和验证再修改。

## 后续计划创建的 Skills

建议按以下顺序继续沉淀：

1. `tiktok-product-page-conversion`  
   商品页转化优化 skill：标题、首图、详情页、FAQ、评论区问题反哺、视频卖点和商品页一致性。

2. `tiktok-independent-site-builder`  
   独立站承接 skill：商品链接聚合页、低客单小件合集页、礼物页、邮箱收集页、SEO 承接页。

3. `tiktok-data-review`  
   数据复盘 skill：播放量、3 秒留存、完播率、小黄车点击率、成交、评论区问题、A/B 测试结论。

4. `tiktok-sop-library`  
   SOP 沉淀 skill：把选品、拿样、剪辑、上架、复盘、淘汰和放大流程整理成固定作业模板。

5. `tiktok-compliance-check`  
   合规检查 skill：素材版权、AI 内容披露、商品功效表达、儿童安全、仿牌侵权、平台禁限售风险。

6. `tiktok-supplier-screening`  
   供应商筛选 skill：1688 初筛、样品测试、包装、交期、库存、全托管供货能力和利润测算。

## 如何调用这些 Skills

在和 Codex 对话时，直接说明要调用哪个 skill 和输入信息即可。

### 调用选品评分

示例：

```text
请调用 skills/tiktok-product-selection/SKILL.md。
商品：软质情绪解压玩具
市场：美国 TikTok
售价：低客单
供应链：1688 有多个供应商
目标：判断是否适合 TikTok Shop 全托管，并输出 100 分评分、风险点和下一步动作。
```

默认输出：

1. 商品结论：做 / 谨慎做 / 不建议做
2. 综合评分
3. 适合人群
4. 核心卖点
5. 短视频爆点
6. 风险点
7. 需要补充的素材
8. 供应链检查项
9. 商品页优化方向
10. 下一步动作

### 调用短视频剪辑方案

示例：

```text
请调用 skills/tiktok-editing/SKILL.md。
商品：情绪解压玩具
市场：美国 TikTok
素材：实拍捏压、桌面摆放、包装开箱、AI 情绪场景
目标：生成 5 条可批量测试的 TikTok 带货短视频方案。
```

默认输出：

1. 视频目标
2. 开头 1 秒钩子
3. 镜头顺序
4. 字幕脚本
5. 实拍素材需求
6. AI 素材需求
7. 剪辑处理
8. CTA
9. 发布前检查
10. 可批量复制的变体

### 调用独立站 / 落地页优化

示例：

```text
请调用 skills/landing-page/SKILL.md。
页面目标：承接 TikTok 流量
商品：桌面解压小玩具
目标市场：美国
目标：优化首屏、商品展示、CTA、邮箱收集和移动端转化。
```

## 当前项目文件

当前项目根目录同时包含一个轻量静态商品聚合页：

- `index.html`：页面结构、SEO title、静态文案和主要区块。
- `style.css`：视觉样式、响应式布局、商品卡片和弹窗样式。
- `products.js`：商品数据，可替换为实际 TikTok / 独立站商品。
- `app.js`：搜索、筛选、首页商品、商品弹窗和交互逻辑。
- `assets/`：本地商品图片素材。
- `skills/`：AI 运营中枢的 skill 文件。

## 使用原则

- 先选品，再挂车，再围绕商品做视频。
- 不搬运他人视频，不去水印冒充原创，不规避审核，不刷量。
- 只使用自有实拍、授权素材或自己生成的 AI 素材。
- 竞品内容只用于内部研究，不直接复用画面、声音、字幕或结构。
- 每个商品至少做 5 个视频版本进行 A/B 测试。
- 视频卖点、商品页首屏、小黄车商品信息必须一致。
