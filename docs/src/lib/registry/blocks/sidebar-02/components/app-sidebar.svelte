<script lang="ts">
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import SearchForm from "./search-form.svelte";
	import VersionSwitcher from "./version-switcher.svelte";
	import type { ComponentProps } from "svelte";

	let {
		chinese = false,
		ref = $bindable(null),
		...restProps
	}: ComponentProps<typeof Sidebar.Root> & { chinese?: boolean } = $props();

	// sample data
	const data = $derived({
		versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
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
		<VersionSwitcher {chinese} versions={data.versions} defaultVersion={data.versions[0]} />
		<SearchForm {chinese} />
	</Sidebar.Header>
	<Sidebar.Content class="gap-0">
		<!-- We create a collapsible SidebarGroup for each parent. -->
		{#each data.navMain as item (item.title)}
			<Collapsible.Root title={item.title} open class="group/collapsible">
				<Sidebar.Group>
					<Sidebar.GroupLabel
						class="group/label text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
					>
						{#snippet child({ props })}
							<Collapsible.Trigger {...props}>
								{item.title}
								<ChevronRightIcon
									class="ms-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
								/>
							</Collapsible.Trigger>
						{/snippet}
					</Sidebar.GroupLabel>
					<Collapsible.Content>
						<Sidebar.GroupContent>
							<Sidebar.Menu>
								{#each item.items as subItem (subItem.title)}
									<Sidebar.MenuItem>
										<Sidebar.MenuButton isActive={subItem.isActive}>
											{#snippet child({ props })}
												<a href={subItem.url} {...props}>{subItem.title}</a>
											{/snippet}
										</Sidebar.MenuButton>
									</Sidebar.MenuItem>
								{/each}
							</Sidebar.Menu>
						</Sidebar.GroupContent>
					</Collapsible.Content>
				</Sidebar.Group>
			</Collapsible.Root>
		{/each}
	</Sidebar.Content>
	<Sidebar.Rail
		aria-label={chinese ? "切换侧边栏" : "Toggle sidebar"}
		title={chinese ? "切换侧边栏" : "Toggle sidebar"}
	/>
</Sidebar.Root>
