<script lang="ts">
	import CircleAlertIcon from "@lucide/svelte/icons/circle-alert";
	import * as NavigationMenu from "$lib/registry/ui/navigation-menu/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { navigationMenuTriggerStyle } from "$lib/registry/ui/navigation-menu/navigation-menu-trigger.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Without Viewport">
	<NavigationMenu.Root aria-label={previewCopy("Navigation", "导航")} viewport={false}>
		<NavigationMenu.List>
			<NavigationMenu.Item>
				<NavigationMenu.Link class={navigationMenuTriggerStyle()}>
					{#snippet child({ props })}
						<a {...props} href="/docs">{previewCopy("Documentation", "文档")}</a>
					{/snippet}
				</NavigationMenu.Link>
			</NavigationMenu.Item>
			<NavigationMenu.Item>
				<NavigationMenu.Trigger>{previewCopy("List", "列表")}</NavigationMenu.Trigger>
				<NavigationMenu.Content>
					<ul class="w-72">
						<li>
							<NavigationMenu.Link href="#/">
								<div class="flex flex-col">
									<div class="font-medium">{previewCopy("Components", "组件")}</div>
									<div class="text-muted-foreground">
										{previewCopy(
											"Browse all components in the library.",
											"浏览组件库中的所有组件。"
										)}
									</div>
								</div>
							</NavigationMenu.Link>
							<NavigationMenu.Link href="#/">
								<div class="flex flex-col">
									<div class="font-medium">{previewCopy("Documentation", "文档")}</div>
									<div class="text-muted-foreground">
										{previewCopy("Learn how to use the library.", "了解如何使用这个组件库。")}
									</div>
								</div>
							</NavigationMenu.Link>
							<NavigationMenu.Link href="#/">
								<div class="flex flex-col">
									<div class="font-medium">{previewCopy("Blog", "博客")}</div>
									<div class="text-muted-foreground">
										{previewCopy("Read our latest blog posts.", "阅读最新的博客文章。")}
									</div>
								</div>
							</NavigationMenu.Link>
						</li>
					</ul>
				</NavigationMenu.Content>
			</NavigationMenu.Item>
			<NavigationMenu.Item>
				<NavigationMenu.Trigger>{previewCopy("Simple List", "简单列表")}</NavigationMenu.Trigger>
				<NavigationMenu.Content>
					<ul>
						<li>
							<NavigationMenu.Link href="#/"
								>{previewCopy("Components", "组件")}</NavigationMenu.Link
							>
							<NavigationMenu.Link href="#/"
								>{previewCopy("Documentation", "文档")}</NavigationMenu.Link
							>
							<NavigationMenu.Link href="#/">{previewCopy("Blocks", "区块")}</NavigationMenu.Link>
						</li>
					</ul>
				</NavigationMenu.Content>
			</NavigationMenu.Item>
			<NavigationMenu.Item>
				<NavigationMenu.Trigger>{previewCopy("With Icon", "带图标")}</NavigationMenu.Trigger>
				<NavigationMenu.Content>
					<ul class="grid w-[200px]">
						<li>
							<NavigationMenu.Link href="#/" class="flex-row items-center gap-2">
								<CircleAlertIcon />
								{previewCopy("Backlog", "待安排")}
							</NavigationMenu.Link>
							<NavigationMenu.Link href="#/" class="flex-row items-center gap-2">
								<CircleAlertIcon />
								{previewCopy("To Do", "待办")}
							</NavigationMenu.Link>
							<NavigationMenu.Link href="#/">
								<CircleAlertIcon />
								{previewCopy("Done", "已完成")}
							</NavigationMenu.Link>
						</li>
					</ul>
				</NavigationMenu.Content>
			</NavigationMenu.Item>
		</NavigationMenu.List>
	</NavigationMenu.Root>
</Example>
