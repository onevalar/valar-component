<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import { tick, type Snippet } from "svelte";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Sheet from "$lib/registry/ui/sheet/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { SHEET_SPEC } from "./sheet-tuning.js";

	let { children }: { children: Snippet } = $props();
	// One flag per pane; closing and reopening replays the exit and enter animations.
	let open = $state({ current: true, before: true });
	// Preview-only: which edge the panel slides from.
	let side = $state<"right" | "left" | "bottom" | "top">("right");
	const SIDES = [
		["right", wb("右侧", "Right")],
		["left", wb("左侧", "Left")],
		["bottom", wb("底部", "Bottom")],
		["top", wb("顶部", "Top")],
	] as const;

	async function replay(pane: "current" | "before") {
		open[pane] = false;
		const content = document.querySelector<HTMLElement>(
			`[data-tuning-${pane}] [data-slot="sheet-content"]`,
		);
		const duration = content ? parseFloat(getComputedStyle(content).animationDuration) * 1000 : 0;
		await new Promise((resolve) => setTimeout(resolve, duration + 120));
		open[pane] = true;
		await tick();
	}
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="flex flex-wrap items-center justify-end gap-2 border-b px-4 py-2">
		<ToggleGroup.Root
			type="single"
			variant="outline"
			size="sm"
			value={side}
			onValueChange={(value) => value && (side = value as typeof side)}
			aria-label={wb("滑出方向", "Slide direction")}
		>
			{#each SIDES as [value, label] (value)}
				<ToggleGroup.Item {value}>{label}</ToggleGroup.Item>
			{/each}
		</ToggleGroup.Root>
		<Button size="sm" variant="outline" onclick={() => replay(pane)}
			>{wb("重播进入与退出", "Replay enter and exit")}</Button
		>
	</div>
	<!--
		A real Sheet rendered inline: no portal, focus trap or scroll lock, ignores outside
		clicks and lets Escape reach the editor. CSS below pins it inside this box.
	-->
	<div class="sheet-canvas">
		<Sheet.Root bind:open={open[pane]}>
			<Sheet.Content
				{side}
				closeLabel={wb("关闭", "Close")}
				portalProps={{ disabled: true }}
				trapFocus={false}
				preventScroll={false}
				interactOutsideBehavior="ignore"
				escapeKeydownBehavior="defer-otherwise-ignore"
				onOpenAutoFocus={(event) => event.preventDefault()}
				onCloseAutoFocus={(event) => event.preventDefault()}
			>
				<Sheet.Header>
					<Sheet.Title>{wb("编辑资料", "Edit profile")}</Sheet.Title>
					<Sheet.Description
						>{wb(
							"修改后点击保存。这是 Sheet 的实时预览。",
							"Edit the fields and select Save in this live sheet preview.",
						)}</Sheet.Description
					>
				</Sheet.Header>
				<Field.Group class="px-4">
					<Field.Field>
						<Field.Label for={`sheet-preview-name-${pane}`}>{wb("姓名", "Name")}</Field.Label>
						<Input id={`sheet-preview-name-${pane}`} value={wb("林夕", "Xi Lin")} />
					</Field.Field>
				</Field.Group>
				<Sheet.Footer>
					<Button>{wb("保存", "Save")}</Button>
					<Button variant="outline">{wb("取消", "Cancel")}</Button>
				</Sheet.Footer>
			</Sheet.Content>
		</Sheet.Root>
	</div>
{/snippet}

<ComponentTuner spec={SHEET_SPEC} {canvas}>{@render children()}</ComponentTuner>

<style>
	.sheet-canvas {
		position: relative;
		min-height: 480px;
		overflow: hidden;
		/* Keep the overlay and panel inside the canvas card's rounded bottom corners. */
		border-bottom-left-radius: inherit;
		border-bottom-right-radius: inherit;
	}
	.sheet-canvas :global([data-slot="sheet-overlay"]),
	.sheet-canvas :global([data-slot="sheet-content"]) {
		position: absolute;
	}
</style>
