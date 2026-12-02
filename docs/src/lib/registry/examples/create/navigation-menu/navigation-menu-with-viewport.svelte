<script lang="ts">
	import * as NavigationMenu from "$lib/registry/ui/navigation-menu/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { navigationMenuTriggerStyle } from "$lib/registry/ui/navigation-menu/navigation-menu-trigger.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const components: { title: string; href: string; description: string }[] = [
		{
			get title() {
				return previewCopy("Alert Dialog", "警示对话框");
			},
			href: "/docs/primitives/alert-dialog",
			get description() {
				return previewCopy(
					"A modal dialog that interrupts the user with important content and expects a response.",
					"显示重要内容并等待用户回应的模态对话框。"
				);
			},
		},
		{
			get title() {
				return previewCopy("Hover Card", "悬停卡片");
			},
			href: "/docs/primitives/hover-card",
			get description() {
				return previewCopy(
					"For sighted users to preview content available behind a link.",
					"让用户悬停在链接上时预览其内容。"
				);
			},
		},
		{
			get title() {
				return previewCopy("Progress", "进度");
			},
			href: "/docs/primitives/progress",
			get description() {
				return previewCopy(
					"Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
					"显示任务的完成进度，通常以进度条呈现。"
				);
			},
		},
		{
			get title() {
				return previewCopy("Scroll-area", "滚动区域");
			},
			href: "/docs/primitives/scroll-area",
			get description() {
				return previewCopy(
					"Visually or semantically separates content.",
					"从视觉或语义上分隔内容。"
				);
			},
		},
		{
			get title() {
				return previewCopy("Tabs", "标签页");
			},
			href: "/docs/primitives/tabs",
			get description() {
				return previewCopy(
					"A set of layered sections of content—known as tab panels—that are displayed one at a time.",
					"通过标签页切换内容面板，每次只显示一个面板。"
				);
			},
		},
		{
			get title() {
				return previewCopy("Tooltip", "工具提示");
			},
			href: "/docs/primitives/tooltip",
			get description() {
				return previewCopy(
					"A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
					"当元素获得键盘焦点或鼠标悬停时，弹出提示以显示相关信息。"
				);
			},
		},
	];
</script>

{#snippet ListItem({
	title,
	href,
	description,
}: {
	title: string;
	href: string;
	description: string;
})}
	<li>
		<NavigationMenu.Link>
			{#snippet child({ props })}
				<a {...props} {href}>
					<div class="flex flex-col gap-1 text-sm">
						<div class="leading-none font-medium">{title}</div>
						<div class="line-clamp-2 text-muted-foreground">
							{description}
						</div>
					</div>
				</a>
			{/snippet}
		</NavigationMenu.Link>
	</li>
{/snippet}

<Example title="With Viewport">
	<NavigationMenu.Root aria-label={previewCopy("Navigation", "导航")}>
		<NavigationMenu.List>
			<NavigationMenu.Item>
				<NavigationMenu.Trigger>{previewCopy("Getting started", "快速入门")}</NavigationMenu.Trigger
				>
				<NavigationMenu.Content>
					<ul class="w-96">
						{@render ListItem({
							title: previewCopy("Introduction", "简介"),
							href: "/docs",
							description: previewCopy(
								"Re-usable components built with Tailwind CSS.",
								"使用 Tailwind CSS 构建的可复用组件。"
							),
						})}
						{@render ListItem({
							title: previewCopy("Installation", "安装"),
							href: "/docs/installation",
							description: previewCopy(
								"How to install dependencies and structure your app.",
								"了解如何安装依赖并组织应用结构。"
							),
						})}
						{@render ListItem({
							title: previewCopy("Typography", "排版"),
							href: "/docs/primitives/typography",
							description: previewCopy(
								"Styles for headings, paragraphs, lists...etc",
								"标题、段落、列表等内容的样式。"
							),
						})}
					</ul>
				</NavigationMenu.Content>
			</NavigationMenu.Item>
			<NavigationMenu.Item>
				<NavigationMenu.Trigger>{previewCopy("Components", "组件")}</NavigationMenu.Trigger>
				<NavigationMenu.Content>
					<ul class="grid w-[400px] gap-1 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
						{#each components as component (component)}
							{@render ListItem({
								title: component.title,
								href: component.href,
								description: component.description,
							})}
						{/each}
					</ul>
				</NavigationMenu.Content>
			</NavigationMenu.Item>
			<NavigationMenu.Item>
				<NavigationMenu.Link class={navigationMenuTriggerStyle()}>
					{#snippet child({ props })}
						<a {...props} href="/docs">{previewCopy("Documentation", "文档")}</a>
					{/snippet}
				</NavigationMenu.Link>
			</NavigationMenu.Item>
		</NavigationMenu.List>
	</NavigationMenu.Root>
</Example>
