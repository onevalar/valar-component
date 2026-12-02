<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { FIELD_SPEC } from "./field-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	type Pane = "current" | "before";
	const initial = () => ({ name: "", email: "not-an-email", checked: false, invalid: true });
	let states = $state({ current: initial(), before: initial() });
</script>

{#snippet canvas(pane: Pane)}
	<div class="grid min-w-0 gap-6 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"字段只负责布局；下方错误开关是演示状态，不是校验规则。标签可点击，输入与勾选在两侧独立保存，不发送请求。 间距跟随全局 --spacing 缩放；直接嵌套字段组保留样式自带的 16 基准 px 间距。",
				"Fields control layout only. The error toggle previews a state, not a validation rule. Labels are clickable, and each pane keeps its own input and checkbox state. Spacing follows --spacing; directly nested field groups keep their 16px base gap.",
			)}
		</p>
		<form
			aria-label={workbenchChinese()
				? `${pane === "current" ? "草稿" : "对照"}字段示例`
				: `${pane === "current" ? "Draft" : "Baseline"} field examples`}
			onsubmit={(event) => event.preventDefault()}
			onreset={() => (states[pane] = initial())}
		>
			<Field.Set>
				<Field.Legend>{wb("联系方式", "Contact details")}</Field.Legend>
				<Field.Group>
					<Field.Field>
						<Field.Label for={`${id}-${pane}-name`}
							>{wb("联系人姓名（必填）", "Contact name (required)")}</Field.Label
						>
						<Input
							id={`${id}-${pane}-name`}
							name="name"
							required
							bind:value={states[pane].name}
							aria-describedby={`${id}-${pane}-name-description`}
						/>
						<Field.Description id={`${id}-${pane}-name-description`}
							>{wb(
								"填写真实姓名，便于我们称呼你。",
								"Enter your full name so we know how to address you.",
							)}</Field.Description
						>
					</Field.Field>
					<Field.Field data-invalid={states[pane].invalid}>
						<Field.Label for={`${id}-${pane}-email`}>{wb("电子邮箱", "Email address")}</Field.Label>
						<Input
							id={`${id}-${pane}-email`}
							name="email"
							type="email"
							bind:value={states[pane].email}
							aria-invalid={states[pane].invalid}
							aria-describedby={`${id}-${pane}-email-description${states[pane].invalid ? ` ${id}-${pane}-email-error` : ""}`}
						/>
						<Field.Description id={`${id}-${pane}-email-description`}
							>{wb(
								"仅用来展示说明与错误的组合布局。",
								"Shows how a description and error fit together.",
							)}</Field.Description
						>
						{#if states[pane].invalid}
							<Field.Error id={`${id}-${pane}-email-error`}
								>{wb(
									"邮箱格式有误，请填写完整的电子邮箱地址。",
									"Enter a complete email address.",
								)}</Field.Error
							>
						{/if}
					</Field.Field>
					<Field.Field orientation="horizontal">
						<Checkbox
							id={`${id}-${pane}-updates`}
							name="updates"
							bind:checked={states[pane].checked}
							aria-describedby={`${id}-${pane}-updates-description`}
						/>
						<Field.Content>
							<Field.Label for={`${id}-${pane}-updates`}
								>{wb(
									"接收产品更新，以及包含多行文字的版本变更和无障碍改进通知",
									"Receive product updates, including detailed release notes and accessibility improvements",
								)}</Field.Label
							>
							<Field.Description id={`${id}-${pane}-updates-description`}
								>{wb(
									"横向字段的内容区保留独立间距；不会修改复选框或标签本身。",
									"Horizontal fields keep their own content spacing without changing the checkbox or label.",
								)}</Field.Description
							>
						</Field.Content>
					</Field.Field>
					<Field.Group>
						<Field.Field data-disabled="true">
							<Field.Label for={`${id}-${pane}-disabled`}
								>{wb("组织名称（暂不可修改）", "Organization name (read-only)")}</Field.Label
							>
							<Input id={`${id}-${pane}-disabled`} value="Valar" disabled />
						</Field.Field>
						<Field.Field orientation="horizontal" data-disabled="true">
							<Checkbox id={`${id}-${pane}-disabled-check`} checked disabled />
							<Field.Label for={`${id}-${pane}-disabled-check`}
								>{wb("组织通知（已禁用）", "Organization notifications (disabled)")}</Field.Label
							>
						</Field.Field>
					</Field.Group>
				</Field.Group>
			</Field.Set>
			<div class="mt-6 flex flex-wrap gap-2">
				<Button
					type="button"
					variant="outline"
					onclick={() => (states[pane].invalid = !states[pane].invalid)}
					>{wb("切换错误示例", "Toggle error example")}</Button
				>
				<Button type="reset" variant="outline">{wb("重置字段示例", "Reset field example")}</Button>
			</div>
		</form>
	</div>
{/snippet}

<ComponentTuner spec={FIELD_SPEC} {canvas}>{@render children()}</ComponentTuner>
