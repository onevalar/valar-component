<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import { AspectRatio } from "$lib/registry/ui/aspect-ratio/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { ASPECT_RATIO_SPEC } from "./aspect-ratio-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	const ratios = [
		{ label: wb("16:9 横向", "16:9 landscape"), value: 16 / 9 },
		{ label: wb("1:1 方形", "1:1 square"), value: 1 },
		{ label: wb("3:4 纵向", "3:4 portrait"), value: 3 / 4 },
	];
	let states = $state({ current: { ratio: 0 }, before: { ratio: 0 } });
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-5 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"宽高比是使用处属性，下面的比例选择不保存。容器默认没有圆角或裁切；图片不自带圆角，便于观察显式编辑的边界。",
				"The ratio is set where the component is used and is not saved here. Neither the container nor the image has rounded corners by default; use the controls to see the effect of rounding and clipping.",
			)}
		</p>
		<div class="grid gap-2">
			<label for={`${id}-${pane}-ratio`} class="text-sm font-medium"
				>{wb("场景宽高比（不保存）", "Preview ratio (not saved)")}</label
			>
			<select
				id={`${id}-${pane}-ratio`}
				bind:value={states[pane].ratio}
				class="w-full min-w-0 rounded-md border bg-background p-2 text-sm"
			>
				{#each ratios as ratio, index (ratio.label)}<option value={index}>{ratio.label}</option
					>{/each}
			</select>
		</div>
		<div class="w-full max-w-sm min-w-0">
			<AspectRatio ratio={ratios[states[pane].ratio].value}>
				<img
					src="/favicon.svg"
					alt={wb(
						"Valar 标志，用于观察媒体容器的宽高比、圆角与裁切",
						"Valar logo showing the media container’s ratio, corners, and clipping",
					)}
					class="size-full bg-muted object-cover"
				/>
			</AspectRatio>
		</div>
		<p role="status" class="text-xs text-muted-foreground">
			{wb("当前画布比例：", "Canvas ratio: ")}{ratios[states[pane].ratio].label}{wb(
				"；不会写入版本或组件样式。",
				"; not saved to a version or component style.",
			)}
		</p>
	</div>
{/snippet}

<ComponentTuner spec={ASPECT_RATIO_SPEC} {canvas}>{@render children()}</ComponentTuner>
