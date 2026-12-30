# Playground 设计参数索引

按组件分组，列出 365 个可保存的字段。不同尺寸和变体分别计数。使用方式和哪些项会随预览切换，见[组件设计属性清单](PLAYGROUND_COMPONENTS.md)。

数值依次为下限、上限与步长。标有联动的范围在编辑时会根据相关参数收窄。初始值对应未定制的扩展字段，标记为「库内读取」的值随本地组件版本变化。选择「样式自带」会保留该部位的原有样式。全局 token 均只读。

此文件由组件定义生成。维护者修改参数后，在 `docs` 目录运行 `pnpm exec vitest run tests/design-controls.test.ts -u` 并复核差异。

## 共用选项

- **1**　样式自带、透明、页面背景、卡片、弱化背景、次要、强调背景、浮层、主色、危险
- **2**　样式自带、正文、卡片文字、辅助文字、强调文字、主色、主色上文字、次要文字、危险、页面背景
- **3**　样式自带、无、细线 · 0.5 px、跟随全局、加粗 · 2 倍
- **4**　样式自带、透明、边框、输入框边框、弱化背景、正文、主色、危险、焦点
- **5**　样式自带、0 px、2 px、4 px、6 px、8 px、10 px、12 px、14 px、16 px、18 px、20 px、22 px、24 px、28 px、32 px、36 px、40 px、44 px、48 px
- **6**　样式自带、xs、sm、base、lg、xl
- **7**　样式自带、常规 · 400、书籍 · 450、中等 · 500、半粗 · 600、粗体 · 700
- **8**　样式自带、紧凑 · 1.2、适中 · 1.375、常规 · 1.5、宽松 · 1.625
- **9**　样式自带、焦点、主色、正文、危险、主色上文字
- **10**　主色、危险、正文、弱化背景、图表 1、图表 2、图表 3、图表 4、图表 5

## Card

共 62 项。

### 留白与圆角

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 默认尺寸留白（px） | `spacing` | 库内读取 | 0 / 48 / 2 |
| 小尺寸留白（px） | `smallSpacing` | 库内读取 | 0 / 48 / 2 |
| 标题区间距（px） | `headerGap` | 库内读取 | 0 / 24 / 2 |
| 圆角档位 | `radius` | 库内读取 | 样式自带、lg · 1 × 基数、md · 0.8 × 基数、xl · 1.4 × 基数、sm · 0.6 × 基数、2xl · 1.8 × 基数、3xl · 2.2 × 基数、4xl · 2.6 × 基数、full · 胶囊、none · 直角 |

### 外观与边框

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 卡片底色 | `surface` | 样式自带 | 选项 1 |
| 默认文字色 | `foreground` | 样式自带 | 选项 2 |
| 边框宽度 | `borderWidth` | 样式自带 | 选项 3 |
| 边框颜色 | `borderColor` | 样式自带 | 选项 4 |
| 卡片阴影 | `shadow` | 样式自带 | 样式自带、无阴影、轻微、标准、悬浮、弹窗 |
| 整体不透明度（%） | `opacity` | 100 | 40 / 100 / 1 |

### 分区与内边距

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 分区间距 | `sectionGap` | 样式自带 | 选项 5 |
| 顶部留白 | `topPadding` | 样式自带 | 选项 5 |
| 无操作栏底部留白 | `bottomPadding` | 样式自带 | 选项 5 |
| 内容水平留白 | `bodyPadding` | 样式自带 | 选项 5 |
| 内容垂直留白 | `bodyBlock` | 样式自带 | 选项 5 |
| 内容底色 | `bodyBg` | 样式自带 | 选项 1 |

### 标题栏与操作

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 标题栏水平留白 | `headerPadding` | 样式自带 | 选项 5 |
| 标题栏垂直留白 | `headerBlock` | 样式自带 | 选项 5 |
| 标题与操作间距（px） | `actionGap` | 12 | 0 / 40 / 1 |
| 操作垂直对齐 | `actionAlign` | 样式自带 | 样式自带、起始、居中、末尾 |
| 标题栏底色 | `headerBg` | 样式自带 | 选项 1 |
| 标题栏分隔线 | `headerRule` | 样式自带 | 选项 3 |
| 标题栏分隔线颜色 | `headerLine` | 样式自带 | 选项 4 |

### 标题排版

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 标题字号 | `titleSize` | 样式自带 | 选项 6 |
| 标题字重 | `titleWeight` | 样式自带 | 选项 7 |
| 标题行高 | `titleLeading` | 样式自带 | 选项 8 |
| 标题字距 | `titleTracking` | 样式自带 | 样式自带、紧凑、常规、宽松 |
| 标题文字色 | `titleColor` | 样式自带 | 选项 2 |
| 标题对齐 | `titleAlign` | 样式自带 | 样式自带、起始、居中、末尾 |

### 描述排版

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 描述字号 | `descriptionSize` | 样式自带 | 选项 6 |
| 描述字重 | `descriptionWeight` | 样式自带 | 选项 7 |
| 描述行高 | `descriptionLeading` | 样式自带 | 选项 8 |
| 描述字距 | `descriptionTracking` | 样式自带 | 样式自带、紧凑、常规、宽松 |
| 描述文字色 | `descriptionColor` | 样式自带 | 选项 2 |
| 描述对齐 | `descriptionAlign` | 样式自带 | 样式自带、起始、居中、末尾 |

### 内容排版

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 内容字号 | `bodySize` | 样式自带 | 选项 6 |
| 内容字重 | `bodyWeight` | 样式自带 | 选项 7 |
| 内容行高 | `bodyLeading` | 样式自带 | 选项 8 |
| 内容字距 | `bodyTracking` | 样式自带 | 样式自带、紧凑、常规、宽松 |
| 内容文字色 | `bodyColor` | 样式自带 | 选项 2 |
| 内容对齐 | `bodyAlign` | 样式自带 | 样式自带、起始、居中、末尾 |

### 底部操作栏

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 操作栏底色 | `footerBg` | 样式自带 | 选项 1 |
| 操作栏分隔线 | `footerRule` | 样式自带 | 选项 3 |
| 操作栏分隔线颜色 | `footerLine` | 样式自带 | 选项 4 |
| 操作栏水平留白 | `footerX` | 样式自带 | 选项 5 |
| 操作栏垂直留白 | `footerY` | 样式自带 | 选项 5 |
| 操作项间距 | `footerGap` | 样式自带 | 选项 5 |
| 操作项对齐 | `footerAlign` | 样式自带 | 样式自带、左对齐、居中、右对齐、两端对齐 |

### 封面图片

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 封面高度（px） | `coverHeight` | 96 | 56 / 320 / 4 |
| 封面底色 | `coverBg` | 样式自带 | 选项 1 |
| 封面适配 | `coverFit` | 样式自带 | 样式自带、填满、完整显示、仅缩小 |
| 封面位置 | `coverAlign` | 样式自带 | 样式自带、靠左、居中、靠右 |
| 封面内缩（px） | `coverPadding` | 16 | 0 / 24 / 1 |

### 设置卡片

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 设置卡片底色 | `settingsSurface` | 样式自带 | 选项 1 |
| 设置分区间距（px） | `settingsGap` | 0 | 0 / 32 / 1 |
| 设置水平留白（px） | `settingsX` | 0 | 0 / 32 / 1 |
| 设置垂直留白（px） | `settingsY` | 0 | 0 / 32 / 1 |

### 交互反馈

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 悬停底色 | `hoverSurface` | 样式自带 | 选项 1 |
| 悬停阴影 | `hoverShadow` | 样式自带 | 样式自带、无阴影、轻微、标准、悬浮、弹窗 |
| 内部聚焦时边框色 | `focusBorder` | 样式自带 | 选项 4 |
| 过渡时长 | `duration` | 样式自带 | 样式自带、无过渡、快速、交互、常规、慢速 |
| 过渡曲线 | `ease` | 样式自带 | 样式自带、标准、进入、退出 |

## Button

共 147 项。

### 尺寸与圆角

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 圆角档位 | `radius` | 库内读取 | lg · 1 × 基数、md · 0.8 × 基数、xl · 1.4 × 基数、sm · 0.6 × 基数、2xl · 1.8 × 基数、3xl · 2.2 × 基数、4xl · 2.6 × 基数、full · 胶囊、none · 直角 |
| 特小 · 高度（px） | `xs.height` | 库内读取 | 16 / 96 / 1 · 联动 |
| 特小 · 横向内边距（px） | `xs.paddingX` | 库内读取 | 0 / 48 / 1 |
| 特小 · 图文间距（px） | `xs.gap` | 库内读取 | 0 / 24 / 1 |
| 小 · 高度（px） | `sm.height` | 库内读取 | 16 / 96 / 1 · 联动 |
| 小 · 横向内边距（px） | `sm.paddingX` | 库内读取 | 0 / 48 / 1 |
| 小 · 图文间距（px） | `sm.gap` | 库内读取 | 0 / 24 / 1 |
| 默认 · 高度（px） | `default.height` | 库内读取 | 16 / 96 / 1 · 联动 |
| 默认 · 横向内边距（px） | `default.paddingX` | 库内读取 | 0 / 48 / 1 |
| 默认 · 图文间距（px） | `default.gap` | 库内读取 | 0 / 24 / 1 |
| 大 · 高度（px） | `lg.height` | 库内读取 | 16 / 96 / 1 · 联动 |
| 大 · 横向内边距（px） | `lg.paddingX` | 库内读取 | 0 / 48 / 1 |
| 大 · 图文间距（px） | `lg.gap` | 库内读取 | 0 / 24 / 1 |

### 文字与图标

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 特小 · 字号 | `xs.textSize` | 样式自带 | 选项 6 |
| 特小 · 字重 | `xs.weight` | 样式自带 | 选项 7 |
| 特小 · 字距 | `xs.tracking` | 样式自带 | 样式自带、紧凑、常规、宽松 |
| 特小 · 图标大小（px） | `xs.iconSize` | 12 | 8 / 18 / 1 |
| 特小 · 图标侧留白（px） | `xs.iconInset` | 6 | 0 / 32 / 1 |
| 特小 · 尾部图标留白（px） | `xs.trailingInset` | 6 | 0 / 32 / 1 |
| 小 · 字号 | `sm.textSize` | 样式自带 | 选项 6 |
| 小 · 字重 | `sm.weight` | 样式自带 | 选项 7 |
| 小 · 字距 | `sm.tracking` | 样式自带 | 样式自带、紧凑、常规、宽松 |
| 小 · 图标大小（px） | `sm.iconSize` | 14 | 8 / 20 / 1 |
| 小 · 图标侧留白（px） | `sm.iconInset` | 6 | 0 / 32 / 1 |
| 小 · 尾部图标留白（px） | `sm.trailingInset` | 6 | 0 / 32 / 1 |
| 默认 · 字号 | `default.textSize` | 样式自带 | 选项 6 |
| 默认 · 字重 | `default.weight` | 样式自带 | 选项 7 |
| 默认 · 字距 | `default.tracking` | 样式自带 | 样式自带、紧凑、常规、宽松 |
| 默认 · 图标大小（px） | `default.iconSize` | 16 | 8 / 22 / 1 |
| 默认 · 图标侧留白（px） | `default.iconInset` | 8 | 0 / 32 / 1 |
| 默认 · 尾部图标留白（px） | `default.trailingInset` | 8 | 0 / 32 / 1 |
| 大 · 字号 | `lg.textSize` | 样式自带 | 选项 6 |
| 大 · 字重 | `lg.weight` | 样式自带 | 选项 7 |
| 大 · 字距 | `lg.tracking` | 样式自带 | 样式自带、紧凑、常规、宽松 |
| 大 · 图标大小（px） | `lg.iconSize` | 16 | 8 / 22 / 1 |
| 大 · 图标侧留白（px） | `lg.iconInset` | 8 | 0 / 32 / 1 |
| 大 · 尾部图标留白（px） | `lg.trailingInset` | 8 | 0 / 32 / 1 |

### 交互与动效

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 按钮边框宽度 | `borderWidth` | 样式自带 | 选项 3 |
| 键盘焦点内描边 | `focusColor` | 样式自带 | 选项 9 |
| 校验失败内描边 | `invalidColor` | 样式自带 | 选项 9 |
| 禁用不透明度（%） | `disabledOpacity` | 60 | 20 / 100 / 1 |
| 加载不透明度（%） | `busyOpacity` | 100 | 30 / 100 / 1 |
| 按下不透明度（%） | `pressOpacity` | 100 | 40 / 100 / 1 |
| 反馈时长 | `duration` | 样式自带 | 样式自带、无过渡、快速、交互、常规、慢速 |
| 反馈曲线 | `ease` | 样式自带 | 样式自带、标准、进入、退出 |

### 默认 · 外观

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 默认 · 常态底色 | `variant.default.baseSurface` | 样式自带 | 选项 1 |
| 默认 · 常态文字色 | `variant.default.baseInk` | 样式自带 | 选项 2 |
| 默认 · 常态边框色 | `variant.default.baseLine` | 样式自带 | 选项 4 |
| 默认 · 阴影 | `variant.default.shadow` | 样式自带 | 样式自带、无阴影、轻微、标准、悬浮、弹窗 |
| 默认 · 文字装饰 | `variant.default.decoration` | 样式自带 | 样式自带、无、下划线 |

### 默认 · 悬停与按下

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 默认 · 悬停底色 | `variant.default.hoverSurface` | 样式自带 | 选项 1 |
| 默认 · 悬停文字色 | `variant.default.hoverInk` | 样式自带 | 选项 2 |
| 默认 · 悬停边框色 | `variant.default.hoverLine` | 样式自带 | 选项 4 |
| 默认 · 按下或选中底色 | `variant.default.pressedSurface` | 样式自带 | 选项 1 |
| 默认 · 按下或选中文字色 | `variant.default.pressedInk` | 样式自带 | 选项 2 |
| 默认 · 按下或选中边框色 | `variant.default.pressedLine` | 样式自带 | 选项 4 |

### 默认 · 禁用与加载

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 默认 · 禁用底色 | `variant.default.disabledSurface` | 样式自带 | 选项 1 |
| 默认 · 禁用文字色 | `variant.default.disabledInk` | 样式自带 | 选项 2 |
| 默认 · 禁用边框色 | `variant.default.disabledLine` | 样式自带 | 选项 4 |
| 默认 · 加载底色 | `variant.default.loadingSurface` | 样式自带 | 选项 1 |
| 默认 · 加载文字色 | `variant.default.loadingInk` | 样式自带 | 选项 2 |
| 默认 · 加载边框色 | `variant.default.loadingLine` | 样式自带 | 选项 4 |

### 描边 · 外观

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 描边 · 常态底色 | `variant.outline.baseSurface` | 样式自带 | 选项 1 |
| 描边 · 常态文字色 | `variant.outline.baseInk` | 样式自带 | 选项 2 |
| 描边 · 常态边框色 | `variant.outline.baseLine` | 样式自带 | 选项 4 |
| 描边 · 阴影 | `variant.outline.shadow` | 样式自带 | 样式自带、无阴影、轻微、标准、悬浮、弹窗 |
| 描边 · 文字装饰 | `variant.outline.decoration` | 样式自带 | 样式自带、无、下划线 |

### 描边 · 悬停与按下

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 描边 · 悬停底色 | `variant.outline.hoverSurface` | 样式自带 | 选项 1 |
| 描边 · 悬停文字色 | `variant.outline.hoverInk` | 样式自带 | 选项 2 |
| 描边 · 悬停边框色 | `variant.outline.hoverLine` | 样式自带 | 选项 4 |
| 描边 · 按下或选中底色 | `variant.outline.pressedSurface` | 样式自带 | 选项 1 |
| 描边 · 按下或选中文字色 | `variant.outline.pressedInk` | 样式自带 | 选项 2 |
| 描边 · 按下或选中边框色 | `variant.outline.pressedLine` | 样式自带 | 选项 4 |

### 描边 · 禁用与加载

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 描边 · 禁用底色 | `variant.outline.disabledSurface` | 样式自带 | 选项 1 |
| 描边 · 禁用文字色 | `variant.outline.disabledInk` | 样式自带 | 选项 2 |
| 描边 · 禁用边框色 | `variant.outline.disabledLine` | 样式自带 | 选项 4 |
| 描边 · 加载底色 | `variant.outline.loadingSurface` | 样式自带 | 选项 1 |
| 描边 · 加载文字色 | `variant.outline.loadingInk` | 样式自带 | 选项 2 |
| 描边 · 加载边框色 | `variant.outline.loadingLine` | 样式自带 | 选项 4 |

### 次要 · 外观

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 次要 · 常态底色 | `variant.secondary.baseSurface` | 样式自带 | 选项 1 |
| 次要 · 常态文字色 | `variant.secondary.baseInk` | 样式自带 | 选项 2 |
| 次要 · 常态边框色 | `variant.secondary.baseLine` | 样式自带 | 选项 4 |
| 次要 · 阴影 | `variant.secondary.shadow` | 样式自带 | 样式自带、无阴影、轻微、标准、悬浮、弹窗 |
| 次要 · 文字装饰 | `variant.secondary.decoration` | 样式自带 | 样式自带、无、下划线 |

### 次要 · 悬停与按下

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 次要 · 悬停底色 | `variant.secondary.hoverSurface` | 样式自带 | 选项 1 |
| 次要 · 悬停文字色 | `variant.secondary.hoverInk` | 样式自带 | 选项 2 |
| 次要 · 悬停边框色 | `variant.secondary.hoverLine` | 样式自带 | 选项 4 |
| 次要 · 按下或选中底色 | `variant.secondary.pressedSurface` | 样式自带 | 选项 1 |
| 次要 · 按下或选中文字色 | `variant.secondary.pressedInk` | 样式自带 | 选项 2 |
| 次要 · 按下或选中边框色 | `variant.secondary.pressedLine` | 样式自带 | 选项 4 |

### 次要 · 禁用与加载

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 次要 · 禁用底色 | `variant.secondary.disabledSurface` | 样式自带 | 选项 1 |
| 次要 · 禁用文字色 | `variant.secondary.disabledInk` | 样式自带 | 选项 2 |
| 次要 · 禁用边框色 | `variant.secondary.disabledLine` | 样式自带 | 选项 4 |
| 次要 · 加载底色 | `variant.secondary.loadingSurface` | 样式自带 | 选项 1 |
| 次要 · 加载文字色 | `variant.secondary.loadingInk` | 样式自带 | 选项 2 |
| 次要 · 加载边框色 | `variant.secondary.loadingLine` | 样式自带 | 选项 4 |

### 幽灵 · 外观

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 幽灵 · 常态底色 | `variant.ghost.baseSurface` | 样式自带 | 选项 1 |
| 幽灵 · 常态文字色 | `variant.ghost.baseInk` | 样式自带 | 选项 2 |
| 幽灵 · 常态边框色 | `variant.ghost.baseLine` | 样式自带 | 选项 4 |
| 幽灵 · 阴影 | `variant.ghost.shadow` | 样式自带 | 样式自带、无阴影、轻微、标准、悬浮、弹窗 |
| 幽灵 · 文字装饰 | `variant.ghost.decoration` | 样式自带 | 样式自带、无、下划线 |

### 幽灵 · 悬停与按下

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 幽灵 · 悬停底色 | `variant.ghost.hoverSurface` | 样式自带 | 选项 1 |
| 幽灵 · 悬停文字色 | `variant.ghost.hoverInk` | 样式自带 | 选项 2 |
| 幽灵 · 悬停边框色 | `variant.ghost.hoverLine` | 样式自带 | 选项 4 |
| 幽灵 · 按下或选中底色 | `variant.ghost.pressedSurface` | 样式自带 | 选项 1 |
| 幽灵 · 按下或选中文字色 | `variant.ghost.pressedInk` | 样式自带 | 选项 2 |
| 幽灵 · 按下或选中边框色 | `variant.ghost.pressedLine` | 样式自带 | 选项 4 |

### 幽灵 · 禁用与加载

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 幽灵 · 禁用底色 | `variant.ghost.disabledSurface` | 样式自带 | 选项 1 |
| 幽灵 · 禁用文字色 | `variant.ghost.disabledInk` | 样式自带 | 选项 2 |
| 幽灵 · 禁用边框色 | `variant.ghost.disabledLine` | 样式自带 | 选项 4 |
| 幽灵 · 加载底色 | `variant.ghost.loadingSurface` | 样式自带 | 选项 1 |
| 幽灵 · 加载文字色 | `variant.ghost.loadingInk` | 样式自带 | 选项 2 |
| 幽灵 · 加载边框色 | `variant.ghost.loadingLine` | 样式自带 | 选项 4 |

### 危险 · 外观

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 危险 · 常态底色 | `variant.destructive.baseSurface` | 样式自带 | 选项 1 |
| 危险 · 常态文字色 | `variant.destructive.baseInk` | 样式自带 | 选项 2 |
| 危险 · 常态边框色 | `variant.destructive.baseLine` | 样式自带 | 选项 4 |
| 危险 · 阴影 | `variant.destructive.shadow` | 样式自带 | 样式自带、无阴影、轻微、标准、悬浮、弹窗 |
| 危险 · 文字装饰 | `variant.destructive.decoration` | 样式自带 | 样式自带、无、下划线 |

### 危险 · 悬停与按下

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 危险 · 悬停底色 | `variant.destructive.hoverSurface` | 样式自带 | 选项 1 |
| 危险 · 悬停文字色 | `variant.destructive.hoverInk` | 样式自带 | 选项 2 |
| 危险 · 悬停边框色 | `variant.destructive.hoverLine` | 样式自带 | 选项 4 |
| 危险 · 按下或选中底色 | `variant.destructive.pressedSurface` | 样式自带 | 选项 1 |
| 危险 · 按下或选中文字色 | `variant.destructive.pressedInk` | 样式自带 | 选项 2 |
| 危险 · 按下或选中边框色 | `variant.destructive.pressedLine` | 样式自带 | 选项 4 |

### 危险 · 禁用与加载

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 危险 · 禁用底色 | `variant.destructive.disabledSurface` | 样式自带 | 选项 1 |
| 危险 · 禁用文字色 | `variant.destructive.disabledInk` | 样式自带 | 选项 2 |
| 危险 · 禁用边框色 | `variant.destructive.disabledLine` | 样式自带 | 选项 4 |
| 危险 · 加载底色 | `variant.destructive.loadingSurface` | 样式自带 | 选项 1 |
| 危险 · 加载文字色 | `variant.destructive.loadingInk` | 样式自带 | 选项 2 |
| 危险 · 加载边框色 | `variant.destructive.loadingLine` | 样式自带 | 选项 4 |

### 链接 · 外观

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 链接 · 常态底色 | `variant.link.baseSurface` | 样式自带 | 选项 1 |
| 链接 · 常态文字色 | `variant.link.baseInk` | 样式自带 | 选项 2 |
| 链接 · 常态边框色 | `variant.link.baseLine` | 样式自带 | 选项 4 |
| 链接 · 阴影 | `variant.link.shadow` | 样式自带 | 样式自带、无阴影、轻微、标准、悬浮、弹窗 |
| 链接 · 文字装饰 | `variant.link.decoration` | 样式自带 | 样式自带、无、下划线 |

### 链接 · 悬停与按下

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 链接 · 悬停底色 | `variant.link.hoverSurface` | 样式自带 | 选项 1 |
| 链接 · 悬停文字色 | `variant.link.hoverInk` | 样式自带 | 选项 2 |
| 链接 · 悬停边框色 | `variant.link.hoverLine` | 样式自带 | 选项 4 |
| 链接 · 按下或选中底色 | `variant.link.pressedSurface` | 样式自带 | 选项 1 |
| 链接 · 按下或选中文字色 | `variant.link.pressedInk` | 样式自带 | 选项 2 |
| 链接 · 按下或选中边框色 | `variant.link.pressedLine` | 样式自带 | 选项 4 |

### 链接 · 禁用与加载

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 链接 · 禁用底色 | `variant.link.disabledSurface` | 样式自带 | 选项 1 |
| 链接 · 禁用文字色 | `variant.link.disabledInk` | 样式自带 | 选项 2 |
| 链接 · 禁用边框色 | `variant.link.disabledLine` | 样式自带 | 选项 4 |
| 链接 · 加载底色 | `variant.link.loadingSurface` | 样式自带 | 选项 1 |
| 链接 · 加载文字色 | `variant.link.loadingInk` | 样式自带 | 选项 2 |
| 链接 · 加载边框色 | `variant.link.loadingLine` | 样式自带 | 选项 4 |

## Edge Aura

共 58 项。

### 流光效果

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 流光色板 | `palette` | Valar | Valar、Opal、Aurora、Sunset、Ocean、Sakura、Ember、Ultraviolet、自定义 · 主题色标 |
| 光带宽度（px） | `band` | 76 | 8 / 160 / 1 |
| 柔和度（%） | `pastel` | 35 | 0 / 100 / 1 |
| 静置周期（s） | `idle` | 8 | 0.5 / 40 / 0.5 |
| 输入周期（s） | `typing` | 3 | 0.5 / 20 / 0.5 |

### 轮廓与边缘

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 边缘内缩（px） | `inset` | 3 | 0 / 30 / 1 · 联动 |
| 转角半径（px） | `cornerRadius` | 11 | 0 / 44 / 1 |
| 填满转角 | `cornerFill` | 关闭 | 关闭、开启 |
| 顶部渐隐距离（px） | `topEdgeFade` | 0 | 0 / 180 / 1 |
| 顶角渐隐半径（px） | `topCornerFade` | 0 | 0 / 220 / 1 |

### 光芯与光晕

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 光芯宽度（px） | `coreSigmaBase` | 1.6 | 0.2 / 6 / 0.05 |
| 光芯宽度变化（px） | `coreSigmaVar` | 0.6 | 0 / 4 / 0.05 · 联动 |
| 内侧柔化倍率 | `innerSoftBase` | 1.25 | 0.1 / 6 / 0.05 |
| 柔化变化 | `innerSoftVar` | 0.45 | 0 / 4 / 0.05 |
| 内侧扩散上限（px） | `innerSigmaMax` | 17 | 1 / 50 / 1 |
| 光环不透明度（%） | `ringAlpha` | 90 | 0 / 100 / 1 |
| 光芯提亮 | `whitenMode` | 跟随明暗 | 跟随明暗、自定义 |
| 提亮比例（%） | `coreWhiten` | 20 | 0 / 100 / 1 · `whitenMode=manual` |

### 主题色标

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 起止颜色 | `stop0` | 主色 | 选项 10 · `palette=theme` |
| 第二色标 | `stop1` | 图表 1 | 选项 10 · `palette=theme` |
| 第二色标位置（%） | `stop1At` | 25 | 1 / 33 / 1 · `palette=theme` |
| 第三色标 | `stop2` | 图表 3 | 选项 10 · `palette=theme` |
| 第三色标位置（%） | `stop2At` | 50 | 34 / 66 / 1 · `palette=theme` |
| 第四色标 | `stop3` | 图表 5 | 选项 10 · `palette=theme` |
| 第四色标位置（%） | `stop3At` | 75 | 67 / 99 / 1 · `palette=theme` |

### 配色与合成

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 背景补偿 | `background` | 跟随明暗 | 跟随明暗、浅色、深色 |
| 色彩插值 | `interpolation` | sRGB | sRGB、Oklab |
| 混合方式 | `blendMode` | 正常 | 正常、滤色、叠加增亮 |
| 亮度均衡 | `normalize` | 跟随明暗 | 跟随明暗、自定义、关闭 |
| 目标亮度（%） | `normalizeTarget` | 27 | 1 / 100 / 1 · `normalize=manual` |
| 深色亮度曲线 | `darkAlphaGamma` | 0.55 | 0.05 / 1 / 0.05 |
| 深色色度 | `darkChroma` | 1.25 | 0 / 3 / 0.05 |

### 流动高光

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 流动高光 | `highlight` | 关闭 | 关闭、开启 |
| 高光弧宽（°） | `highlightArc` | 80 | 1 / 360 / 1 · `highlight=on` |
| 扫光周期（s） | `highlightPeriod` | 6 | 0.5 / 30 / 0.1 · `highlight=on` |
| 最低亮度（%） | `highlightMin` | 35 | 0 / 100 / 1 · `highlight=on` |

### 旋转与入场

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 色相漂移幅度（°） | `hueDriftDeg` | 10 | 0 / 180 / 1 |
| 色相漂移周期（s） | `hueDriftPeriodS` | 12 | 0.5 / 45 / 0.5 |
| 入场时长（s） | `kindleDurS` | 0.85 | 0.1 / 5 / 0.05 |
| 入场波前柔化（px） | `kindleSoftPx` | 90 | 1 / 300 / 1 |
| 入场起点 | `originMode` | 不自动入场 | 不自动入场、指定坐标 |
| 起点横坐标（px） | `originX` | 0 | 0 / 2048 / 1 · `originMode=fixed` |
| 起点纵坐标（px） | `originY` | 0 | 0 / 1536 / 1 · `originMode=fixed` |

### 能量与衰减

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 能量上限 | `energyCap` | 1.5 | 0.1 / 4 / 0.05 |
| 整体衰减 | `decay` | 1.1 | 0.1 / 8 / 0.1 |
| 按键衰减 | `keyDecay` | 1.9 | 0.1 / 8 / 0.1 |
| 保存脉冲强度 | `savedPulseEnergy` | 0.45 | 0 / 3 / 0.05 |

### 点按与键盘

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 点按强度 | `tapEnergy` | 0.8 | 0 / 3 / 0.05 |
| 点按扩散半径（px） | `tapSigma` | 110 | 1 / 350 / 1 |
| 按键强度 | `keyEnergy` | 0.9 | 0 / 3 / 0.05 |
| 按键扩散半径（px） | `keySigma` | 90 | 1 / 350 / 1 |
| 键盘起点（%） | `keyXMin` | 8 | 0 / 40 / 1 |
| 键盘跨度（%） | `keyXSpan` | 84 | 10 / 100 / 1 · 联动 |

### 画布与性能

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 覆盖范围 | `mode` | 容器 | 容器、整个视口 |
| 空闲限帧 | `throttle` | 开启 | 关闭、开启 |
| 空闲帧率（fps） | `fps` | 20 | 1 / 60 / 1 · `throttle=on` |
| 噪声相位 | `seedMode` | 随机 | 随机、固定 |
| 随机种子 | `seed` | 42 | 0 / 9999 / 1 · `seedMode=fixed` |

## Issue Composer

共 98 项。传入组件的 CSS 属性以 `--issue-composer-` 开头，字段名改为小写连字符格式。

### 弹窗布局

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 编辑区留白（px） | `padding` | 19 | 12 / 32 / 1 |
| 标题与描述间距（px） | `editorGap` | 6 | 0 / 16 / 1 |
| 属性按钮间距（px） | `optionsGap` | 6 | 4 / 16 / 1 |
| 收起时最大宽度（px） | `width` | 750 | 420 / 820 / 10 |
| 圆角档位 | `radius` | 样式自带 | 样式自带、md · 0.8 × 基数、lg · 1 × 基数、xl · 1.4 × 基数、2xl · 1.8 × 基数、3xl · 2.2 × 基数、4xl · 2.6 × 基数 |

### 窗体与展开

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 收起时内容高度（px） | `height` | 262 | 220 / 540 / 2 · 联动 |
| 收起时顶部距离（svh） | `offset` | 13 | 2 / 25 / 1 |
| 展开时最大宽度（px） | `expandedWidth` | 820 | 820 / 1280 / 10 |
| 展开时最大内容高度（px） | `expandedHeight` | 800 | 540 / 1200 / 10 |
| 展开时视口占比（svh） | `expandedRatio` | 88 | 62 / 96 / 1 |
| 展开时顶部距离（svh） | `expandedOffset` | 6 | 1 / 15 / 1 |
| 窗口侧边距（px） | `gutter` | 12 | 8 / 28 / 1 |

### 外观与遮罩

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 窗体底色 | `surface` | 样式自带 | 选项 1 |
| 窗体阴影 | `shadow` | 样式自带 | 样式自带、无阴影、轻微、标准、悬浮、弹窗 |
| 窗体边框色 | `border` | 样式自带 | 选项 4 |
| 窗体边框宽度 | `borderWidth` | 样式自带 | 选项 3 |
| 浅色遮罩浓度（%） | `lightDim` | 25 | 0 / 85 / 1 |
| 深色遮罩浓度（%） | `darkDim` | 40 | 0 / 85 / 1 |
| 遮罩模糊（px） | `blur` | 0 | 0 / 24 / 1 |

### 标题栏

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 标题栏高度（px） | `headerHeight` | 56 | 40 / 84 / 1 |
| 路径间距（px） | `headerGap` | 8 | 2 / 20 / 1 |
| 标题栏尾部留白（px） | `headerEnd` | 10 | 4 / 32 / 1 |
| 工具间距（px） | `toolGap` | 0 | 0 / 16 / 1 |
| 工具按钮大小（px） | `toolSize` | 32 | 24 / 36 / 1 |
| 工具图标大小（px） | `toolIcon` | 16 | 12 / 20 / 1 |
| 标题栏底色 | `headerBg` | 样式自带 | 选项 1 |
| 标题栏文字色 | `headerColor` | 样式自带 | 选项 2 |
| 标题栏字号 | `headerSize` | 样式自带 | 选项 6 |
| 工作区标签底色 | `workspaceBg` | 样式自带 | 选项 1 |
| 工作区标签文字色 | `workspaceColor` | 样式自带 | 选项 2 |
| 工作区标签圆角 | `workspaceRadius` | 样式自带 | 样式自带、小、中、大、特大、胶囊 |

### 问题标题

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 标题字号 | `titleSize` | 样式自带 | 选项 6 |
| 标题字重 | `titleWeight` | 样式自带 | 选项 7 |
| 标题行高 | `titleLeading` | 样式自带 | 选项 8 |
| 标题字距 | `titleTracking` | 样式自带 | 样式自带、紧凑、常规、宽松 |
| 标题文字色 | `titleColor` | 样式自带 | 选项 2 |
| 标题最小高度（px） | `titleHeight` | 24 | 20 / 52 / 1 |
| 编辑区顶部留白（px） | `editorTop` | 6 | 0 / 24 / 1 |

### 描述与校验

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 描述字号 | `descriptionSize` | 样式自带 | 选项 6 |
| 描述字重 | `descriptionWeight` | 样式自带 | 选项 7 |
| 描述行高 | `descriptionLeading` | 样式自带 | 选项 8 |
| 描述字距 | `descriptionTracking` | 样式自带 | 样式自带、紧凑、常规、宽松 |
| 描述文字色 | `descriptionColor` | 样式自带 | 选项 2 |
| 描述顶部留白（px） | `descriptionTop` | 6 | 0 / 24 / 1 |
| 描述底部留白（px） | `descriptionBottom` | 12 | 0 / 32 / 1 |
| 描述最小高度（px） | `descriptionMin` | 44 | 36 / 208 / 2 |
| 占位文字色 | `placeholder` | 样式自带 | 选项 2 |
| 错误文字色 | `errorColor` | 样式自带 | 选项 9 |
| 键盘聚焦色 | `focusColor` | 样式自带 | 选项 9 |

### 属性按钮

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 属性区水平留白（px） | `optionsX` | 12 | 6 / 32 / 1 |
| 属性区顶部留白（px） | `optionsTop` | 6 | 0 / 24 / 1 |
| 属性区底部留白（px） | `optionsBottom` | 8 | 0 / 24 / 1 |
| 属性区对齐 | `optionsAlign` | 样式自带 | 样式自带、左对齐、居中、右对齐、两端对齐 |
| 属性按钮高度（px） | `chipHeight` | 24 | 22 / 40 / 1 |
| 属性图文间距（px） | `chipGap` | 6 | 2 / 16 / 1 |
| 属性按钮起始留白（px） | `chipStart` | 6 | 2 / 18 / 1 |
| 属性按钮末尾留白（px） | `chipEnd` | 8 | 2 / 18 / 1 |
| 属性图标大小（px） | `chipIcon` | 14 | 10 / 18 / 1 |
| 属性字号 | `chipSize` | 样式自带 | 选项 6 |
| 属性文字色 | `chipColor` | 样式自带 | 选项 2 |
| 属性底色 | `chipBg` | 样式自带 | 选项 1 |
| 属性悬停与展开底色 | `chipHover` | 样式自带 | 选项 1 |
| 属性边框色 | `chipBorder` | 样式自带 | 选项 4 |
| 属性圆角 | `chipRadius` | 样式自带 | 样式自带、小、中、大、特大、胶囊 |

### 状态与优先级菜单

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 菜单宽度（px） | `menuWidth` | 204 | 180 / 340 / 1 |
| 选项区最大高度（px） | `menuHeight` | 192 | 100 / 360 / 4 |
| 菜单内边距（px） | `menuPadding` | 4 | 2 / 16 / 1 |
| 菜单行最小高度（px） | `rowHeight` | 32 | 26 / 52 / 1 |
| 菜单图文间距（px） | `rowGap` | 8 | 2 / 18 / 1 |
| 菜单行圆角 | `rowRadius` | 样式自带 | 样式自带、小、中、大、特大、胶囊 |
| 菜单行字号 | `rowSize` | 样式自带 | 选项 6 |
| 菜单底色 | `menuSurface` | 样式自带 | 选项 1 |

### 附件

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 附件区最大高度（px） | `filesHeight` | 64 | 36 / 164 / 2 |
| 附件间距（px） | `filesGap` | 4 | 2 / 16 / 1 |
| 附件高度（px） | `fileHeight` | 24 | 22 / 40 / 1 |
| 附件水平留白（px） | `filePadding` | 8 | 2 / 20 / 1 |
| 附件底色 | `fileBg` | 样式自带 | 选项 1 |
| 附件圆角 | `fileRadius` | 样式自带 | 样式自带、小、中、大、特大、胶囊 |

### 底部操作栏

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 操作栏最小高度（px） | `footerHeight` | 56 | 42 / 88 / 1 |
| 操作栏起始留白（px） | `footerStart` | 12 | 4 / 32 / 1 |
| 操作栏末尾留白（px） | `footerEnd` | 15 | 4 / 32 / 1 |
| 开关与创建按钮间距（px） | `actionGap` | 12 | 4 / 24 / 1 |
| 开关与文字间距（px） | `switchGap` | 6 | 2 / 16 / 1 |
| 操作栏底色 | `footerBg` | 样式自带 | 选项 1 |
| 操作栏分隔线 | `footerRule` | 样式自带 | 选项 3 |
| 操作栏分隔线颜色 | `footerLine` | 样式自带 | 选项 4 |
| 继续创建文字色 | `switchLabel` | 样式自带 | 选项 2 |

### 创建按钮

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 创建按钮高度（px） | `submitHeight` | 28 | 24 / 40 / 1 |
| 创建按钮水平留白（px） | `submitPadding` | 10 | 6 / 22 / 1 |
| 创建按钮底色 | `submitBg` | 样式自带 | 选项 1 |
| 创建按钮悬停底色 | `submitHover` | 样式自带 | 选项 1 |
| 创建按钮文字色 | `submitColor` | 样式自带 | 选项 2 |
| 创建按钮字号 | `submitSize` | 样式自带 | 选项 6 |
| 创建按钮字重 | `submitWeight` | 样式自带 | 选项 7 |

### 过渡动效

| 参数 | 字段 | 初始值 | 范围或选项及显示条件 |
| --- | --- | --- | --- |
| 开合时长 | `openDuration` | 样式自带 | 样式自带、无过渡、快速、交互、常规、慢速 |
| 宽度变化时长 | `widthDuration` | 样式自带 | 样式自带、无过渡、快速、交互、常规、慢速 |
| 展开与收起时长 | `expandDuration` | 样式自带 | 样式自带、无过渡、快速、交互、常规、慢速 |
| 展开与收起曲线 | `easing` | 样式自带 | 样式自带、标准、进入、退出 |
