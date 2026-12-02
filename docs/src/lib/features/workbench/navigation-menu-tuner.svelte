<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import * as NavigationMenu from "$lib/registry/ui/navigation-menu/index.js";
	import * as Sheet from "$lib/registry/ui/sheet/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { NAVIGATION_MENU_SPEC } from "./navigation-menu-tuning.js";
	import type { Snippet } from "svelte";

	type Pane = "current" | "before";
	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	let sheets = $state({ current: false, before: false });
	let widths = $state({ current: 0, before: 0 });
	let panels = $state({
		current: { shared: "guide", inline: "components" },
		before: { shared: "guide", inline: "components" },
	});
	const destinations = [
		{
			key: "overview",
			label: wb("概览", "Overview"),
			text: wb("当前页面：本地导航概览。", "Current page: local navigation overview."),
		},
		{
			key: "guide",
			label: wb("使用指南", "User guide"),
			text: wb(
				"从真实链接进入指南栏目；触发器本身不跳转。",
				"Follow the guide link. The trigger itself does not navigate.",
			),
		},
		{
			key: "setup",
			label: wb("安装步骤", "Installation steps"),
			text: wb(
				"安装与配置内容仅在当前画布演示，不请求外部地址。",
				"Installation and setup examples stay within the canvas; no external URLs are requested.",
			),
		},
		{
			key: "components",
			label: wb("组件目录", "Component directory"),
			text: wb(
				"查看组件目录，或切换到指南面板。",
				"Open the component directory or switch to Guides.",
			),
		},
		{
			key: "patterns",
			label: wb("组合示例", "Composition examples"),
			text: wb(
				"组合示例的锚点目标也在所属画布中。",
				"Composition example anchors also stay in their own pane.",
			),
		},
	] as const;
	const href = (pane: Pane, key: string) => `#${id}-${pane}-${key}`;
</script>

{#snippet canvas(pane: Pane)}
	<div class="navigation-canvas" bind:clientWidth={widths[pane]} data-navigation-menu-canvas>
		<p class="mb-4 text-sm text-muted-foreground">
			{wb(
				"站点主导航 · 两种 viewport 布局；悬停或用方向键切换指南／组件面板。",
				"Site navigation · Compare two viewport layouts. Hover or use the arrow keys to switch between Guides and Components.",
			)}
		</p>
		{#if widths[pane] >= 632}
			<div class="desktop-navigation min-w-0">
				{#each [true, false] as viewport (viewport)}
					<section
						class="min-w-0 pb-64"
						aria-label={viewport
							? wb("共享 viewport 示例", "Shared viewport example")
							: wb("独立面板示例", "Separate panel example")}
					>
						<p class="mb-3 text-xs text-muted-foreground">viewport={String(viewport)}</p>
						<NavigationMenu.Root
							{viewport}
							value={panels[pane][viewport ? "shared" : "inline"]}
							onValueChange={(value) => (panels[pane][viewport ? "shared" : "inline"] = value)}
							aria-label={viewport
								? wb("共享视口导航", "Shared viewport navigation")
								: wb("独立面板导航", "Separate panel navigation")}
						>
							<NavigationMenu.List>
								<NavigationMenu.Item
									><NavigationMenu.Link href={href(pane, "overview")} active
										>{wb("概览", "Overview")}</NavigationMenu.Link
									></NavigationMenu.Item
								>
								<NavigationMenu.Item value="guide">
									<NavigationMenu.Trigger>{wb("指南", "Guides")}</NavigationMenu.Trigger>
									<NavigationMenu.Content>
										<div class="grid min-w-0 gap-2">
											<NavigationMenu.Link href={href(pane, "guide")}
												>{wb("使用指南", "User guide")}</NavigationMenu.Link
											>
											<NavigationMenu.Link href={href(pane, "setup")}
												>{wb("安装步骤", "Installation steps")}</NavigationMenu.Link
											>
										</div>
									</NavigationMenu.Content>
								</NavigationMenu.Item>
								<NavigationMenu.Item value="components">
									<NavigationMenu.Trigger>{wb("组件", "Components")}</NavigationMenu.Trigger>
									<NavigationMenu.Content>
										<div class="grid min-w-0 gap-2">
											<NavigationMenu.Link href={href(pane, "components")}
												>{wb("组件目录", "Component directory")}</NavigationMenu.Link
											>
											<NavigationMenu.Link href={href(pane, "patterns")}
												>{wb("组合示例", "Composition examples")}</NavigationMenu.Link
											>
										</div>
									</NavigationMenu.Content>
								</NavigationMenu.Item>
							</NavigationMenu.List>
						</NavigationMenu.Root>
					</section>
				{/each}
			</div>
		{:else}
			<div class="mobile-navigation">
				<Sheet.Root bind:open={sheets[pane]}>
					<Sheet.Trigger class={buttonVariants({ variant: "outline" })}
						>{wb("打开站点导航", "Open site navigation")}</Sheet.Trigger
					>
					<Sheet.Content portalProps={{ disabled: true }} side="left" class="overflow-y-auto">
						<Sheet.Header
							><Sheet.Title>{wb("站点导航", "Site navigation")}</Sheet.Title><Sheet.Description
								>{wb(
									"与桌面导航相同的本地链接。",
									"The same local links as the desktop navigation.",
								)}</Sheet.Description
							></Sheet.Header
						>
						<nav
							aria-label={wb("移动站点导航", "Mobile site navigation")}
							class="grid min-w-0 gap-3 px-4 pb-6"
						>
							{#each destinations as destination (destination.key)}
								<a
									href={href(pane, destination.key)}
									aria-current={destination.key === "overview" ? "page" : undefined}
									class="rounded-md border p-3 text-sm underline-offset-4 hover:underline"
									onclick={() => (sheets[pane] = false)}>{destination.label}</a
								>
							{/each}
						</nav>
					</Sheet.Content>
				</Sheet.Root>
			</div>
		{/if}
		<div class="mt-6 grid min-w-0 gap-3">
			{#each destinations as destination (destination.key)}
				<section
					id={`${id}-${pane}-${destination.key}`}
					tabindex="-1"
					aria-label={destination.label}
					class="min-w-0 scroll-mt-6 rounded-lg border p-4 -outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
				>
					<h3 class="text-sm font-medium">{destination.label}</h3>
					<p class="mt-2 text-sm text-muted-foreground">{destination.text}</p>
				</section>
			{/each}
		</div>
	</div>
{/snippet}

<ComponentTuner spec={NAVIGATION_MENU_SPEC} {canvas}>{@render children()}</ComponentTuner>

<style>
	.navigation-canvas {
		position: relative;
		min-width: 0;
		min-height: 720px;
		padding: 20px 16px;
		transform: translateZ(0);
		isolation: isolate;
	}
</style>
