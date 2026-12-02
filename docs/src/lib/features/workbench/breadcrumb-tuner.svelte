<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import FolderIcon from "@lucide/svelte/icons/folder";
	import * as Breadcrumb from "$lib/registry/ui/breadcrumb/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { BREADCRUMB_SPEC } from "./breadcrumb-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	let opened = $state({ current: false, before: false });
	const destinations = [
		{ key: "home", label: wb("首页", "Home") },
		{ key: "library", label: wb("组件库", "Components") },
		{ key: "navigation", label: wb("导航", "Navigation") },
	] as const;
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-6 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"原生链接跳转到本画布的独立锚点，不访问外部站点。当前页不可点击；省略号通过真实菜单展开。",
				"These links go to anchors inside this canvas. The current page is not a link; the ellipsis opens a menu.",
			)}
		</p>
		<section class="grid min-w-0 gap-3" aria-label={wb("完整面包屑", "Full breadcrumb")}>
			<h3 class="text-sm font-medium">
				{wb("完整路径 · 自动换行", "Full path · Wraps naturally")}
			</h3>
			<Breadcrumb.Root aria-label={wb("完整文档路径", "Full documentation path")}>
				<Breadcrumb.List>
					{#each destinations as destination (destination.key)}
						<Breadcrumb.Item>
							{#if destination.key === "home"}<FolderIcon
									aria-hidden="true"
									class="size-4 shrink-0"
								/>{/if}
							<Breadcrumb.Link href={`#${id}-${pane}-${destination.key}`}
								>{destination.label}</Breadcrumb.Link
							>
						</Breadcrumb.Item>
						<Breadcrumb.Separator />
					{/each}
					<Breadcrumb.Item
						><Breadcrumb.Page>{wb("面包屑", "Breadcrumb")}</Breadcrumb.Page></Breadcrumb.Item
					>
				</Breadcrumb.List>
			</Breadcrumb.Root>
		</section>
		<section class="grid min-w-0 gap-3" aria-label={wb("折叠面包屑", "Collapsed breadcrumb")}>
			<h3 class="text-sm font-medium">
				{wb("首项与末两级 · Ellipsis 菜单", "First and last two levels · Ellipsis menu")}
			</h3>
			<Breadcrumb.Root aria-label={wb("折叠文档路径", "Collapsed documentation path")}>
				<Breadcrumb.List>
					<Breadcrumb.Item
						><Breadcrumb.Link href={`#${id}-${pane}-home`}>{wb("首页", "Home")}</Breadcrumb.Link
						></Breadcrumb.Item
					>
					<Breadcrumb.Separator />
					<Breadcrumb.Item>
						<DropdownMenu.Root bind:open={opened[pane]}>
							<DropdownMenu.Trigger
								aria-label={wb("展开中间路径", "Show intermediate levels")}
								class="rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
							>
								<Breadcrumb.Ellipsis label={wb("展开中间路径", "Show intermediate levels")} />
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="start">
								<DropdownMenu.Item>
									{#snippet child({ props })}<a {...props} href={`#${id}-${pane}-library`}
											>{wb("组件库", "Components")}</a
										>{/snippet}
								</DropdownMenu.Item>
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					</Breadcrumb.Item>
					<Breadcrumb.Separator />
					<Breadcrumb.Item
						><Breadcrumb.Link href={`#${id}-${pane}-navigation`}
							>{wb("导航", "Navigation")}</Breadcrumb.Link
						></Breadcrumb.Item
					>
					<Breadcrumb.Separator />
					<Breadcrumb.Item
						><Breadcrumb.Page>{wb("面包屑", "Breadcrumb")}</Breadcrumb.Page></Breadcrumb.Item
					>
				</Breadcrumb.List>
			</Breadcrumb.Root>
		</section>
		<div class="grid min-w-0 gap-3">
			{#each destinations as destination (destination.key)}
				<section
					id={`${id}-${pane}-${destination.key}`}
					tabindex="-1"
					aria-label={workbenchChinese()
						? `${destination.label}画布锚点`
						: `${destination.label} canvas anchor`}
					class="min-w-0 rounded-md border p-3 text-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
				>
					<h3 class="font-medium">{destination.label}</h3>
					<p class="text-xs text-muted-foreground">
						{wb("这是本画布的「", "This is the target for “")}{destination.label}{wb(
							"」目标；链接保留浏览器原生锚点行为。",
							"” in this canvas. Links use native browser anchor navigation.",
						)}
					</p>
				</section>
			{/each}
		</div>
	</div>
{/snippet}

<ComponentTuner spec={BREADCRUMB_SPEC} {canvas}>{@render children()}</ComponentTuner>
