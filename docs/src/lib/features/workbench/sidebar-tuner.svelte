<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import ComponentTuner from "./component-tuner.svelte";
	import TunerFrame from "./tuner-frame.svelte";
	import { SIDEBAR_SPEC, type SidebarValues } from "./sidebar-tuning.js";
	import type { TunerCanvasState } from "./tuner.js";

	let widths = $state({ current: 0, before: 0 });
</script>

{#snippet canvas(pane: "current" | "before", state: TunerCanvasState<SidebarValues>)}
	<div class="w-full min-w-0 space-y-3">
		<label class="flex flex-wrap items-center gap-2 text-xs">
			{wb("预览窗口", "Preview viewport")}
			<select
				aria-label="{pane === 'current' ? wb('草稿', 'Draft') : wb('对照', 'Baseline')}{wb(
					'侧栏预览窗口',
					' sidebar viewport',
				)}"
				bind:value={widths[pane]}
				class="rounded-md border bg-background p-2"
			>
				<option value={0}>{wb("适应画布", "Fit canvas")}</option>
				<option value={390}>{wb("390px · 窄屏", "390px · Narrow")}</option>
				<option value={767}>{wb("767px · 移动边界", "767px · Mobile breakpoint")}</option>
				<option value={768}>{wb("768px · 桌面边界", "768px · Desktop breakpoint")}</option>
				<option value={1024}>{wb("1024px · 桌面", "1024px · Desktop")}</option>
			</select>
		</label>
		<p class="text-xs text-muted-foreground">
			{wb(
				"每侧是独立应用窗口，宽窗口可在画布内横向滚动。预览不写入侧栏 cookie；几何与明暗调整保留展开状态。",
				"Each pane is an independent viewport. Wide viewports scroll horizontally inside the canvas. No sidebar cookie is written, and changing geometry or theme preserves the expanded state.",
			)}
		</p>
		<TunerFrame component="sidebar" {state} width={widths[pane]} />
	</div>
{/snippet}

<ComponentTuner spec={SIDEBAR_SPEC} {canvas}>
	{#snippet children(state)}
		<TunerFrame component="sidebar" {state} />
	{/snippet}
</ComponentTuner>
