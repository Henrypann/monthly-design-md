# 三轨候选预览

直接用浏览器打开 [candidate-preview.html](candidate-preview.html)，无需服务器或联网。页面采用固定左侧导航、右侧模块布局；包含总览、三轨组件、色彩 Token、验收结果与设计原则，支持直接链接、浏览器返回和移动端导航抽屉。

- 原始输入备份：[candidate-preview.original.html](source/candidate-preview.original.html)。
- 页面模板：[candidate-preview.template.html](candidate-preview.template.html)。
- 固定架构契约：[web-design.md](../web-design.md)；布局样式：[workspace.css](workspace.css)；路由、抽屉与主题切换：[workspace.js](workspace.js)。生成后全部内嵌进单个 HTML。
- 重新生成：在仓库根目录运行 `node scripts/build_candidate_preview.cjs`。
- [文字对比度报告](../reports/candidate-preview-contrast.json)：17/17、16/17、14/17、17/17。
- [浏览器检查报告](../reports/candidate-preview-browser-checks.json)：离线加载、响应式布局和基本交互的实际检查结果。
- [桌面截图](../reports/candidate-preview-desktop.png) / [手机截图](../reports/candidate-preview-mobile.png)。

经典轨与候选的全部颜色来自原始 HTML，未修改 Core 或现行主题。旧 Velvet Herbarium 取自仓库，作为历史参照出现在验收表中。

这是预览优化和纯色文字对比度计算，不是完整 Theme Acceptance Harness。完整不可变 Token 回归、GitHub Actions 接入、完整无障碍审计及 Pantone 来源核实仍独立待办。
