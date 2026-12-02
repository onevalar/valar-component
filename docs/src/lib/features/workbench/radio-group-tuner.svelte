<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { RADIO_GROUP_SPEC } from "./radio-group-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	const groups = [
		{
			key: "vertical",
			label: wb("通知频率 · 纵向", "Notification frequency · Vertical"),
			orientation: "vertical",
		},
		{
			key: "horizontal",
			label: wb("通知频率 · 横向", "Notification frequency · Horizontal"),
			orientation: "horizontal",
		},
		{
			key: "disabled",
			label: wb("通知频率 · 整组禁用", "Notification frequency · Disabled group"),
			orientation: "vertical",
		},
		{
			key: "invalid",
			label: wb("通知频率 · 校验错误", "Notification frequency · Invalid"),
			orientation: "vertical",
		},
	] as const;
	const options = [
		{ value: "daily", label: wb("每天汇总", "Daily digest") },
		{ value: "instant", label: wb("即时通知", "Instant notifications") },
		{ value: "weekly", label: wb("每周汇总", "Weekly digest") },
	];
	let values = $state({
		current: { vertical: "daily", horizontal: "daily", disabled: "daily", invalid: "daily" },
		before: { vertical: "daily", horizontal: "daily", disabled: "daily", invalid: "daily" },
	});
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="@container grid min-w-0 gap-8 p-4 md:p-6">
		<p class="text-sm text-muted-foreground">
			{wb(
				"点击文字选择；Tab 进入单选组后，用方向键切换，正常组中的禁用项会被跳过。",
				"Click a label to select it. Tab into the radio group and use arrow keys to move. Disabled items are skipped in enabled groups.",
			)}
		</p>
		<div class="grid min-w-0 gap-8 @[44rem]:grid-cols-2">
			{#each groups as group (group.key)}
				<Field.Set class="min-w-0" disabled={group.key === "disabled"}>
					<Field.Legend id={`${id}-${pane}-${group.key}-legend`}>{group.label}</Field.Legend>
					<Field.Description id={`${id}-${pane}-${group.key}-description`}>
						{#if group.key === "horizontal"}
							{wb(
								"用左右方向键切换；窄画布内可横向滚动。",
								"Use left and right arrow keys. Narrow canvases can scroll horizontally.",
							)}
						{:else if group.key === "disabled"}
							{wb(
								"当前通知设置已停用，保留已有选择但不可更改。",
								"Notification settings are disabled. The current choice remains visible but cannot change.",
							)}
						{:else if group.key === "invalid"}
							{wb(
								"固定展示校验错误，选择仅用于检查交互与样式。",
								"This example always displays an error. Select an option to test interaction and styling.",
							)}
						{:else}
							{wb(
								"用上下方向键切换；即时通知暂不可用。",
								"Use up and down arrow keys. Instant notifications are unavailable.",
							)}
						{/if}
					</Field.Description>
					<div class="max-w-full min-w-0 overflow-x-auto p-3">
						<RadioGroup.Root
							bind:value={values[pane][group.key]}
							orientation={group.orientation}
							disabled={group.key === "disabled"}
							aria-labelledby={`${id}-${pane}-${group.key}-legend`}
							aria-describedby={`${id}-${pane}-${group.key}-description${group.key === "invalid" ? ` ${id}-${pane}-${group.key}-error` : ""}`}
							aria-invalid={group.key === "invalid" ? true : undefined}
							class={group.orientation === "horizontal"
								? "w-max min-w-full auto-cols-max grid-flow-col"
								: undefined}
						>
							{#each options as option (option.value)}
								{@const disabled =
									group.key === "disabled" ||
									(group.key !== "invalid" && option.value === "instant")}
								<Field.Field
									orientation="horizontal"
									data-disabled={disabled || undefined}
									data-invalid={group.key === "invalid" || undefined}
									class={group.orientation === "horizontal" ? "w-auto" : undefined}
								>
									<RadioGroup.Item
										id={`${id}-${pane}-${group.key}-${option.value}`}
										value={option.value}
										{disabled}
										aria-invalid={group.key === "invalid" ? true : undefined}
										aria-describedby={group.key === "invalid"
											? `${id}-${pane}-${group.key}-error`
											: undefined}
									/>
									<Field.Label
										for={`${id}-${pane}-${group.key}-${option.value}`}
										class={group.orientation === "horizontal" ? "whitespace-nowrap" : undefined}
									>
										{option.label}{disabled && group.key !== "disabled"
											? wb("（暂不可用）", "(unavailable)")
											: ""}
									</Field.Label>
								</Field.Field>
							{/each}
						</RadioGroup.Root>
					</div>
					{#if group.key === "invalid"}
						<Field.Error id={`${id}-${pane}-${group.key}-error`}>
							{wb(
								"当前通知方案暂不可用，请重新确认通知设置。",
								"This notification plan is unavailable. Check the settings again.",
							)}
						</Field.Error>
					{/if}
				</Field.Set>
			{/each}
		</div>
	</div>
{/snippet}

<ComponentTuner spec={RADIO_GROUP_SPEC} {canvas}>{@render children()}</ComponentTuner>
