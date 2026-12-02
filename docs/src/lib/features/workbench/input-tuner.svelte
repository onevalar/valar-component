<script lang="ts">
	import { sizeLabel, wb } from "$lib/features/workbench/copy.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { BUTTON_SIZES } from "./button-tuning.js";
	import { INPUT_SPEC } from "./input-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
</script>

{#snippet probe()}
	{#each BUTTON_SIZES as size (size.id)}
		<Button variant="outline" size={size.id} data-probe-button={size.id}
			>{sizeLabel(size.label)}</Button
		>
	{/each}
	<Input value="probe" />
{/snippet}

{#snippet canvas(pane: "current" | "before")}
	<div class="grid gap-6 p-4 md:p-6">
		<Field.Field class="max-w-sm">
			<Field.Label for={`input-preview-email-${pane}`}>{wb("邮箱", "Email")}</Field.Label>
			<Input id={`input-preview-email-${pane}`} type="email" placeholder="name@example.com" />
			<Field.Description
				>{wb(
					"用于接收通知，不会公开。",
					"Used for notifications and never displayed publicly.",
				)}</Field.Description
			>
		</Field.Field>
		<div class="grid max-w-2xl gap-3 sm:grid-cols-2">
			<Input
				aria-label={wb("占位文字", "Placeholder")}
				placeholder={wb("占位文字", "Placeholder")}
			/>
			<Input aria-label={wb("已填写", "Filled")} value={wb("林夕", "Xi Lin")} />
			<Input aria-label={wb("禁用", "Disabled")} value={wb("不可编辑", "Not editable")} disabled />
			<Input
				aria-label={wb("错误", "Error")}
				value={wb("格式不正确", "Invalid format")}
				aria-invalid="true"
			/>
		</div>
		<div class="grid gap-2">
			<span class="text-xs text-muted-foreground"
				>{wb("与 Button 默认尺寸并排", "Beside a default-size Button")}</span
			>
			<div class="flex max-w-sm items-center gap-2" data-input-row>
				<Input
					aria-label={wb("搜索", "Search")}
					placeholder={wb("搜索组件", "Search components")}
				/>
				<Button>{wb("搜索", "Search")}</Button>
			</div>
		</div>
	</div>
{/snippet}

<ComponentTuner spec={INPUT_SPEC} {canvas} {probe}>{@render children()}</ComponentTuner>
