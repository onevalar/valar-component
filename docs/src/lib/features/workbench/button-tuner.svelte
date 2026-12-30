<script lang="ts">
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
	import ChevronDown from "@lucide/svelte/icons/chevron-down";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import StarIcon from "@lucide/svelte/icons/star";
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import { sizeLabel, wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { ScrollArea } from "$lib/registry/ui/scroll-area/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import Choice from "./studio/choice.svelte";
	import { BUTTON_SIZES, BUTTON_SPEC, type ButtonSize } from "./button-tuning.js";
	import { buttonVariants } from "./design/button.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	// Comparing more sizes never expands the scope of an edit.
	let size = $state<ButtonSize>("default");
	let showAll = $state(false);
	let disabled = $state(false);
	let saved = $state({ current: false, before: false });
	const sizes = $derived(
		BUTTON_SIZES.map((item) => ({ value: item.id, label: sizeLabel(item.label) }))
	);
	const variantSize = $derived(BUTTON_SIZES.find((item) => item.id === size)!);

	const VARIANTS = $derived(
		buttonVariants.map(({ id, zh, en }) => ({ id, value: id, label: wb(zh, en) }))
	);
	let selected = $state("default");
	let shape = $state<"auto" | "square" | "pill">("auto");
	let loading = $state(false);
	let trial = $state("rest");
	let side = $state("start");
	const visibleKeys = $derived(
		BUTTON_SPEC.parameters
			.filter(({ key }) => {
				if (key === "radius" && shape === "pill") return false;
				if (key.startsWith("variant.")) return key.startsWith("variant." + selected + ".");
				return !key.includes(".") || key.startsWith(size + ".");
			})
			.map((p) => p.key)
	);
	const interaction = $derived({
		disabled,
		loading: loading && !disabled,
		shape,
		"aria-pressed": trial === "selected" ? true : undefined,
		"aria-invalid": trial === "invalid" ? true : undefined,
	});
</script>

{#snippet probe()}
	{#each BUTTON_SIZES as size (size.id)}
		<Button variant="outline" size={size.id} data-probe-size={size.id}
			>{sizeLabel(size.label)}</Button
		>
	{/each}
{/snippet}

{#snippet previewControls(container: HTMLElement | null)}
	<div class="grid w-full min-w-0 grid-cols-2 gap-2">
		<div class="grid min-w-0 gap-1.5">
			<span class="text-[13px] font-medium">{wb("按钮尺寸", "Button size")}</span>
			<Choice
				{container}
				class="w-full"
				label={wb("按钮尺寸", "Button size")}
				value={size}
				items={sizes}
				onselect={(next) => (size = next as ButtonSize)}
			/>
		</div>
		<div class="grid min-w-0 gap-1.5">
			<span class="text-[13px] font-medium">{wb("编辑变体", "Edit variant")}</span>
			<Choice
				{container}
				class="w-full"
				label={wb("编辑变体", "Edit variant")}
				value={selected}
				items={VARIANTS}
				onselect={(next) => (selected = next)}
			/>
		</div>
	</div>
	<Collapsible.Root class="w-full min-w-0">
		<div class="flex min-h-7 flex-wrap items-center justify-between gap-x-2 gap-y-1">
			<div class="flex items-center gap-2">
				<Switch id={id + "-all"} bind:checked={showAll} />
				<Label for={id + "-all"}>{wb("预览全部尺寸", "Preview all sizes")}</Label>
			</div>
			<Collapsible.Trigger
				type="button"
				class="group inline-flex min-h-7 cursor-pointer items-center gap-1.5 rounded-md px-1.5 text-[13px] text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground"
				aria-label={wb("预览选项", "Preview options")}
			>
				{#if disabled || loading || trial !== "rest" || shape !== "auto" || side !== "start"}
					<span class="size-1.5 rounded-full bg-primary" aria-hidden="true"></span>
				{/if}
				{wb("预览选项", "Preview options")}<ChevronDown
					class="size-3.5 group-aria-expanded:rotate-180"
				/>
			</Collapsible.Trigger>
		</div>
		<Collapsible.Content>
			<div class="grid min-w-0 gap-3 pt-3 pb-0.5">
				<div class="flex w-full flex-wrap items-center gap-x-5 gap-y-2">
					<div class="flex items-center gap-2">
						<Switch id={id + "-disabled"} bind:checked={disabled} />
						<Label for={id + "-disabled"}>{wb("预览禁用状态", "Preview disabled")}</Label>
					</div>
					<div class="flex items-center gap-2">
						<Switch id={id + "-busy"} bind:checked={loading} {disabled} />
						<Label for={id + "-busy"}>{wb("加载中", "Loading")}</Label>
					</div>
				</div>
				<div class="flex w-full flex-wrap gap-2">
					<Choice
						{container}
						label={wb("试用形状", "Try a shape")}
						value={shape}
						items={[
							{ value: "auto", label: wb("自动形状", "Auto shape") },
							{ value: "pill", label: wb("胶囊", "Pill") },
							{ value: "square", label: wb("圆角矩形", "Rectangle") },
						]}
						onselect={(v) => (shape = v as typeof shape)}
					/>
					<Choice
						{container}
						label={wb("试用状态", "Try a state")}
						value={trial}
						items={[
							{ value: "rest", label: wb("常态", "Rest") },
							{ value: "selected", label: wb("选中", "Selected") },
							{ value: "invalid", label: wb("校验失败", "Invalid") },
						]}
						onselect={(v) => (trial = v)}
					/>
					<Choice
						{container}
						label={wb("图标位置", "Icon position")}
						value={side}
						items={[
							{ value: "start", label: wb("前置图标", "Leading") },
							{ value: "end", label: wb("后置图标", "Trailing") },
							{ value: "off", label: wb("无图标", "No icon") },
						]}
						onselect={(v) => (side = v)}
					/>
				</div>
			</div>
		</Collapsible.Content>
	</Collapsible.Root>
{/snippet}

{#snippet symbol(outline: boolean, filled: boolean)}
	{#if interaction.loading}
		<Spinner
			data-icon={side === "end" ? "inline-end" : "inline-start"}
			aria-label={wb("加载中", "Loading")}
		/>
	{:else if outline}
		<StarIcon
			data-icon={side === "end" ? "inline-end" : "inline-start"}
			fill={filled ? "currentColor" : "none"}
		/>
	{:else}
		<PlusIcon data-icon={side === "end" ? "inline-end" : "inline-start"} />
	{/if}
{/snippet}
{#snippet words(text: string, outline = false, filled = false)}
	{#if side === "start" || (side === "off" && interaction.loading)}{@render symbol(
			outline,
			filled
		)}{/if}
	{text}
	{#if side === "end"}{@render symbol(outline, filled)}{/if}
{/snippet}
{#snippet variantWords(id: string, text: string)}
	{#if selected === id || interaction.loading}{@render words(text)}{:else}{text}{/if}
{/snippet}
{#snippet canvas(pane: "current" | "before")}
	{#if !showAll}
		<div class="mx-auto grid max-w-lg gap-5">
			<div class="flex flex-wrap items-center justify-center gap-3">
				<Button {...interaction} size={variantSize.id}
					>{@render words(wb("新建项目", "New project"))}</Button
				>
				<Button
					{...interaction}
					variant="outline"
					size={variantSize.id}
					aria-pressed={saved[pane] || trial === "selected"}
					onclick={() => (saved[pane] = !saved[pane])}
				>
					{@render words(
						saved[pane] ? wb("已收藏", "Starred") : wb("收藏", "Save"),
						true,
						saved[pane]
					)}
				</Button>
				<Button {...interaction} variant="secondary" size={variantSize.id}
					>{@render variantWords("secondary", wb("分享", "Share"))}</Button
				>
				<Button
					{...interaction}
					variant="outline"
					size={variantSize.icon}
					aria-label={wb("发送", "Send")}
				>
					{#if interaction.loading}<Spinner
							aria-label={wb("加载中", "Loading")}
						/>{:else}<ArrowUpIcon />{/if}
				</Button>
			</div>
			<div class="flex flex-wrap items-center justify-center gap-3">
				<Button {...interaction} variant="ghost" size={variantSize.id}
					>{@render variantWords("ghost", wb("取消", "Cancel"))}</Button
				>
				<Button {...interaction} variant="destructive" size={variantSize.id}
					>{@render variantWords("destructive", wb("删除", "Delete"))}</Button
				>
				<Button {...interaction} variant="link" size={variantSize.id}
					>{@render variantWords("link", wb("了解更多", "Learn more"))}</Button
				>
			</div>
		</div>
	{:else}
		<div class="matrix-frame">
			<ScrollArea
				orientation="horizontal"
				type="hover"
				appearance="settings"
				class="w-full min-w-0"
			>
				<div class="mx-auto w-max p-4">
					<div class="matrix">
						<span class="axis">{wb("尺寸", "Size")}</span>
						{#each VARIANTS as variant (variant.id)}<span
								class="axis"
								data-extra-variant={variant.id !== selected || undefined}
								aria-current={variant.id === selected ? "true" : undefined}>{variant.label}</span
							>{/each}
						<span class="axis">{wb("图标", "Icon")}</span>
						{#each BUTTON_SIZES as row (row.id)}
							<span class="axis" aria-current={row.id === size ? "true" : undefined}
								>{sizeLabel(row.label)}</span
							>
							{#each VARIANTS as variant (variant.id)}
								<Button
									{...interaction}
									variant={variant.id}
									size={row.id}
									data-extra-variant={variant.id !== selected || undefined}
								>
									{#if variant.id === selected || interaction.loading}{@render words(
											wb("按钮", "Button")
										)}{:else}{wb("按钮", "Button")}{/if}
								</Button>
							{/each}
							<Button
								{...interaction}
								variant="outline"
								size={row.icon}
								aria-label={workbenchChinese()
									? `${row.label}尺寸图标按钮`
									: `${sizeLabel(row.label)} icon button`}
							>
								<ArrowUpIcon />
							</Button>
						{/each}
					</div>
				</div>
			</ScrollArea>
		</div>
	{/if}
{/snippet}
<ComponentTuner spec={BUTTON_SPEC} {canvas} {probe} {previewControls} focused {visibleKeys}>
	{@render children()}
</ComponentTuner>

<style>
	.matrix-frame {
		container-type: inline-size;
		min-width: 0;
	}
	.matrix {
		display: grid;
		grid-template-columns: auto repeat(7, auto);
		gap: 16px 14px;
		align-items: center;
		justify-items: start;
		width: max-content;
	}
	/* Keep all sizes and the selected variant together even in a narrow comparison pane. */
	@container (max-width: 559px) {
		.matrix {
			grid-template-columns: repeat(3, auto);
			column-gap: 24px;
		}
		.matrix :global([data-extra-variant]) {
			display: none;
		}
	}
	.axis[aria-current] {
		color: var(--foreground);
		font-weight: 600;
	}
	.axis {
		font-size: 12px;
		color: var(--muted-foreground);
	}
</style>
