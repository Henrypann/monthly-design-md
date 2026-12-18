# Theme Acceptance Harness · 任务与交付边界

## 当前状态

当前已交付固定 Web 架构规范和可离线打开的主题工作台，完整 Theme Acceptance Harness 仍待实现。设计系统 Core 保持 v1.1.0，现行主题 edition 更新为 2027-01，默认 Glacial Tide；Core 与经典 Token 保持原样。

- [固定 Web 设计原则](../web-design.md)：左侧导航、右侧模块及主题不改变结构的约定。
- [候选预览与源码说明](../previews/README.md)：五模块工作台、三轨组件、浏览器检查和构建命令。
- [现行主题基准审计](../reports/local-intake-checks.json)：真实仓库的 51 组检查，47 通过、4 失败。
- [候选预览对比度报告](../reports/candidate-preview-contrast.json)：Obsidian 17/17、Porcelain 16/17、Velvet Herbarium 14/17、Glacial Tide 17/17。
- [浏览器检查](../reports/candidate-preview-browser-checks.json)：离线加载、模块路由、响应式布局、抽屉与交互。

预览使用用户提供的原始 HTML 作为候选色值快照。历史实现的 Harness 源码、独立基线与单元测试附件未取得，不能将历史完成声明视为当前仓库证据。Glacial Tide 2027-01 已经用户确认并替换现行 Trend，默认轨道为 trend；尚未核实 Pantone 趋势来源。

## 已有能力

- [x] 从同一份数据生成静态 HTML 和纯色文字对比度报告，每主题 17 组。
- [x] 展示经典深色、经典浅色和潮流候选，保留旧潮流主题作为历史参照。
- [x] 固定左侧导航与右侧模块，提供深链接、浏览器返回、会话内输入保留及移动端抽屉。
- [x] 保留经典主题的全部原始 Token 和已知失败，明确候选与发布状态。
- [x] 保存实际浏览器检查结果、范围限制与截图。

`build_candidate_preview.cjs` 是预览生成器。它成功退出只表示产物生成完成，并不表示所有主题合格，不能直接当作 GitHub Actions 的发布验收门禁。

## 待实施交付

建议采用纯 Python 标准库实现独立验收入口：

```text
scripts/theme_acceptance.py                 # CLI；导入时不执行验收
tests/test_theme_acceptance.py              # 隔离回归样本
tests/fixtures/theme-contract-v1.1.0.json    # 独立审阅的固定基线
reports/theme-acceptance/results.json       # 实际结果、退出码与源提交
reports/theme-acceptance/unit-results.txt   # 实际测试日志
reports/theme-acceptance/preview.html       # 验收结果对应的离线预览
```

- [ ] 对真实 Core 和主题输入计算每轨 17 组对比度，按原始值 ≥4.5 判断；任一失败返回非零退出码。
- [ ] 固定不可变 Core 路径、合约与经典身份，允许五个合法经典月度色及 edition 更新。
- [ ] 保留已有结构、颜色格式、edition 和 archives 校验，不削减旧脚本覆盖。
- [ ] 添加回归测试：低对比与临界值、身份/合约/Core 漂移、非法或缺失 Token、合法月度更新。
- [ ] 为报告、预览和发布阻断使用同一份解析结果，明确工具故障与主题失败的区别。
- [ ] 将完整 Harness 接入 GitHub Actions；当前 CI 仍只执行原校验器。
- [ ] 补充完整无障碍、真实 200% 缩放、非文字对比度及透明叠加检查。
- [ ] 独立核实新候选的趋势来源、事件日期和原创 HEX 说明，完成审美与发布审阅。

## 完成标准

1. 历史 2026-11 快照真实检查 51 组，报告 4 处已知失败；2027-01 三轨 50/51，通过结果与已知失败保留。
2. 回归测试能拒绝非法变更，并允许合法月度变更；基线不能从待验文件自动刷新。
3. 当前主题不合格时验收命令返回非零退出码，单元测试通过不被误报成主题通过。
4. 离线预览和 JSON 报告一致；浏览器检查与纯计算检查分别报告。
5. Core 修复走显式设计系统版本升级，月度换肤不悄悄改变经典基础色或验收门槛。
6. 完整 Harness、候选主题发布和生产应用更新分别管理，不能用预览交付代替它们。

推荐从固定基线和验收 CLI 开始，复用现有对比度矩阵与预览数据接口。
