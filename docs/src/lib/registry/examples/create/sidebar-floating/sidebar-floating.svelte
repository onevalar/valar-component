<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const data = {
		navMain: [
			{
				get title() {
					return previewCopy("Getting Started", "快速入门");
				},
				url: "#",
				items: [
					{
						get title() {
							return previewCopy("Installation", "安装");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Project Structure", "项目结构");
						},
						url: "#",
					},
				],
			},
			{
				get title() {
					return previewCopy("Build Your Application", "构建应用");
				},
				url: "#",
				items: [
					{
						get title() {
							return previewCopy("Routing", "路由");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Data Fetching", "数据获取");
						},
						url: "#",
						isActive: true,
					},
					{
						get title() {
							return previewCopy("Rendering", "渲染");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Caching", "缓存");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Styling", "样式");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Optimizing", "优化");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Configuring", "配置");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Testing", "测试");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Authentication", "身份验证");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Deploying", "部署");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Upgrading", "升级");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Examples", "示例");
						},
						url: "#",
					},
				],
			},
			{
				get title() {
					return previewCopy("API Reference", "API 参考");
				},
				url: "#",
				items: [
					{
						get title() {
							return previewCopy("Components", "组件");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("File Conventions", "文件约定");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Functions", "函数");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("next.config.js Options", "next.config.js 配置项");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("CLI", "命令行工具");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Edge Runtime", "边缘运行时");
						},
						url: "#",
					},
				],
			},
			{
				get title() {
					return previewCopy("Architecture", "架构");
				},
				url: "#",
				items: [
					{
						get title() {
							return previewCopy("Accessibility", "无障碍访问");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Fast Refresh", "快速刷新");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Next.js Compiler", "Next.js 编译器");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Supported Browsers", "支持的浏览器");
						},
						url: "#",
					},
					{
						title: "Turbopack",
						url: "#",
					},
				],
			},
		],
	};
</script>

<Sidebar.Provider class="bg-background">
	<Sidebar.Root
		mobileTitle={previewCopy("Sidebar", "侧边栏")}
		mobileDescription={previewCopy("Mobile sidebar navigation", "移动端侧边栏导航")}
		mobileCloseLabel={previewCopy("Close", "关闭")}
		variant="floating"
		class="absolute"
	>
		<Sidebar.Header>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<Sidebar.MenuButton size="lg">
						{#snippet child({ props })}
							<a href="/" {...props}>
								<Item.Root class="p-0" size="xs">
									<Item.Content>
										<Item.Title class="text-sm">{previewCopy("Documentation", "文档")}</Item.Title>
										<Item.Description>v1.0.0</Item.Description>
									</Item.Content>
								</Item.Root>
							</a>
						{/snippet}
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Header>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.Menu>
					{#each data.navMain as item (item)}
						<DropdownMenu.Root>
							<Sidebar.MenuItem>
								<DropdownMenu.Trigger>
									{#snippet child({ props })}
										<Sidebar.MenuButton
											class="data-popup-open:bg-sidebar-accent data-popup-open:text-sidebar-accent-foreground"
											{...props}
										>
											{item.title}
											<IconPlaceholder
												lucide="MoreHorizontalIcon"
												tabler="IconDots"
												hugeicons="MoreHorizontalCircle01Icon"
												phosphor="DotsThreeOutlineIcon"
												remixicon="RiMoreLine"
												class="ml-auto"
											/>
										</Sidebar.MenuButton>
									{/snippet}
								</DropdownMenu.Trigger>
								{#if item.items?.length}
									<DropdownMenu.Content side="right" align="start">
										<DropdownMenu.Group>
											{#each item.items as subItem (subItem)}
												<DropdownMenu.Item>
													{#snippet child({ props })}
														<a href={subItem.url} {...props}>{subItem.title}</a>
													{/snippet}
												</DropdownMenu.Item>
											{/each}
										</DropdownMenu.Group>
									</DropdownMenu.Content>
								{/if}
							</Sidebar.MenuItem>
						</DropdownMenu.Root>
					{/each}
				</Sidebar.Menu>
			</Sidebar.Group>
		</Sidebar.Content>
		<Sidebar.Footer>
			<Sidebar.Group>
				<Card.Root size="sm" class="-mx-2">
					<Card.Header>
						<Card.Title class="text-sm"
							>{previewCopy("Subscribe to our newsletter", "订阅我们的通讯")}</Card.Title
						>
						<Card.Description>
							{previewCopy(
								"Opt-in to receive updates and news about the sidebar.",
								"订阅后即可收到有关侧边栏的更新与资讯。"
							)}
						</Card.Description>
					</Card.Header>
					<Card.Content>
						<form>
							<Field.Field>
								<Sidebar.Input type="email" placeholder={previewCopy("Email", "电子邮件")} />
								<Button class="w-full bg-sidebar-primary text-sidebar-primary-foreground" size="sm">
									{previewCopy("Subscribe", "订阅")}
								</Button>
							</Field.Field>
						</form>
					</Card.Content>
				</Card.Root>
			</Sidebar.Group>
		</Sidebar.Footer>
		<Sidebar.Rail
			aria-label={previewCopy("Toggle sidebar", "切换侧边栏")}
			title={previewCopy("Toggle sidebar", "切换侧边栏")}
		/>
	</Sidebar.Root>
	<Sidebar.Inset>
		<header class="flex h-16 shrink-0 items-center gap-2 px-4">
			<Sidebar.Trigger label={previewCopy("Toggle sidebar", "切换侧边栏")} class="-ml-1" />
		</header>
		<div class="flex flex-1 flex-col gap-4 p-4 pt-0">
			<div class="grid auto-rows-min gap-4 md:grid-cols-3">
				<div class="aspect-video rounded-xl bg-muted/50"></div>
				<div class="aspect-video rounded-xl bg-muted/50"></div>
				<div class="aspect-video rounded-xl bg-muted/50"></div>
			</div>
			<div class="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min"></div>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
