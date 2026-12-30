<script lang="ts">
	import Check from "@lucide/svelte/icons/check";
	import * as Card from "$lib/registry/ui/card/index.js";
	import { wb } from "$lib/features/workbench/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import Choice from "./studio/choice.svelte";
	import { CARD_SPEC } from "./card-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	let names = $state({
		current: wb("设计系统", "Design system"),
		before: wb("设计系统", "Design system"),
	});
	let saved = $state({ current: false, before: false });
	let size = $state<"default" | "sm" | "settings">("default");
	let cover = $state(false);
	let footer = $state(true);
	const sizes = $derived([
		{ value: "default", label: wb("默认", "Default") },
		{ value: "settings", label: wb("设置卡片", "Settings") },
		{ value: "sm", label: wb("小尺寸", "Small") },
	]);
	const visibleKeys = $derived(
		CARD_SPEC.parameters
			.filter(({ key }) => {
				if (key === "spacing") return size === "default";
				if (key === "smallSpacing") return size === "sm";
				if (key.startsWith("settings")) return size === "settings";
				if (
					["surface", "sectionGap", "topPadding", "bottomPadding"].includes(key) &&
					size === "settings"
				)
					return false;
				if (key.startsWith("cover") || key === "topPadding")
					return key === "topPadding" ? !cover : cover;
				if (key.startsWith("footer") || key === "bottomPadding")
					return key === "bottomPadding" ? !footer : footer;
				return true;
			})
			.map((p) => p.key) as Array<keyof import("./card-tuning.js").CardValues & string>
	);
</script>

{#snippet previewControls(container: HTMLElement | null)}
	<div class="flex w-full flex-wrap items-center gap-2">
		<span class="mr-auto text-sm font-semibold">{wb("卡片尺寸", "Card size")}</span>
		<Choice
			{container}
			label={wb("卡片尺寸", "Card size")}
			value={size}
			items={sizes}
			onselect={(next) => (size = next === "sm" || next === "settings" ? next : "default")}
		/>
	</div>
	<div class="flex w-full flex-wrap items-center gap-x-5 gap-y-2 border-b pt-1 pb-4">
		<div class="inline-flex items-center gap-2">
			<Switch id={id + "-image"} bind:checked={cover} />
			<Label for={id + "-image"}>{wb("封面", "Cover")}</Label>
		</div>
		<div class="inline-flex items-center gap-2">
			<Switch id={id + "-foot"} bind:checked={footer} />
			<Label for={id + "-foot"}>{wb("操作栏", "Actions")}</Label>
		</div>
	</div>
{/snippet}
{#snippet canvas(pane: "current" | "before")}
	<section
		class="mx-auto w-full max-w-[412px] min-w-0"
		aria-label={size === "settings"
			? wb("设置卡片", "Settings card")
			: size === "sm"
				? wb("小尺寸卡片", "Small card")
				: wb("默认尺寸卡片", "Default card")}
	>
		<Card.Root {size} data-card-edge={cover ? "" : undefined}>
			{#if cover}
				<img
					src="/favicon.svg"
					alt={wb("Valar 标志", "Valar logo")}
					class="h-24 w-full bg-muted object-contain p-4"
				/>
			{/if}
			<Card.Header class={[cover && "border-b", size === "settings" && "pt-4"]}>
				<Card.Title><h3>{wb("项目设置", "Project settings")}</h3></Card.Title>
				<Card.Description
					>{wb(
						"设置团队成员看到的项目名称。",
						"Choose the project name shown to your team."
					)}</Card.Description
				>
				<Card.Action><Badge variant="secondary">{wb("草稿", "Draft")}</Badge></Card.Action>
			</Card.Header>
			<Card.Content>
				<div
					class={[
						"grid min-w-0 gap-2",
						size === "settings" && "p-4",
						cover && "-mx-(--card-spacing) px-(--card-spacing)",
					]}
					data-card-bleed={cover ? "" : undefined}
				>
					<Label
						class="inline font-[inherit] leading-[inherit] text-[inherit] text-inherit"
						for={id + "-" + pane}>{wb("项目名称", "Project name")}</Label
					>
					<Input
						id={id + "-" + pane}
						bind:value={names[pane]}
						oninput={() => (saved[pane] = false)}
					/>
				</div>
			</Card.Content>
			{#if footer}
				<Card.Footer class="flex-wrap justify-end gap-2">
					<Button
						variant="outline"
						onclick={() => {
							names[pane] = wb("设计系统", "Design system");
							saved[pane] = false;
						}}>{wb("取消", "Cancel")}</Button
					>
					<Button
						disabled={!names[pane].trim() || saved[pane]}
						onclick={() => (saved[pane] = true)}
					>
						{#if saved[pane]}<Check />{wb("已保存", "Saved")}{:else}{wb(
								"保存设置",
								"Save settings"
							)}{/if}
					</Button>
				</Card.Footer>
			{/if}
		</Card.Root>
	</section>
{/snippet}

<ComponentTuner spec={CARD_SPEC} {canvas} {previewControls} focused {visibleKeys}>
	{@render children()}
</ComponentTuner>
