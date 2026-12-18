# Web Design · 固定应用架构与三轨主题规范

本文件是长期复用的 Web 设计原则与应用架构契约：**左侧导航栏，右侧展示当前模块及其信息。** 所有模块、三轨主题与月度换肤共享同一应用壳；增加功能时新增模块，不能重新发明页面骨架。

它将 `3-Theme Design System v1.1.0` 映射为 Web 实现规范，可交给前端开发者或 AI Agent 使用，并补充 [跨端设计契约](DESIGN_SYSTEM.md)。本文件不改写 Core，也不定义第四套正式主题。

- 本地导入日期：2026-12-09（Asia/Taipei）。
- 来源仓库：<https://github.com/Henrypann/monthly-design-md>。
- 基准提交：`eddfd72c421ee39ae1714360ef72a096372f094f`。
- 当前主题版本：`2027-01`；默认 Glacial Tide（用户于 2026-12-18 确认提前采用）。
- 关联任务：[Theme Acceptance Harness](tasks/theme-acceptance-harness.md)。
- 本次实测：[本地导入检查报告](reports/local-intake-checks.json)。该报告不是完整 Harness 或浏览器验收结果。
- 当前主题预览：[candidate-preview.html](previews/candidate-preview.html)；[候选文字对比度报告](reports/candidate-preview-contrast.json)。

## 1. 固定原则与视觉方向

所有 Web 模块采用以下原则：

1. **导航固定在左侧，内容固定在右侧。** 右侧只显示当前选中的模块；导航切换模块，而非滚动一条长展示页。
2. **结构稳定，内容可扩展。** 导航顺序、页面标题、操作位置、间距、字体层级与状态语义长期保持一致。
3. **一个页面解决一个主要任务。** 右侧按“当前模块标题与说明 → 主要操作或筛选 → 模块内容 → 必要的状态反馈”组织。
4. **层级清晰，信息优先。** 用标题、留白、分组和适量边框表达层次；装饰不得压过业务信息或占据每个模块的首屏。
5. **主题只改变允许的视觉值。** 更换主题不改变导航位置、模块路由、组件尺寸、功能、交互或数据状态。
6. **每个操作都有真实反馈。** 加载、成功、错误、空态和禁用态均有明确文字；导航可键盘操作，可直接打开某模块并使用浏览器前进/后退。

为同一套 Web 页面提供 Dark / Obsidian、Light / Porcelain、Trend / Atelier 三条视觉轨道。内容、信息架构、组件结构和交互行为完全一致；切换主题只改变允许变化的视觉属性。

界面采用清晰的信息层级、稳定的系统字体、适量留白和细边框。经典深色强调精密与克制，经典浅色强调柔和与清晰，月度潮流在同一骨架上表达当月气氛。当前潮流主题是 **Glacial Tide**，也是默认主题。原创配色，不代表已验证的官方趋势。

规范也用于可离线打开的 **Theme Acceptance Preview**：在固定应用壳中切换工作台总览、三轨组件、色彩 Token、验收结果和设计原则五个模块。三轨并排只发生在“组件”模块内部，不改变整个应用的导航布局。预览是工程验收样本，不承担生产业务。

## 2. 读取顺序与事实来源

实现前按顺序读取：

1. [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)：三轨边界、发布规则。
2. [themes/core.json](themes/core.json)：布局、排版、基础色和状态色。
3. [dark.json](themes/dark.json)、[light.json](themes/light.json)、[trend.json](themes/trend.json)：当前三轨主题。
4. 本文件：固定应用壳、模块架构、Web 映射和预览验收。
5. [任务说明](tasks/theme-acceptance-harness.md)：Harness 的交付范围和待办。

JSON 是 Token 值的唯一运行时来源。文档中的色值是基准快照，不允许在产品组件中复制成另一套色板。发生冲突时保留上游契约，提出显式版本变更。

## 3. Token 合并与变更边界

```js
function resolveTheme(core, theme) {
  return theme.kind === "classic"
    ? { ...core.foundations[theme.mode], ...theme.tokens, ...core.status[theme.mode] }
    : { ...theme.tokens, ...core.status[theme.mode] };
}
```

解析前校验文件结构、主题身份、模式和颜色格式；禁止用静默默认值掩盖缺失 Token。Core 状态色最后合并，主题不能覆盖 `success`、`warning`、`danger`。

| 范围 | 保持稳定 | 可变化 |
| --- | --- | --- |
| Core | `layout`、`typography`、`status`、`foundations.dark`、`foundations.light` | 常规月度更新不可修改；改变须走设计系统版本升级 |
| Dark / Obsidian | `id=dark`、`kind=classic`、`mode=dark`、名称与 Core 基础色 | `edition` 与五个经典月度色 |
| Light / Porcelain | `id=light`、`kind=classic`、`mode=light`、名称与 Core 基础色 | `edition` 与五个经典月度色 |
| Trend / Atelier | `id=trend`、`kind=editorial`、语义接口、组件行为与信息架构 | 完整主题色、名称、有效明暗模式、来源、材质及 edition |

经典月度色仅有：`accent`、`onAccent`、`accentSoft`、`secondary`、`decorative`。这些值不能误纳入永久锁定基线。Trend 的 `material` 位于主题顶层；不要误写进 `tokens`。

### 当前解析色板

| 语义 Token | Obsidian | Porcelain | Glacial Tide |
| --- | --- | --- | --- |
| `background` | `#191B20` | `#F6F7F8` | `#F5FAFA` |
| `surface` | `#282C33` | `#FFFFFF` | `#FFFFFF` |
| `surfaceMuted` | `#333943` | `#ECEFF1` | `#EFF7F6` |
| `text` | `#F2F3F5` | `#242C2B` | `#183B40` |
| `textMuted` | `#BBC1CB` | `#58615F` | `#476166` |
| `border` | `#4A505B` | `#D5DCDB` | `#B6CECE` |
| `accent` | `#65C9AC` | `#167D61` | `#12676D` |
| `onAccent` | `#10251D` | `#FFFFFF` | `#FFFFFF` |
| `accentSoft` | `#203B36` | `#DDEFE7` | `#D7EFED` |
| `secondary` | `#A89DC7` | `#6F638A` | `#475B83` |
| `decorative` | `#B5C4B0` | `#A8BFA6` | `#77C8C6` |
| `success` | `#69D5A9` | `#167C58` | `#167C58` |
| `warning` | `#F2BF66` | `#936300` | `#936300` |
| `danger` | `#FF8F91` | `#B62D36` | `#B62D36` |

### Web 映射

将合并后的 Token 写入主题根元素的 CSS 自定义属性：`background → --color-background`、`surfaceMuted → --color-surface-muted`、`textMuted → --color-text-muted`、`onAccent → --color-on-accent`，其他字段按相同规则转换。使用属性映射表，避免不同组件自行命名。

```css
.theme-panel {
  color: var(--color-text);
  background: var(--color-background);
  color-scheme: light; /* 由 theme.mode 设置；dark 轨使用 dark */
}
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
}
.button-primary {
  background: var(--color-accent);
  color: var(--color-on-accent);
  min-height: var(--min-touch-target);
}
```

产品页面只设置一个活动主题根；验收页给三个面板分别设置相同属性集合，不能在 `:root` 来回覆盖而串色。原生控件的 `color-scheme` 同步到各面板。初次打开使用 themes/default.json 指定的 trend（当前 Glacial Tide）；用户显式选择优先；存储不可用时仍应正常渲染。

## 4. 固定 Web 应用壳与模块架构

### 4.1 页面骨架

```text
AppShell
+-------------------+----------------------------------------------+
| Sidebar           | ContextBar / 顶部上下文栏，64px              |
| 品牌 / 工作区     +----------------------------------------------+
|                   | ModulePage                                   |
| 一级模块导航     |   PageHeader：模块名称、说明、主要操作         |
| 必要的二级导航   |   ModuleContent：卡片 / 列表 / 表格 / 表单     |
|                   |   Feedback：加载 / 空态 / 错误 / 成功         |
| 设置 / 版本信息   |                                              |
+-------------------+----------------------------------------------+
```

左侧导航栏固定占据视口左侧，不随右侧内容滚走。右侧顶部上下文栏保持可见，模块内容在其下纵向滚动。右侧同一模块只有一个主要纵向滚动区域；导航内容超出视口时允许独立滚动。表格可有独立横向滚动，不把整页变成横向画布。

| 区域 | 固定规则 |
| --- | --- |
| 左侧导航栏 | 顶部品牌/工作区，中部模块导航，底部设置或版本信息；不能在不同主题间移动到顶部或底部 |
| 顶部上下文栏 | 高度 64px；显示当前位置及必要的全局控制，不重复一整套模块导航 |
| 模块标题区 | 当前模块名称、简短说明与必要的主要操作；标题层级和操作对齐方式保持一致 |
| 模块内容区 | 宽度自适应，`min-width: 0`；容器最大宽度 1440px，在右侧工作区内居中 |
| 反馈区 | 就近显示校验、保存、加载等结果；全局状态使用适当的 live region，不依赖颜色或短暂闪烁 |

### 4.2 响应式尺寸

以视口宽度决定应用壳布局；以**右侧内容区的可用宽度**决定卡片、表格和三轨组件的列数，两者不可混用。

| 视口 | 导航栏 | 右侧顶部栏 | 内容内边距 |
| --- | --- | --- | --- |
| ≥1024px | 左侧常驻，宽 240px | 高 64px | 32px |
| 768–1023px | 左侧常驻，宽 200px | 高 64px | 24px |
| <768px | 默认关闭的左侧抽屉，通过顶部菜单按钮打开 | 高 64px | 16px |

窄屏抽屉打开时显示遮罩，限制焦点在抽屉内，背景内容不可操作；支持 Escape、关闭按钮和点遮罩关闭。关闭后焦点回到菜单按钮；选择模块后关闭抽屉并将焦点移到新模块标题。断点变化不丢失当前模块、表单内容或筛选状态。

三轨组件在足够宽的内容区内并排，空间不足时依次换为两列或一列，顺序始终 Dark → Light → Trend。其它模块根据内容使用栅格、列表、表格或表单，不为凑齐卡片数量制造无关模块。

### 4.3 导航与路由

- 导航最多两层；一级是稳定模块，二级只在必要时细分当前模块。不要把每张卡片或每个信息区块都变成一级导航。
- 使用可直接打开的真实链接。当前离线预览采用 hash 路由，刷新、复制链接、前进/后退后均恢复对应模块；生产项目可映射为等价的常规 URL 路由。
- 活动导航项有稳定选中样式，并设置 `aria-current="page"`。选中背景、图标与文字共同表达位置，不能只改变颜色。
- 模块切换更新右侧内容、上下文栏、页面标题及焦点；保持应用壳不重建。未知路由安全回到总览，并同步 URL 与选中状态。
- 本页会话内保留输入、筛选和组件展开状态；不要因切换模块清空尚未提交的表单。若离开页面将丢弃真实业务修改，应根据业务保存策略处理，不能默默丢失。
- 导航点击不能打开一串重复页面，也不能只滚动到长展示页中的某个锚点来冒充模块切换。

### 4.4 代码职责

采用一份应用壳和一份导航配置，模块只负责自身内容。职责按下表分开，简单静态 HTML 也遵守同样边界，不强制引入框架。

| 层 | 负责 | 不负责 |
| --- | --- | --- |
| 路由与导航配置 | 模块 ID、URL、名称、顺序、活动项和浏览器历史 | 业务查询、主题调色 |
| AppShell | 左侧导航、顶部栏、主内容容器、抽屉与焦点行为 | 每个模块的业务规则 |
| ModulePage | 页面标题、操作、筛选、内容编排与模块状态 | 复制整套导航和页面壳 |
| 共用组件 | 卡片、按钮、表格、表单、提示、空态等稳定接口 | 为不同主题创建重复组件 |
| 数据与状态 | 读取数据、缓存、校验、错误和会话内状态保留 | 直接决定布局或硬编码颜色 |
| Theme / Tokens | 合并并映射合法语义 Token | 改变路由、信息架构或组件行为 |

```text
src/
  app/         # AppShell、路由与导航配置
  modules/     # overview、components、tokens、acceptance、principles
  components/  # 共用的 Card、Button、Table、Field、Feedback
  data/        # 数据读取、解析、校验与状态
  theme/       # Token 解析与 CSS 变量映射
```

以上目录是职责示例，不要求为一个离线 HTML 创建完整工程。预览的模板、生成器和内嵌脚本可以保持当前简单结构，但应能指出各自承担的职责。

### 4.5 固定项与可变项

| 固定，不随月度主题变化 | 可按合法主题变化 |
| --- | --- |
| 左导航/右内容架构、断点、栏宽、顶部栏高度 | 已授权的语义色值 |
| 导航顺序、模块 ID、路由、内容层级与主要操作位置 | Trend 的可选材质、阴影和稀疏渐变 |
| 字体层级、间距、组件尺寸、触控范围、交互与状态语义 | 主题名称、edition、来源及候选说明 |
| 键盘与焦点行为、数据状态保留、验收门槛 | 有证据且不损害可读性的视觉气氛 |

应用壳规则作为 Web 规范低频升级；常规月度换肤只更新允许的主题值。架构、路由或导航调整应作为单独的产品变更审阅，不能被包含在某次调色中。

### 4.6 排版与通用尺寸

| 项目 | 实现要求 |
| --- | --- |
| 字体 | `system-ui, -apple-system, "Segoe UI", sans-serif`；离线可用，不下载字体 |
| 字号 | caption 12、body 14、bodyLarge 16、heading 20、title 28；对应 `0.75/0.875/1/1.25/1.75rem`，不锁死浏览器根字号 |
| 字重 | regular 400、medium 500、semibold 600 |
| 行高 | 正文 1.5；标题 1.25；中文和长标签可换行 |
| 间距 | 4px 为基础，优先 8px 倍数；推荐 8/16/24/32px |
| 圆角 | small 8、medium 12、card 16、large 20px，直接映射 Core |
| 点击范围 | 可操作元素至少 44 × 44 CSS px |
| 页面容器 | 右侧内容容器最大宽度 1440px；内边距按 32/24/16px 断点规则变化 |
| 响应式 | 应用壳遵循 4.2 节；模块内部按可用空间自适应，不能挤压或遮盖左侧导航 |
| 溢出 | 320px 视口与 200% 缩放下主体不横向溢出；Token/检查表允许有名称的独立横向滚动区 |

栏宽、断点、容器宽度与行高是 Web 应用规范，不修改跨端 Core。避免为固定高度截断正文，长名称和中文内容必须可读。

## 5. 组件与状态

| 组件 | Token 与行为 |
| --- | --- |
| 页面与卡片 | 页面用 `background`，主要卡片用 `surface`，次级分区用 `surfaceMuted`；正文用 `text`，辅助文字用 `textMuted` |
| 主按钮 | `accent` 底色 + `onAccent` 文字；hover/pressed 可改变边框或位置反馈，不随意降低整块 opacity |
| 次按钮 | `surface` + `text`；细边框可装饰，但交互边界仍须单独验证 |
| 选中项 | `accentSoft` + `text`，同时显示选中标记或语义状态 |
| 输入框 | 可见 label，`surface` + `text`，帮助文字关联 `aria-describedby`；错误通过文字与 `aria-invalid` 表达 |
| 状态提示 | `success` / `warning` / `danger` 对应状态文字或图标；同时显示成功/警告/错误标签，不仅靠色彩 |
| 数据与装饰 | `secondary`、`decorative` 仅用于辅助图形或装饰；作为文字、图表或交互标记前增加相应对比度检查 |
| 禁用态 | 原生 `disabled` 或适当 ARIA，说明不可用原因；验收报告不可用禁用态豁免正常业务文字 |
| 加载与空态 | 保持三轨同样的尺寸、内容和操作；加载提示使用 `role=status`，避免布局跳动 |

颜色使用通过验证后才可推广到生产。当前状态色有已知失败项；预览必须忠实呈现并标记，不能悄悄调色或删除失败样本。

所有可交互元素支持键盘操作、可见焦点和正确的原生语义；主题选择使用带标签的原生控件。焦点环暂采用明确可见的 2px 轮廓与 2px 间隔，候选颜色及相邻面必须实测，不把 `border` 自动当成合格的焦点或控件边界色。不得关闭浏览器焦点而不提供替代。

尊重 `prefers-reduced-motion`，主题切换不依赖动画。Trend 的 `soft-matte`、`subtle`、`optional-and-sparse` 是视觉意图；透明、渐变、阴影只是可关闭的增强，纯色回退必须可读。

## 6. 离线预览的五个模块

预览沿用第 4 节的应用壳。左侧导航保持下列顺序，右侧一次只显示一个模块；顶部栏同步当前位置。

| 模块 | 离线路由 | 右侧主要信息 |
| --- | --- | --- |
| 工作台总览 | `#overview` | 当前候选、系统版本、edition、关键状态和进入其它模块的入口；视觉主图可作为总览内容 |
| 三轨组件 | `#comparison` | 同一模板的 Dark / Light / Trend 组件对照，三轨并排或聚焦候选，以及状态色样本 |
| 色彩 Token | `#palette` | 语义名称、色值、色板、Token 来源与可变边界 |
| 验收结果 | `#acceptance` | 通过/失败数、配对明细、原始比值、门槛、报告下载和未覆盖范围；旧主题仅作为历史参照 |
| 设计原则 | `#principles` | 固定应用壳、Core / Monthly Theme / Harness 的职责、变更边界和发布原则 |

“三轨组件”是右侧的一个模块，不是三个各自拥有导航的独立产品。“设计原则”说明稳定架构，不随某一期主题改写。验收结果必须区分“工具测试通过”“指定文字对比度通过”和“完整主题验收通过”。

每个主题面板至少包含：主题名称与 edition、标题与辅助文字、三种背景容器、数据卡片、主次按钮、选中行、带帮助文字的输入框、成功/警告/危险提示、空态、禁用态。三种状态色分别展示在三种背景上，确保已知问题有真实样本。

所有按钮必须有明确作用或标记为静态样例；示范操作仅改变本页样例状态。主题切换、详情展开和复制 Token 若提供，均使用原生控件并反馈结果。不要把测试工具做成带虚假数据的生产仪表盘。

离线交付采用单个 HTML：内嵌 CSS、脚本、已解析主题和结果，不依赖 CDN、远程图片、字体或运行时 `fetch()`。直接以 `file://` 打开即可使用模块路由；禁用脚本时提供可阅读的静态降级页面和明确说明，不能留下无法打开的隐藏模块。构建时转义主题标签及嵌入数据。

当前可用预览是 [previews/candidate-preview.html](previews/candidate-preview.html)，数据来自用户提供的原始 HTML 与本地仓库。完整 Harness 的预期输出仍为 `reports/theme-acceptance/preview.html`、`results.json`、`unit-results.txt`，不能把当前预览优化视为完整工具已交付。

## 7. 自动验收要求

### 对比度矩阵

每个主题固定 17 组普通文字检查，三轨合计 51 组：

| 前景 | 背景 | 每主题数量 |
| --- | --- | --- |
| `text`、`textMuted` | `background`、`surface`、`surfaceMuted` | 6 |
| `success`、`warning`、`danger` | 同上三种背景 | 9 |
| `onAccent` | `accent` | 1 |
| `text` | `accentSoft` | 1 |

门槛为 **4.5:1**，以未四舍五入的结果比较。报告可以显示两位小数，但不得将 4.47 或 4.48 当作 4.5 通过。保留原始浮点值、配对、色值、门槛和结果。

采用 sRGB 相对亮度：通道归一化到 0–1，≤0.04045 时除以 12.92，否则取 `((c + 0.055) / 1.055)^2.4`；亮度权重为 0.2126/0.7152/0.0722；比值为 `(Lmax + 0.05) / (Lmin + 0.05)`。

### 契约与回归

- 独立存放、人工审阅后固定 Core 基线；不能每次从待验文件自动生成基线。
- 比较全部不可变路径，并固定合约声明，防止通过删掉 immutable 列表绕过检测。
- 固定经典主题身份；严格检查月度色 key 集合，允许五个合法点缀色及 edition 按规则更新。
- 保留原校验器的结构、颜色格式、edition 与 archives 一致性检查；新工具不能削减已有覆盖。
- 单元测试涵盖正确输入、经典基础色漂移、Core 状态/布局/排版漂移、非法 Token、身份漂移、合法月度更新和对比度临界值；使用隔离样本，不能改真实主题制造失败。
- 当前主题失败应返回非零退出码；单元测试通过不等于当前主题通过。

### 人工与浏览器验收

固定架构的完成标准：

- 在 1440px、1024px、768px、390px 和 320px 下核对栏宽、顶部栏高度、内容内边距与溢出；200% 缩放时内容仍可访问。
- 桌面导航固定在左侧，右侧只显示当前模块；切换模块和主题不会移动或重建应用壳。
- 五个导航入口均可操作；直接打开路由、刷新、前进、后退与未知路由回退均保持 URL、标题和活动导航一致。
- 模块切换后输入和筛选不丢失；切换焦点到新模块标题，避免键盘停留在已隐藏的内容中。
- 手机抽屉支持打开、Escape、关闭按钮、遮罩关闭、焦点约束和焦点恢复；选择模块后关闭抽屉并显示对应内容。
- 键盘可到达全部功能，选中项有 `aria-current`，焦点可见，输入框有标签；减少动态效果设置有效。
- `file://` 和断网下工作，禁用脚本仍可阅读关键内容；保存桌面与窄屏截图，核对实际渲染色与报告一致。

只报告实际做过的检查。非文字对比度、焦点态、透明叠加和完整无障碍仍需单独验收；51 组纯色文字检查不代表全面 WCAG 合规。

## 8. 当前缺口与发布约束

原 `scripts/validate_themes.py` 每主题检查 6 组文字组合；它验证状态色格式，但没有将状态色合并进对比度检查，也没有独立不可变基线。

历史 2026-11 快照的扩展矩阵应拦截以下组合，本次实测值与原始精度见 [检查报告](reports/local-intake-checks.json)：

| 主题 | 组合 | 比值（显示两位） | 结论 |
| --- | --- | --- | --- |
| Porcelain | `success / surfaceMuted` | 4.48:1 | 未达到 4.5:1 |
| Velvet Herbarium | `success / background` | 4.47:1 | 未达到 4.5:1 |
| Velvet Herbarium | `success / surfaceMuted` | 4.06:1 | 未达到 4.5:1 |
| Velvet Herbarium | `warning / surfaceMuted` | 4.09:1 | 未达到 4.5:1 |

Porcelain 的问题涉及 Core 固定状态色与固定背景，修复要经过显式设计系统版本变更。月度策展不能通过改 Core、放宽门槛或跳过检查解决。

用户随后提供了 **Glacial Tide / 2027-01** 的原始 HTML，已保存在 [原版备份](previews/source/candidate-preview.original.html)。其候选 Token 已提取并重新计算：17/17 组纯色文字对比度通过；Obsidian 为 17/17、Porcelain 为 16/17、旧 Velvet Herbarium 为 14/17，详见 [候选对比度报告](reports/candidate-preview-contrast.json)。现已将三轨 edition 同步至 2027-01，正式 Trend 使用同一组 Glacial Tide Token，默认轨道为 trend；经典颜色未变。

月度研究与工程验收独立推进。Pantone 等趋势来源与发布日期仍需核验；候选通过指定文字检查不等于全面验收或发布批准。完整 Harness 的不可变 Token 回归、GitHub Actions 接入和完整无障碍验收仍为独立待办。

“左侧导航、右侧模块信息”是本预览的固定 Web 架构。此次主题更新新增 2027-01 归档而不覆盖历史；Core 和生产应用不变；仓库提交和合并依任务授权执行，应用发布仍是独立操作。
