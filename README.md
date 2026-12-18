# monthly-design-md

**3-Theme Design System v1.1** — 一套面向 Vibe Coding / AI Agent 开发的、可按月策展的跨项目视觉规范。

> **固定骨架，动态色彩。** Dark / Obsidian 和 Light / Porcelain 的底色、表面、文字、排版及组件长期稳定；两套经典主题的强调色、辅助色、装饰色每月更新；Trend / Atelier 每月推出全新的视觉主题。当前默认主题为 **Glacial Tide（2027-01）**。三套主题始终共享同一交互结构与状态语义。

## 从这里开始

- [设计系统契约](DESIGN_SYSTEM.md)：不随月份改变的规范、主题边界和验收标准
- [Web Design 规范](web-design.md)：固定左侧导航、右侧模块的应用架构与三轨 Token 契约
- [离线 Web 工作台](previews/candidate-preview.html)：五个模块、三轨组件、主题切换和真实对比度结果
- [预览构建与验证](previews/README.md)：源码入口、构建命令和浏览器检查报告
- [Theme Acceptance Harness 任务](tasks/theme-acceptance-harness.md)：已交付范围、现有证据与待实施验收工具
- [Core tokens](themes/core.json)：排版、布局、经典深浅色基础和语义状态
- [Dark / Obsidian](themes/dark.json)：本月深色主题点缀
- [Light / Porcelain](themes/light.json)：本月浅色主题点缀
- [Trend / Glacial Tide](themes/trend.json)：当前默认潮流主题
- [默认主题配置](themes/default.json)：初次打开时使用 trend；用户显式选择优先
- [2027-01 快照](archives/2027-01.json)：Glacial Tide 正式主题版本
- [2026-11 快照](archives/2026-11.json)：初始化月度主题归档
- [月度策展 Agent Prompt](prompts/monthly-curator.md)：可交给 Codex、Claude Code 或其他 Agent 执行
- [月度报告模板](templates/monthly-report.md)：每月输出的标准格式

## 快速使用

1. 读取 themes/default.json（默认轨道为 trend，用户显式选择时覆盖），再读取 themes/core.json，并根据主题读取 themes/dark.json、themes/light.json 或 themes/trend.json。
2. 经典主题按「Core foundations[mode] + Core status[mode] + 当月 tokens」合并；Trend 按「Trend tokens + Core status[mode]」合并。
3. 业务 UI 只能引用语义 Token，不能为单个组件随机发明色彩。
4. 每月 1 日策展后先提 PR：仅修改经典主题的 monthly tokens、Trend 全量主题及新增归档，过验收后再合并。

运行纯标准库校验：

~~~bash
python3 scripts/validate_themes.py
~~~

Glacial Tide 是用户确认采用的原创配色，非 Pantone 官方色板；官方趋势来源尚未核实。2026-11 历史原始配色仍可回溯。

## Web 工作台预览

下载仓库后，直接打开 `previews/candidate-preview.html`，无需服务器或联网。桌面采用固定左侧导航，手机使用导航抽屉；右侧显示总览、三轨组件、色彩 Token、验收结果或设计原则。

修改模板、样式或脚本后，用 Node.js 18 或更高版本重新生成单文件 HTML 和纯色文字对比度报告：

~~~bash
node scripts/build_candidate_preview.cjs
~~~

Glacial Tide 已作为 2027-01 主题并设为默认；经典颜色完全保留，仅同步 edition。预览和报告从正式主题 JSON 构建。三轨当前对照为 50/51 项文字检查通过，其中 Porcelain 有 1 项已知失败；历史 Velvet Herbarium 为 14/17。生成器保留失败证据，不承担发布阻断；完整 Harness 与 GitHub Actions 接入仍见任务清单。

## 适用边界

这是视觉规范仓库，不是某个前端框架的组件库。React Native / Expo、Flutter、Web 均可映射相同的语义 Token；不要把 Web 专属 CSS 或动效当作跨端实现标准。

