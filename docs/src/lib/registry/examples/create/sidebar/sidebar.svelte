<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	const data = {
		versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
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

	let selectedVersion = $state(data.versions[0]);
</script>

<Sidebar.Provider>
	<Sidebar.Root
		mobileTitle={previewCopy("Sidebar", "侧边栏")}
		mobileDescription={previewCopy("Mobile sidebar navigation", "移动端侧边栏导航")}
		mobileCloseLabel={previewCopy("Close", "关闭")}
	>
		<Sidebar.Header>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<DropdownMenu.Root>
						<DropdownMenu.Trigger>
							{#snippet child({ props })}
								<Sidebar.MenuButton
									size="lg"
									class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
									{...props}
								>
									<Item.Root class="p-0" size="xs">
										<Item.Content>
											<Item.Title class="text-sm">{previewCopy("Documentation", "文档")}</Item.Title
											>
											<Item.Description>v{selectedVersion}</Item.Description>
										</Item.Content>
										<Item.Actions>
											<IconPlaceholder
												lucide="ChevronsUpDownIcon"
												tabler="IconSelector"
												hugeicons="UnfoldMoreIcon"
												phosphor="CaretUpDownIcon"
												remixicon="RiArrowUpDownLine"
											/>
										</Item.Actions>
									</Item.Root>
								</Sidebar.MenuButton>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content>
							{#each data.versions as version (version)}
								<DropdownMenu.Item onSelect={() => (selectedVersion = version)}>
									v{version}
									{#if version === selectedVersion}
										<IconPlaceholder
											lucide="CheckIcon"
											tabler="IconCheck"
											hugeicons="Tick02Icon"
											phosphor="CheckIcon"
											remixicon="RiCheckLine"
											class="ml-auto"
										/>
									{/if}
								</DropdownMenu.Item>
							{/each}
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
			<form>
				<Sidebar.Group class="py-0">
					<Sidebar.GroupContent class="relative">
						<Label for="search" class="sr-only">{previewCopy("Search", "搜索")}</Label>
						<Sidebar.Input
							id="search"
							placeholder={previewCopy("Search the docs...", "搜索文档…")}
							class="pl-8"
						/>
						<IconPlaceholder
							lucide="SearchIcon"
							tabler="IconSearch"
							hugeicons="SearchIcon"
							phosphor="MagnifyingGlassIcon"
							remixicon="RiSearchLine"
							class="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none"
						/>
					</Sidebar.GroupContent>
				</Sidebar.Group>
			</form>
		</Sidebar.Header>
		<Sidebar.Content>
			{#each data.navMain as item (item)}
				<Sidebar.Group>
					<Sidebar.GroupLabel>{item.title}</Sidebar.GroupLabel>
					<Sidebar.GroupContent>
						<Sidebar.Menu>
							{#each item.items as subItem (subItem)}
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
				</Sidebar.Group>
			{/each}
		</Sidebar.Content>
		<Sidebar.Rail
			aria-label={previewCopy("Toggle sidebar", "切换侧边栏")}
			title={previewCopy("Toggle sidebar", "切换侧边栏")}
		/>
	</Sidebar.Root>
	<Sidebar.Inset>
		<header class="flex h-16 shrink-0 items-center gap-2 px-4">
			<Sidebar.Trigger label={previewCopy("Toggle sidebar", "切换侧边栏")} class="-ml-1" />
		</header>
		<div class="flex flex-1 flex-col gap-4 p-4">
			<div class="grid auto-rows-min gap-4 md:grid-cols-3">
				<div class="aspect-video rounded-xl bg-muted/50"></div>
				<div class="aspect-video rounded-xl bg-muted/50"></div>
				<div class="aspect-video rounded-xl bg-muted/50"></div>
			</div>
			<div class="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min"></div>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
