<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import LayersIcon from "@lucide/svelte/icons/layers";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { TABS_SPEC } from "./tabs-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	const orientations = ["horizontal", "vertical"] as const;
	const variants = ["default", "line"] as const;
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-8 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"用方向键切换标签；禁用项会跳过。内边距的“统一”档位同时作用于两个方向与图标标签。",
				"Use arrow keys to switch tabs. Disabled items are skipped. The uniform padding setting applies to both orientations and icon tabs.",
			)}
		</p>
		{#each orientations as orientation (orientation)}
			{#each variants as variant (variant)}
				<section class="grid min-w-0 gap-3" aria-label={`${orientation} ${variant}`}>
					<h3 class="text-sm font-medium">
						{orientation === "horizontal" ? wb("水平", "Horizontal") : wb("垂直", "Vertical")} · {variant ===
						"default"
							? wb("默认", "Default")
							: wb("线型", "Line")}
					</h3>
					<div class="min-w-0 overflow-x-auto p-1 pb-3">
						<Tabs.Root value="overview" {orientation} class="min-w-0">
							<Tabs.List
								{variant}
								aria-label={workbenchChinese()
									? `${orientation === "horizontal" ? "水平" : "垂直"}${variant === "default" ? "默认" : "线型"}示例`
									: `${orientation === "horizontal" ? "Horizontal" : "Vertical"} ${variant === "default" ? "Default" : "Line"} example`}
							>
								<Tabs.Trigger
									id={`${id}-${pane}-${orientation}-${variant}-overview-tab`}
									value="overview"
								>
									<LayersIcon data-icon="inline-start" />
									{wb("概览", "Overview")}
								</Tabs.Trigger>
								<Tabs.Trigger
									id={`${id}-${pane}-${orientation}-${variant}-settings-tab`}
									value="settings"
								>
									{wb("设置", "Settings")}
									<SettingsIcon data-icon="inline-end" />
								</Tabs.Trigger>
								<Tabs.Trigger
									id={`${id}-${pane}-${orientation}-${variant}-disabled-tab`}
									value="disabled"
									disabled
								>
									{wb("禁用", "Disabled")}
								</Tabs.Trigger>
							</Tabs.List>
							<Tabs.Content
								id={`${id}-${pane}-${orientation}-${variant}-overview-panel`}
								value="overview"
								class="min-w-0 break-words"
							>
								<p class="text-muted-foreground">
									{wb("组件概览与最近更新。", "Component overview and recent updates.")}
								</p>
							</Tabs.Content>
							<Tabs.Content
								id={`${id}-${pane}-${orientation}-${variant}-settings-panel`}
								value="settings"
								class="min-w-0 break-words"
							>
								<p class="text-muted-foreground">
									{wb("管理通知与显示偏好。", "Manage notification and display preferences.")}
								</p>
							</Tabs.Content>
							<Tabs.Content
								id={`${id}-${pane}-${orientation}-${variant}-disabled-panel`}
								value="disabled"
								class="min-w-0"
							>
								{wb("此标签当前不可用。", "This tab is unavailable.")}
							</Tabs.Content>
						</Tabs.Root>
					</div>
				</section>
			{/each}
		{/each}
	</div>
{/snippet}

<ComponentTuner spec={TABS_SPEC} {canvas}>{@render children()}</ComponentTuner>
