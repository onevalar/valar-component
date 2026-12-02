<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { SLIDER_SPEC } from "./slider-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	let states = $state({
		current: {
			horizontalSingle: 37,
			horizontalRange: [23, 71],
			verticalSingle: 63,
			verticalRange: [18, 76],
			disabledRange: [27, 83],
			disabledVertical: 41,
		},
		before: {
			horizontalSingle: 37,
			horizontalRange: [23, 71],
			verticalSingle: 63,
			verticalRange: [18, 76],
			disabledRange: [27, 83],
			disabledVertical: 41,
		},
	});
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-6 p-4 md:p-6">
		<Field.Set class="min-w-0">
			<Field.Legend>{wb("横向滑块", "Horizontal slider")}</Field.Legend>
			<Field.Description>
				{wb(
					"拖动把手，或聚焦后按方向键、Home／End，体验真实单值与区间交互。",
					"Drag a thumb, or focus it and use arrow keys, Home, or End. Try a single value and a range.",
				)}
			</Field.Description>
			<Field.Group class="min-w-0 gap-5">
				<Field.Field class="min-w-0">
					<Field.Label id={`${id}-${pane}-horizontal-single`}
						>{wb("音量 · 单值", "Volume · Single value")}</Field.Label
					>
					<div class="min-w-0 px-5 py-5">
						<Slider
							type="single"
							min={0}
							max={100}
							step={1}
							bind:value={states[pane].horizontalSingle}
							aria-labelledby={`${id}-${pane}-horizontal-single`}
							thumbLabels={[wb("音量", "Volume")]}
						/>
					</div>
					<Field.Description
						>{wb("当前音量：", "Current volume: ")}{states[pane]
							.horizontalSingle}</Field.Description
					>
				</Field.Field>
				<Field.Field class="min-w-0">
					<Field.Label>{wb("亮度区间 · 双把手", "Brightness range · Two thumbs")}</Field.Label>
					<div class="min-w-0 px-5 py-5">
						<Slider
							type="multiple"
							min={0}
							max={100}
							step={1}
							bind:value={states[pane].horizontalRange}
							thumbLabels={[
								wb("亮度下限", "Minimum brightness"),
								wb("亮度上限", "Maximum brightness"),
							]}
						/>
					</div>
					<Field.Description
						>{wb("当前区间：", "Current range: ")}{states[pane].horizontalRange.join(
							" – ",
						)}</Field.Description
					>
				</Field.Field>
			</Field.Group>
		</Field.Set>

		<Field.Set class="min-w-0">
			<Field.Legend>{wb("纵向滑块", "Vertical slider")}</Field.Legend>
			<Field.Description
				>{wb(
					"方向仅为预览；纵向使用明确高度，独立于横向示例。",
					"Orientation is a preview setting. The vertical slider has an explicit height, independent of the horizontal example.",
				)}</Field.Description
			>
			<div class="grid min-w-0 grid-cols-2 gap-4">
				<Field.Field class="min-w-0">
					<Field.Label id={`${id}-${pane}-vertical-single`}
						>{wb("增益 · 单值", "Gain · Single value")}</Field.Label
					>
					<div class="flex h-60 min-w-0 justify-center px-5 py-6">
						<Slider
							type="single"
							orientation="vertical"
							min={0}
							max={100}
							step={1}
							bind:value={states[pane].verticalSingle}
							aria-labelledby={`${id}-${pane}-vertical-single`}
							thumbLabels={[wb("增益", "Gain")]}
						/>
					</div>
					<Field.Description
						>{wb("当前增益：", "Current gain: ")}{states[pane].verticalSingle}</Field.Description
					>
				</Field.Field>
				<Field.Field class="min-w-0">
					<Field.Label>{wb("频率区间 · 双把手", "Frequency range · Two thumbs")}</Field.Label>
					<div class="flex h-60 min-w-0 justify-center px-5 py-6">
						<Slider
							type="multiple"
							orientation="vertical"
							min={0}
							max={100}
							step={1}
							bind:value={states[pane].verticalRange}
							thumbLabels={[
								wb("频率下限", "Minimum frequency"),
								wb("频率上限", "Maximum frequency"),
							]}
						/>
					</div>
					<Field.Description
						>{wb("当前区间：", "Current range: ")}{states[pane].verticalRange.join(
							" – ",
						)}</Field.Description
					>
				</Field.Field>
			</div>
		</Field.Set>

		<Field.Set class="min-w-0">
			<Field.Legend>{wb("禁用状态", "Disabled state")}</Field.Legend>
			<Field.Description
				>{wb(
					"禁用后保持原有取值，不响应拖动与键盘。",
					"Disabled sliders retain their values and ignore pointer and keyboard adjustments.",
				)}</Field.Description
			>
			<Field.Group class="min-w-0">
				<Field.Field class="min-w-0" data-disabled>
					<Field.Label>{wb("禁用横向区间", "Disabled horizontal range")}</Field.Label>
					<div class="min-w-0 px-5 py-5">
						<Slider
							type="multiple"
							min={0}
							max={100}
							step={1}
							bind:value={states[pane].disabledRange}
							thumbLabels={[
								wb("禁用区间下限", "Disabled minimum"),
								wb("禁用区间上限", "Disabled maximum"),
							]}
							disabled
						/>
					</div>
					<Field.Description>{states[pane].disabledRange.join(" – ")}</Field.Description>
				</Field.Field>
				<Field.Field class="min-w-0" data-disabled>
					<Field.Label id={`${id}-${pane}-disabled-vertical`}
						>{wb("禁用纵向单值", "Disabled vertical slider")}</Field.Label
					>
					<div class="flex h-60 min-w-0 justify-center px-5 py-6">
						<Slider
							type="single"
							orientation="vertical"
							min={0}
							max={100}
							step={1}
							bind:value={states[pane].disabledVertical}
							aria-labelledby={`${id}-${pane}-disabled-vertical`}
							thumbLabels={[wb("禁用纵向数值", "Disabled vertical value")]}
							disabled
						/>
					</div>
					<Field.Description>{states[pane].disabledVertical}</Field.Description>
				</Field.Field>
			</Field.Group>
		</Field.Set>
	</div>
{/snippet}

<ComponentTuner spec={SLIDER_SPEC} {canvas}>{@render children()}</ComponentTuner>
