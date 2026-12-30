<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import { getLocale } from "$lib/i18n/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { ColorPicker } from "$lib/registry/ui/color-picker/index.js";
	import type { ColorPickerProps } from "$lib/registry/ui/color-picker/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { COLOR_PICKER_SPEC } from "./color-picker-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	type Pane = "current" | "before";
	const id = $props.id();
	const presets = ["#000000", "#ffffff", "#1e40af", "#abcdef", "#aabbcc"];
	// Real ColorPicker/Popover, inline only in the editor, matching the Popover tuner pattern.
	const contentProps: ColorPickerProps["contentProps"] = {
		portalProps: { disabled: true },
		avoidCollisions: false,
		trapFocus: false,
		interactOutsideBehavior: "ignore",
		// Let the panel receive focus so Escape dismisses it before the outer Playground.
	};
	let states = $state({
		current: { value: "#1e40af", events: 0, feedback: wb("尚未提交", "Not submitted yet") },
		before: { value: "#1e40af", events: 0, feedback: wb("尚未提交", "Not submitted yet") },
	});
	function submit(event: SubmitEvent, pane: Pane) {
		event.preventDefault();
		states[pane].feedback = JSON.stringify(
			Object.fromEntries(new FormData(event.currentTarget as HTMLFormElement))
		);
	}
</script>

{#snippet canvas(pane: Pane)}
	<div class="grid min-w-0 gap-5 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"打开真实取色器，可拖拽色板与色相/不透明度滑条、切换 HEX/RGB/HSL/OKLCH，或输入 #abc 后回车。 只调整自有布局，不修改主题 token。",
				"Open the color picker and drag the palette, hue, or opacity slider. Switch between HEX, RGB, HSL, and OKLCH, or type #abc and press Enter. These settings affect layout, not theme tokens."
			)}
		</p>
		<form class="grid min-w-0 gap-4" onsubmit={(event) => submit(event, pane)}>
			<div class="color-picker-stage min-h-[500px] min-w-0">
				<ColorPicker
					id={`${id}-${pane}-color`}
					locale={getLocale()}
					label={wb("演示颜色", "Demo color")}
					name="color"
					bind:value={states[pane].value}
					onValueChange={() => states[pane].events++}
					{presets}
					showRecent={false}
					{contentProps}
				/>
			</div>
			<ColorPicker
				id={`${id}-${pane}-disabled`}
				locale={getLocale()}
				label={wb("禁用颜色（不提交）", "Disabled color (not submitted)")}
				name="disabled-color"
				value="#aabbcc"
				disabled
				{contentProps}
			/>
			<div class="flex flex-wrap gap-2">
				<Button type="submit">{wb("查看颜色提交值", "Show submitted colors")}</Button>
				<Button type="button" variant="outline" onclick={() => (states[pane].value = "#abcdef")}
					>{wb("外部更新为 #abcdef", "Set externally to #abcdef")}</Button
				>
			</div>
			<p role="status" class="text-sm text-muted-foreground">
				{wb("当前值：", "Current value: ")}{states[pane].value}{wb(
					"；变更事件：",
					"; change events: "
				)}{states[pane].events}{wb(
					"（重复选同色不会增加）",
					"(selecting the same color does not increment the count)"
				)}
			</p>
			<output aria-live="polite" class="min-w-0 text-sm break-words text-muted-foreground"
				>{states[pane].feedback}</output
			>
		</form>
	</div>
{/snippet}

<ComponentTuner spec={COLOR_PICKER_SPEC} {canvas}>{@render children()}</ComponentTuner>

<style>
	/* Keep both live panels in their own pane, even when comparison stacks vertically. */
	.color-picker-stage :global([data-bits-floating-content-wrapper]) {
		position: relative !important;
		transform: none !important;
		max-width: 100%;
	}
	.color-picker-stage :global([data-slot="color-picker-content"]) {
		max-width: 100%;
	}
</style>
