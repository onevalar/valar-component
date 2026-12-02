<script lang="ts">
	import { sizeLabel, wb } from "$lib/features/workbench/copy.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { BUTTON_SIZES } from "./button-tuning.js";
	import { NATIVE_SELECT_SIZES, NATIVE_SELECT_SPEC } from "./native-select-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	const examples = [
		{ id: "empty", label: wb("未选择", "None selected") },
		{ id: "selected", label: wb("已选择", "Selected") },
		{ id: "disabled", label: wb("禁用", "Disabled") },
		{ id: "invalid", label: wb("错误", "Error") },
	] as const;
	let values = $state({
		current: ["", "banana", "apple", "", "", "banana", "apple", ""],
		before: ["", "banana", "apple", "", "", "banana", "apple", ""],
	});
</script>

{#snippet probe()}
	{#each BUTTON_SIZES as size (size.id)}
		<Button variant="outline" size={size.id} data-probe-button={size.id}
			>{sizeLabel(size.label)}</Button
		>
	{/each}
{/snippet}

{#snippet options()}
	<NativeSelect.Option value="">{wb("请选择水果", "Choose a fruit")}</NativeSelect.Option>
	<NativeSelect.OptGroup label={wb("常见水果", "Common fruits")}>
		<NativeSelect.Option value="apple">{wb("苹果", "Apple")}</NativeSelect.Option>
		<NativeSelect.Option value="banana">{wb("香蕉", "Banana")}</NativeSelect.Option>
	</NativeSelect.OptGroup>
	<NativeSelect.OptGroup label={wb("时令水果", "Seasonal fruits")}>
		<NativeSelect.Option value="grapes">{wb("葡萄", "Grapes")}</NativeSelect.Option>
		<NativeSelect.Option value="peach" disabled
			>{wb("桃子（暂不可选）", "Peach (unavailable)")}</NativeSelect.Option
		>
	</NativeSelect.OptGroup>
{/snippet}

{#snippet canvas(pane: "current" | "before")}
	<div class="@container grid min-w-0 gap-6 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"点击标签聚焦，使用系统原生键盘选择。只调整闭合控件，不模拟或修改系统选项面板。",
				"Click the label to focus, then use the native keyboard controls. Only the closed control changes; the system option picker is not modified or simulated.",
			)}
		</p>
		{#each NATIVE_SELECT_SIZES as size, sizeIndex (size.id)}
			<Field.Set class="min-w-0">
				<Field.Legend>{sizeLabel(size.label)}{wb("尺寸", " size")}</Field.Legend>
				<div class="flex flex-wrap items-center gap-2">
					<Button variant="outline" size={size.id}
						>{wb("同档 Button ·", "Matching Button ·")} {sizeLabel(size.label)}</Button
					>
					<span class="text-xs text-muted-foreground"
						>{wb(
							"与 Button 同名尺寸的基线对照",
							"Baseline comparison with the same Button size",
						)}</span
					>
				</div>
				<div class="grid min-w-0 gap-5 @[28rem]:grid-cols-2">
					{#each examples as example, exampleIndex (example.id)}
						{@const fieldId = `${id}-${pane}-${size.id}-${example.id}`}
						<Field.Field
							class="min-w-0"
							data-disabled={example.id === "disabled" ? "" : undefined}
							data-invalid={example.id === "invalid" ? "" : undefined}
						>
							<Field.Label for={fieldId}
								>{sizeLabel(size.label)}{wb("尺寸 ·", " size ·")} {example.label}</Field.Label
							>
							<NativeSelect.Root
								id={fieldId}
								size={size.id}
								class="w-full min-w-0"
								bind:value={values[pane][sizeIndex * examples.length + exampleIndex]}
								disabled={example.id === "disabled"}
								aria-invalid={example.id === "invalid" ? "true" : undefined}
								aria-describedby={example.id === "invalid" ? `${fieldId}-error` : undefined}
							>
								{@render options()}
							</NativeSelect.Root>
							{#if example.id === "invalid"}
								<Field.Error id={`${fieldId}-error`}
									>{wb("请选择一种可用水果。", "Choose an available fruit.")}</Field.Error
								>
							{/if}
						</Field.Field>
					{/each}
				</div>
			</Field.Set>
		{/each}
	</div>
{/snippet}

<ComponentTuner spec={NATIVE_SELECT_SPEC} {canvas} {probe}>{@render children()}</ComponentTuner>
