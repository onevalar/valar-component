<script lang="ts" module>
	// sample data
</script>

<script lang="ts">
	import GalleryVerticalEndIcon from "@lucide/svelte/icons/gallery-vertical-end";
	import MinusIcon from "@lucide/svelte/icons/minus";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import SearchForm from "./search-form.svelte";
	import type { ComponentProps } from "svelte";

	let {
		chinese = false,
		ref = $bindable(null),
		...restProps
	}: ComponentProps<typeof Sidebar.Root> & { chinese?: boolean } = $props();

	// This is sample data.
	const data = $derived({
		navMain: [
			{
				title: chinese ? "入门" : "Getting Started",
				url: "#",
				items: [
					{
						title: chinese ? "安装" : "Installation",
						url: "#",
					},
					{
						title: chinese ? "项目结构" : "Project Structure",
						url: "#",
					},
				],
			},
			{
				title: chinese ? "构建应用" : "Build Your Application",
				url: "#",
				items: [
					{
						title: chinese ? "路由" : "Routing",
						url: "#",
					},
					{
						title: chinese ? "数据获取" : "Data Fetching",
						url: "#",
						isActive: true,
					},
					{
						title: chinese ? "渲染" : "Rendering",
						url: "#",
					},
					{
						title: chinese ? "缓存" : "Caching",
						url: "#",
					},
					{
						title: chinese ? "样式" : "Styling",
						url: "#",
					},
					{
						title: chinese ? "优化" : "Optimizing",
						url: "#",
					},
					{
						title: chinese ? "配置" : "Configuring",
						url: "#",
					},
					{
						title: chinese ? "测试" : "Testing",
						url: "#",
					},
					{
						title: chinese ? "身份验证" : "Authentication",
						url: "#",
					},
					{
						title: chinese ? "部署" : "Deploying",
						url: "#",
					},
					{
						title: chinese ? "升级" : "Upgrading",
						url: "#",
					},
					{
						title: chinese ? "示例" : "Examples",
						url: "#",
					},
				],
			},
			{
				title: chinese ? "API 参考" : "API Reference",
				url: "#",
				items: [
					{
						title: chinese ? "组件" : "Components",
						url: "#",
					},
					{
						title: chinese ? "文件约定" : "File Conventions",
						url: "#",
					},
					{
						title: chinese ? "函数" : "Functions",
						url: "#",
					},
					{
						title: chinese ? "next.config.js 配置项" : "next.config.js Options",
						url: "#",
					},
					{
						title: "CLI",
						url: "#",
					},
					{
						title: chinese ? "边缘运行时" : "Edge Runtime",
						url: "#",
					},
				],
			},
			{
				title: chinese ? "架构" : "Architecture",
				url: "#",
				items: [
					{
						title: chinese ? "无障碍" : "Accessibility",
						url: "#",
					},
					{
						title: chinese ? "快速刷新" : "Fast Refresh",
						url: "#",
					},
					{
						title: chinese ? "Next.js 编译器" : "Next.js Compiler",
						url: "#",
					},
					{
						title: chinese ? "支持的浏览器" : "Supported Browsers",
						url: "#",
					},
					{
						title: "Turbopack",
						url: "#",
					},
				],
			},
			{
				title: chinese ? "社区" : "Community",
				url: "#",
				items: [
					{
						title: chinese ? "贡献指南" : "Contribution Guide",
						url: "#",
					},
				],
			},
		],
	});
</script>

<Sidebar.Root bind:ref {...restProps}>
	<Sidebar.Header>
		<Sidebar.Menu>
			<Sidebar.MenuItem>
				<Sidebar.MenuButton size="lg">
					{#snippet child({ props })}
						<a href="##" {...props}>
							<div
								class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
							>
								<GalleryVerticalEndIcon class="size-4" />
							</div>
							<div class="flex flex-col gap-0.5 leading-none">
								<span class="font-medium">{chinese ? "文档" : "Documentation"}</span>
								<span class="">v1.0.0</span>
							</div>
						</a>
					{/snippet}
				</Sidebar.MenuButton>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
		<SearchForm {chinese} />
	</Sidebar.Header>
	<Sidebar.Content>
		<Sidebar.Group>
			<Sidebar.Menu>
				{#each data.navMain as item, index (item.title)}
					<Collapsible.Root open={index === 1} class="group/collapsible">
						<Sidebar.MenuItem>
							<Collapsible.Trigger>
								{#snippet child({ props })}
									<Sidebar.MenuButton {...props}>
										{item.title}
										<PlusIcon class="ms-auto group-data-[state=open]/collapsible:hidden" />
										<MinusIcon class="ms-auto group-data-[state=closed]/collapsible:hidden" />
									</Sidebar.MenuButton>
								{/snippet}
							</Collapsible.Trigger>
							{#if item.items?.length}
								<Collapsible.Content>
									<Sidebar.MenuSub>
										{#each item.items as subItem (subItem.title)}
											<Sidebar.MenuSubItem>
												<Sidebar.MenuSubButton isActive={subItem.isActive}>
													{#snippet child({ props })}
														<a href={subItem.url} {...props}>{subItem.title}</a>
													{/snippet}
												</Sidebar.MenuSubButton>
											</Sidebar.MenuSubItem>
										{/each}
									</Sidebar.MenuSub>
								</Collapsible.Content>
							{/if}
						</Sidebar.MenuItem>
					</Collapsible.Root>
				{/each}
			</Sidebar.Menu>
		</Sidebar.Group>
	</Sidebar.Content>
	<Sidebar.Rail
		aria-label={chinese ? "切换侧边栏" : "Toggle sidebar"}
		title={chinese ? "切换侧边栏" : "Toggle sidebar"}
	/>
</Sidebar.Root>
