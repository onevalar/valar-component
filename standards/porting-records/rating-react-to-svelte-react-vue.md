# 评分 · React → Svelte / React / Vue

## 来源与合同

Iconiq `236a851dd5ebb4c3a079d81c4646e19ab57d7574` 的 `rating.tsx`，React 19.2.7，Edwin Vakayil MIT，许可随评分工具分发。目标为 Svelte 5.57.2 runes、React 19.2.3 hooks、Vue 3.5.45 setup。未确认 Linear 的同类反馈表单，采用 Valar 前景色、20 px 星形、28 px 按钮和内描边，保留原图形，省去弹簧与自定义子节点。普通开关组没有连续填星、悬停预览和数字直选四项组合，因此使用原生按钮组成单选组。

`defaultValue` 默认 0，`max` 默认 5，限制为 1–100。Svelte `bind:value`、React `value/onValueChange`、Vue `v-model` 和 `valueChange`。悬停不改提交值，再点或 0 清空；方向键、Home、End 导航。组名含当前值与满分，单星报目标值。`name` 对应隐藏字段，`readOnly` 仍提交，`disabled` 排除。表单重置恢复挂载时的初值。整数评分不涉及输入法。

## 验证与结论 · 2026-12-14

Chromium 159 三端真实反馈表单：悬停第五颗星，五颗高亮但 FormData 仍为 3；点击保存显示 5；按 0 清空，按 5 聚焦末星，再点清零提交 0，重置恢复 3。只读项始终提交 4，禁用项不提交，十颗不可编辑星均禁用。浅色 360 px 与深色 RTL 280 px 下按钮宽 28 px，无整页溢出。原版与 Svelte 分栏初值均为 3/5。

三包、预览类型检查及六项浏览器回归通过。[对照页、安装与测试命令](number-display-react-to-svelte-react-vue.md#验证与复现--2026-12-14)共用。**部分验收**：非受控重置、实际读屏、真机触摸、SSR 水合、Safari、Firefox、独立安装后运行、全站和旧页截图待验。未开放目录、导航及搜索。
