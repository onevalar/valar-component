# Number Field 设计规范

- 用于需要精确输入的数字（数量、金额、端口号），代替 `<Input type="number">`；有明确范围且适合拖动时用 Slider Field。
- 需要简洁无分割线的外观时，用 `controls="hover"`（悬停或聚焦时显示步进按钮，默认隐藏竖向分割线），按需搭配 `stepperIcon="arrows"`（左右方向箭头）或 `dividers={false}`。
- 在桌面表单行或参数面板中需要与普通输入框左对齐时，优先用 `layout="inline"`（数字靠左 + 右侧横向并排 24×24 px 按钮，更好点按）；横向空间极窄时用 `layout="stacked"`（右侧上下微调箭头）。两者均默认无分割线，可配合 `controls="hover"`。
- 高频调参遵循单一拖拽方向：用 `layout="scrub"` 提供右侧单一整体上下拖动手柄；配合 `prefix` 显示简短字母或符号前缀时，前缀仅作静态视觉标识（不叠加左右拖动，避免同一小组件上出现上下+左右双轴拖动造成困惑）。
- 数值过长超出输入框可视宽度时，非聚焦状态下输入框右侧自动应用渐隐遮罩；鼠标悬停及拖动调节过程中通过 Tooltip 实时展示完整数值。
- 设 `id` 并用 `Field.Label for={id}` 关联可见标签（检查规则 `valar/input-label`）。
- 按需设 `min`、`max`、`step`；超出范围或无法解析的输入会自动标为无效，不要再自己用颜色标错（检查规则 `valar/invalid-via-aria`）。
- 加减按钮名称（`decrementLabel`、`incrementLabel`）和 `invalidMessage` 默认是中文，其他语言的界面传对应文案；数字格式默认 `locale="zh-CN"`，其他语言的界面传对应 `locale`。
- 金额、百分比、单位用 `formatOptions`（`Intl.NumberFormatOptions`）格式化，不要把单位拼进值里；值始终是数字或 `undefined`（输入框为空）。
- 放在表单中提交时设 `name`，提交的是未格式化的数字。
