<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { CARD_SPEC } from "./card-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	let names = $state({
		current: wb("设计系统", "Design system"),
		before: wb("设计系统", "Design system"),
	});
	let saved = $state({ current: false, before: false });
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="@container grid min-w-0 gap-6 p-4 md:p-6">
		<div class="grid min-w-0 gap-6 @[46rem]:grid-cols-2">
			{#each ["default", "sm"] as size (size)}
				<section
					class="min-w-0 space-y-3"
					aria-label={size === "sm"
						? wb("小尺寸卡片", "Small card")
						: wb("默认尺寸卡片", "Default card")}
				>
					<p class="text-xs text-muted-foreground">
						{size === "sm"
							? wb("小尺寸 · sm", "Small · sm")
							: wb("默认尺寸 · default", "Default · default")}
					</p>
					<Card.Root size={size as "default" | "sm"}>
						<Card.Header>
							<Card.Title><h3>{wb("项目设置", "Project settings")}</h3></Card.Title>
							<Card.Description
								>{wb(
									"统一团队的组件与设计规范。",
									"Keep your team’s components and design guidelines consistent.",
								)}</Card.Description
							>
							<Card.Action><Badge variant="secondary">{wb("草稿", "Draft")}</Badge></Card.Action>
						</Card.Header>
						<Card.Content>
							<div class="grid gap-2">
								<Label for={`${id}-${pane}-${size}`}>{wb("项目名称", "Project name")}</Label>
								<Input
									id={`${id}-${pane}-${size}`}
									bind:value={names[pane]}
									oninput={() => (saved[pane] = false)}
								/>
							</div>
						</Card.Content>
						<Card.Footer class="flex-wrap gap-2">
							<Button onclick={() => (saved[pane] = true)}>{wb("保存设置", "Save settings")}</Button
							>
							<span class="text-xs text-muted-foreground" role="status"
								>{saved[pane]
									? wb("已保存预览", "Preview saved")
									: wb("仅此画布生效", "Applies only to this canvas")}</span
							>
						</Card.Footer>
					</Card.Root>
				</section>
			{/each}
		</div>
		<section
			class="min-w-0 space-y-3"
			aria-label={wb("贴边与图片卡片", "Edge-to-edge and image cards")}
		>
			<p class="text-xs text-muted-foreground">
				{wb("图片、分隔线与贴边内容", "Image, separator, and edge-to-edge content")}
			</p>
			<Card.Root data-card-edge>
				<img
					src="/favicon.svg"
					alt={wb("Valar 标志", "Valar logo")}
					class="h-20 w-full bg-muted object-contain"
				/>
				<Card.Header class="border-b">
					<Card.Title><h3>{wb("组件使用约定", "Component guidelines")}</h3></Card.Title>
					<Card.Description
						>{wb(
							"留白变化时，贴边内容仍与卡片边缘对齐。",
							"Edge-to-edge content stays aligned with the card as padding changes.",
						)}</Card.Description
					>
				</Card.Header>
				<Card.Content class="-mb-(--card-spacing)">
					<div
						data-card-bleed
						class="-mx-(--card-spacing) border-t bg-muted/50 px-(--card-spacing) py-4"
					>
						{wb(
							"优先复用组件，颜色与字号跟随全局 token。",
							"Reuse components first. Colors and type sizes follow global tokens.",
						)}
					</div>
				</Card.Content>
				<Card.Footer class="border-t"
					><Button variant="outline">{wb("查看规范", "Read guidelines")}</Button></Card.Footer
				>
			</Card.Root>
		</section>
	</div>
{/snippet}

<ComponentTuner spec={CARD_SPEC} {canvas}>{@render children()}</ComponentTuner>
