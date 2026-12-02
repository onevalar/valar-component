<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { TEXTAREA_SPEC } from "./textarea-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
</script>

{#snippet probe()}
	<Textarea value="probe" />
{/snippet}

{#snippet canvas(pane: "current" | "before")}
	<div class="grid gap-6 p-4 md:p-6">
		<Field.Group class="max-w-md">
			<Field.Field>
				<Field.Label for={`textarea-preview-title-${pane}`}>{wb("标题", "Caption")}</Field.Label>
				<Input id={`textarea-preview-title-${pane}`} value={wb("周报", "Weekly report")} />
			</Field.Field>
			<Field.Field>
				<Field.Label for={`textarea-preview-body-${pane}`}>{wb("内容", "Content")}</Field.Label>
				<Textarea
					id={`textarea-preview-body-${pane}`}
					placeholder={wb("写下本周进展…", "Write this week’s progress…")}
					value={wb(
						"完成了表单组件的参数接入。\n下周计划：补充说明卡。",
						"Finished adding form component parameters.\nNext week: add an explanatory card.",
					)}
				/>
				<Field.Description
					>{wb(
						"高度随内容增长；与上方 Input 对照圆角和留白。",
						"Height grows with content. Compare radius and padding with the Input above.",
					)}</Field.Description
				>
			</Field.Field>
		</Field.Group>
		<div class="grid max-w-2xl gap-3 sm:grid-cols-3">
			<Textarea
				aria-label={wb("占位文字", "Placeholder")}
				placeholder={wb("占位文字", "Placeholder")}
			/>
			<Textarea
				aria-label={wb("禁用", "Disabled")}
				value={wb("不可编辑", "Not editable")}
				disabled
			/>
			<Textarea
				aria-label={wb("错误", "Error")}
				value={wb("内容过短", "Content too short")}
				aria-invalid="true"
			/>
		</div>
	</div>
{/snippet}

<ComponentTuner spec={TEXTAREA_SPEC} {canvas} {probe}>{@render children()}</ComponentTuner>
