<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import { tick, type Snippet } from "svelte";
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { DRAWER_SPEC } from "./drawer-tuning.js";

	let { children }: { children: Snippet } = $props();
	let open = $state({ current: true, before: true });
	let containers = $state<{ current?: HTMLDivElement; before?: HTMLDivElement }>({});
	let direction = $state<"bottom" | "top" | "left" | "right">("bottom");
	const DIRECTIONS = [
		["bottom", wb("底部", "Bottom")],
		["top", wb("顶部", "Top")],
		["left", wb("左侧", "Left")],
		["right", wb("右侧", "Right")],
	] as const;

	async function replay(pane: "current" | "before") {
		open[pane] = false;
		await tick();
		// Vaul's enter/exit and runtime cleanup share a fixed 500ms duration.
		await new Promise((resolve) => setTimeout(resolve, 620));
		open[pane] = true;
	}
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="flex flex-wrap items-center justify-end gap-2 border-b px-4 py-2">
		<ToggleGroup.Root
			type="single"
			variant="outline"
			size="sm"
			value={direction}
			onValueChange={(value) => value && (direction = value as typeof direction)}
			aria-label={wb("抽屉方向", "Drawer direction")}
		>
			{#each DIRECTIONS as [value, label] (value)}
				<ToggleGroup.Item {value}>{label}</ToggleGroup.Item>
			{/each}
		</ToggleGroup.Root>
		<Button size="sm" variant="outline" onclick={() => replay(pane)}
			>{wb("重播进入与退出", "Replay enter and exit")}</Button
		>
	</div>
	<p class="px-4 py-2 text-xs text-muted-foreground">
		{wb(
			"可拖拽面板关闭；重播可再次打开。方向仅用于预览。",
			"Drag the panel to close it. Replay to reopen. Direction is a preview setting only.",
		)}
	</p>
	<div class="drawer-canvas" bind:this={containers[pane]}>
		{#key direction}
			<Drawer.Root
				bind:open={open[pane]}
				{direction}
				container={containers[pane]}
				shouldScaleBackground={false}
				noBodyStyles
				disablePreventScroll={false}
				repositionInputs={false}
			>
				<Drawer.Content
					portalProps={{ disabled: true }}
					trapFocus={false}
					interactOutsideBehavior="ignore"
					escapeKeydownBehavior="defer-otherwise-ignore"
					onOpenAutoFocus={(event) => event.preventDefault()}
					onCloseAutoFocus={(event) => event.preventDefault()}
				>
					<Drawer.Header>
						<Drawer.Title>{wb("配送时间", "Delivery time")}</Drawer.Title>
						<Drawer.Description
							>{wb(
								"选择适合你的时段。这是 Drawer 的实时预览。",
								"Choose a delivery window. This is a live drawer preview.",
							)}</Drawer.Description
						>
					</Drawer.Header>
					<div class="px-4 py-2 text-sm">
						{wb("今天 18:00–20:00 · 配送到家", "Today, 18:00–20:00 · Home delivery")}
					</div>
					<Drawer.Footer>
						<Button>{wb("确认时段", "Confirm time")}</Button>
						<Drawer.Close class="text-sm underline underline-offset-4"
							>{wb("取消", "Cancel")}</Drawer.Close
						>
					</Drawer.Footer>
				</Drawer.Content>
			</Drawer.Root>
		{/key}
	</div>
{/snippet}

<ComponentTuner spec={DRAWER_SPEC} {canvas}>{@render children()}</ComponentTuner>

<style>
	.drawer-canvas {
		position: relative;
		min-height: 480px;
		overflow: hidden;
		isolation: isolate;
	}
	.drawer-canvas :global([data-slot="drawer-overlay"]),
	.drawer-canvas :global([data-slot="drawer-content"]) {
		position: absolute;
	}
	.drawer-canvas :global([data-slot="drawer-content"]) {
		max-height: 100%;
		overflow-y: auto;
	}
</style>
