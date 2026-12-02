<script lang="ts">
	import { sizeLabel, wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
	import { Button } from "$lib/registry/ui/button/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { BUTTON_SIZES, BUTTON_SPEC } from "./button-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const VARIANTS = [
		{ id: "default", label: wb("默认", "Default") },
		{ id: "outline", label: wb("描边", "Outline") },
		{ id: "secondary", label: wb("次要", "Secondary") },
		{ id: "ghost", label: wb("幽灵", "Ghost") },
		{ id: "destructive", label: wb("危险", "Destructive") },
		{ id: "link", label: wb("链接", "Link") },
	] as const;
</script>

{#snippet probe()}
	{#each BUTTON_SIZES as size (size.id)}
		<Button variant="outline" size={size.id} data-probe-size={size.id}
			>{sizeLabel(size.label)}</Button
		>
	{/each}
{/snippet}

{#snippet canvas()}
	<div class="overflow-x-auto p-4">
		<div class="matrix">
			<span></span>
			{#each VARIANTS as variant (variant.id)}<span class="axis">{variant.label}</span>{/each}
			<span class="axis">{wb("图标", "Icon")}</span>
			{#each BUTTON_SIZES as size (size.id)}
				<span class="axis">{sizeLabel(size.label)}</span>
				{#each VARIANTS as variant (variant.id)}
					<Button variant={variant.id} size={size.id}>{wb("按钮", "Button")}</Button>
				{/each}
				<Button
					variant="outline"
					size={size.icon}
					aria-label={workbenchChinese()
						? `${sizeLabel(size.label)}尺寸图标按钮`
						: `${sizeLabel(size.label)} icon button`}><ArrowUpIcon /></Button
				>
			{/each}
		</div>
	</div>
{/snippet}

<ComponentTuner spec={BUTTON_SPEC} {canvas} {probe}>{@render children()}</ComponentTuner>

<style>
	.matrix {
		display: grid;
		grid-template-columns: auto repeat(7, auto);
		gap: 16px 14px;
		align-items: center;
		justify-items: start;
		width: max-content;
	}
	.axis {
		font-size: 11px;
		color: var(--muted-foreground);
	}
</style>
