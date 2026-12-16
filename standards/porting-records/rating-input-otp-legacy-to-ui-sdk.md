# 第 12 批：Rating、InputOTP（旧实现 → UI SDK beta.17）

## 1. 基本信息与范围

- 规范：[Valar 跨框架组件转换规范 1.0](../COMPONENT_PORTING.md)。日期：2026-12-16。状态：**部分验证（本地源码、单元测试与类型检查通过；独立消费者安装、真机与浏览器视觉回归待补）**。
- 来源：`docs/src/lib/registry/ui/rating/`（原手写 Svelte 5 实现，保留 `rating-utils.ts` 的 MIT 许可声明）与 `docs/src/lib/registry/ui/input-otp/`（原 Bits UI 2.20.0 `PinInput`）。
- 目标底层：`@ui-sdk/core@0.1.0-beta.17`、`@ui-sdk/svelte@0.1.0-beta.17`（Apache-2.0）。
- 环境：macOS、Node 24.22.2、Svelte 5.57、Vitest 4.1.11。不改变公开组件导入路径与视觉规范，不发布或部署。

## 2. 能力对照

| 组件 | 来源能力 | 目标实现（UI SDK） | 差异与说明 |
| --- | --- | --- | --- |
| `Rating` | 受控/非受控 `value`/`defaultValue`、`max`、点击已选星取消评分、`readOnly`/`disabled`、表单 `name` 提交与重置、悬停预览、键盘导航 | `@ui-sdk/svelte/rating`（`Rating` + `RatingItem`），`deselectable={true}` | SDK 以 `null` 表示未评分，Valar 层做 `0 ↔ null` 桥接，保持对外 `number` 合同不变；仅在非受控时传 `defaultValue` 避免双传警告。 |
| `InputOTP` | `maxlength`、`inputId`、`pattern`（含 Bits UI `REGEXP_ONLY_DIGITS` 等正则串）、`bind:value`、`onComplete`、`disabled`/`readOnly`、`aria-invalid`、分组与分隔符、`{#snippet children({ cells })}` | `@ui-sdk/svelte/otp-input`（`OTPInput`、`OTPInputGroup`、`OTPInputSlot`、`OTPInputSeparator`） | 通过 `render` snippet 保留 Valar `data-slot="input-otp-*"` 与 `data-active="true"/"false"` 选择器；内置全角数字转半角与粘贴清洗。**行为差异**：含非法字符的整段输入（如数字模式下一次输入 `12a3`）由 SDK 整段拒绝而非半粘贴，单字符过滤与既有示例保持正常。 |

## 3. 逐项验收矩阵

| 维度 | 适用性 | 结果与证据 |
| --- | --- | --- |
| 状态与数据 | 适用 | 通过：`docs/tests/ui-sdk-rating-otp.test.ts` 验证 Rating 点击设值/再点清空、disabled/readOnly 拦截；InputOTP 初始受控值、非受控输入与模式过滤。 |
| 表单语义 | 适用 | 部分验证：保留 `name`/`required`/`disabled`/`autoComplete="one-time-code"` 透传；原生 form reset 与提交未在真实浏览器复测。 |
| 键盘与焦点 | 适用 | 部分验证：底层由 `@ui-sdk/core` roving focus 与 `otpInput` 接管；真机/浏览器键盘完整矩阵待补。 |
| 无障碍 | 适用 | 部分验证：验证 `data-slot`、`data-readonly`、`aria-invalid` 透传；未做真实读屏验收。 |
| 输入法与国际化 | 适用 | 未验证：依赖 SDK `otp-input` 内置全角归一化，真机中文输入法与 RTL 待验。 |
| 触摸与指针 | 适用 | 未验证：需真机触控与软键盘 `inputmode="numeric"` 复验。 |
| 异步与生命周期 | 不适用 | 两个组件均为同步表单控件，无异步请求。 |
| SSR 与 hydration | 适用 | 未验证：需生产构建 SSR 复核。 |
| 弹层与布局 | 不适用 | 非弹层组件。 |
| 视觉与适配 | 适用 | 部分验证：保留全部 `cn-input-otp-*` 与 Rating 样式钩子，未改动 `style-valar.css`；浅深双主题浏览器截图待补。 |
| 性能与资源 | 适用 | 通过：无新增重型依赖，复用工作区既有 `@ui-sdk/*@0.1.0-beta.17`。 |
| 安全与隐私 | 不适用 | 无外部请求或 HTML 注入路径。 |
| 类型与依赖 | 适用 | 通过：`svelte-check --tsconfig ./tsconfig.json` 返回 **0 errors, 0 warnings**；已更新两个组件的 `meta.json` 依赖声明。 |
| 分发与集成 | 适用 | 未验证：尚未重建 registry 产物并在独立消费者工程试装。 |

## 4. 实际执行证据

- 单元测试：`cd docs && ./node_modules/.bin/vitest run tests/ui-sdk-rating-otp.test.ts` → **6/6 passed**（0 warnings）。
- 全站类型检查：`cd docs && ./node_modules/.bin/svelte-check --tsconfig ./tsconfig.json` → **0 errors, 0 warnings**。

## 5. 后续事项

- 在恢复 `pnpm` 环境后重建 registry 并在独立消费者工程验证 `rating` 与 `input-otp` 安装；
- 按[UI SDK 统一化追踪台账](../UI_SDK_ALIGNMENT.md)继续推进第 13 批（`slider`、`toggle-group`、`field`、`file-tree`）。
