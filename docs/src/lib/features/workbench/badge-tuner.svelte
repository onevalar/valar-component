<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import ArrowRightIcon from "@lucide/svelte/icons/arrow-right";
	import CheckIcon from "@lucide/svelte/icons/check";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { BADGE_SPEC } from "./badge-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	const variants = [
		{ value: "default", label: wb("默认", "Default"), text: wb("已发布", "Published") },
		{ value: "secondary", label: wb("次要", "Secondary"), text: wb("草稿", "Draft") },
		{ value: "destructive", label: wb("危险", "Destructive"), text: wb("已失败", "Failed") },
		{ value: "outline", label: wb("描边", "Outline"), text: wb("待审核", "Pending review") },
		{ value: "ghost", label: wb("幽灵", "Ghost"), text: wb("已归档", "Archived") },
		{ value: "link", label: wb("链接", "Link"), text: wb("文档", "Docs") },
	] as const;
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-6 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"Badge 是简短标记，不执行按钮操作。图标一侧保留样式自带留白；带链接的标记可用 Tab 聚焦、Enter 跳转。",
				"Badges are short labels, not buttons. The icon side keeps its default padding. Tab to a linked badge and press Enter to follow it.",
			)}
		</p>
		{#each variants as variant (variant.value)}
			<section class="min-w-0 space-y-3" aria-labelledby={`${id}-${pane}-${variant.value}`}>
				<h3 id={`${id}-${pane}-${variant.value}`} class="text-xs text-muted-foreground">
					{variant.label} · {variant.value}
				</h3>
				<div class="flex min-w-0 flex-wrap items-center gap-3">
					<Badge variant={variant.value}>{variant.text}</Badge>
					<Badge variant={variant.value}>
						<CheckIcon data-icon="inline-start" aria-hidden="true" />
						{variant.text}
					</Badge>
					<Badge variant={variant.value}>
						{variant.text}
						<CheckIcon data-icon="inline-end" aria-hidden="true" />
					</Badge>
					<Badge variant={variant.value} href={`#${id}-${pane}-details`}>
						{wb("查看说明", "View notes")}
						<ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
					</Badge>
				</div>
			</section>
		{/each}
		<p
			id={`${id}-${pane}-details`}
			tabindex="-1"
			class="rounded-md border p-3 text-xs text-muted-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
		>
			{wb(
				"画布说明：链接仅跳转到本画布；高度、上下留白、图标大小、颜色和字体沿用组件库。",
				"Links stay within this canvas. Height, vertical padding, icon size, colors, and typography follow the component defaults.",
			)}
		</p>
	</div>
{/snippet}

<ComponentTuner spec={BADGE_SPEC} {canvas}>{@render children()}</ComponentTuner>
