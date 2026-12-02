<script lang="ts">
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	const items = $derived([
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
	]);
</script>

<Sidebar.Provider>
	<Sidebar.Root>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						{#each items as item, index (index)}
							<Collapsible.Root class="group/collapsible" open={index === 0}>
								<Sidebar.MenuItem>
									<Collapsible.Trigger>
										{#snippet child({ props })}
											<Sidebar.MenuButton {...props}>
												<span>{item.title}</span>
												<ChevronRightIcon
													class="ms-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
												/>
											</Sidebar.MenuButton>
										{/snippet}
									</Collapsible.Trigger>
									<Collapsible.Content>
										<Sidebar.MenuSub>
											{#each item.items as subItem, subIndex (subIndex)}
												<Sidebar.MenuSubItem>
													<Sidebar.MenuSubButton>
														{#snippet child({ props })}
															<a href={subItem.url} {...props}>
																<span>{subItem.title}</span>
															</a>
														{/snippet}
													</Sidebar.MenuSubButton>
												</Sidebar.MenuSubItem>
											{/each}
										</Sidebar.MenuSub>
									</Collapsible.Content>
								</Sidebar.MenuItem>
							</Collapsible.Root>
						{/each}
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>
	</Sidebar.Root>
</Sidebar.Provider>
