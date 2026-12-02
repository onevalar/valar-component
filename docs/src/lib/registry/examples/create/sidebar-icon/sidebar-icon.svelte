<script lang="ts">
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { buttonVariants } from "$lib/registry/ui/button/button.svelte";
	import { cn } from "$lib/utils.js";

	const data = {
		user: {
			name: "Valar",
			email: "m@example.com",
			avatar: "/favicon.svg",
		},
		teams: [
			{
				name: "Acme Inc",
				get plan() {
					return previewCopy("Enterprise", "企业版");
				},
			},
			{
				name: "Acme Corp.",
				get plan() {
					return previewCopy("Startup", "创业团队版");
				},
			},
			{
				name: "Evil Corp.",
				get plan() {
					return previewCopy("Free", "免费版");
				},
			},
		],
		navMain: [
			{
				get title() {
					return previewCopy("Playground", "试验场");
				},
				url: "#",
				icon: iconPlayground,
				isActive: true,
				items: [
					{
						get title() {
							return previewCopy("History", "历史记录");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Starred", "已加星标");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Settings", "设置");
						},
						url: "#",
					},
				],
			},
			{
				get title() {
					return previewCopy("Models", "模型");
				},
				url: "#",
				icon: iconModels,
				items: [
					{
						title: "Genesis",
						url: "#",
					},
					{
						title: "Explorer",
						url: "#",
					},
					{
						title: "Quantum",
						url: "#",
					},
				],
			},
			{
				get title() {
					return previewCopy("Documentation", "文档");
				},
				url: "#",
				icon: iconDocumentation,
				items: [
					{
						get title() {
							return previewCopy("Introduction", "简介");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Get Started", "开始使用");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Tutorials", "教程");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Changelog", "更新日志");
						},
						url: "#",
					},
				],
			},
			{
				get title() {
					return previewCopy("Settings", "设置");
				},
				url: "#",
				icon: iconSettings,
				items: [
					{
						get title() {
							return previewCopy("General", "通用");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Team", "团队");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Billing", "账单");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Limits", "限额");
						},
						url: "#",
					},
				],
			},
		],
		projects: [
			{
				get name() {
					return previewCopy("Design Engineering", "设计工程");
				},
				url: "#",
				icon: iconDesignEngineering,
			},
			{
				get name() {
					return previewCopy("Sales & Marketing", "销售与营销");
				},
				url: "#",
				icon: iconSalesMarketing,
			},
			{
				get name() {
					return previewCopy("Travel", "旅行");
				},
				url: "#",
				icon: iconTravel,
			},
		],
	};

	let activeTeam = $state(data.teams[0]);
</script>

<Sidebar.Provider>
	<Sidebar.Root
		mobileTitle={previewCopy("Sidebar", "侧边栏")}
		mobileDescription={previewCopy("Mobile sidebar navigation", "移动端侧边栏导航")}
		mobileCloseLabel={previewCopy("Close", "关闭")}
		collapsible="icon"
		class="absolute"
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
									<div class={cn(buttonVariants({ size: "icon-sm" }), "size-8")}>
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
											<rect width="256" height="256" fill="none"></rect>
											<line
												x1="208"
												y1="128"
												x2="128"
												y2="208"
												fill="none"
												stroke="currentColor"
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="32"
											></line>
											<line
												x1="192"
												y1="40"
												x2="40"
												y2="192"
												fill="none"
												stroke="currentColor"
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="32"
											></line>
										</svg>
									</div>
									<div class="grid flex-1 text-left text-sm leading-tight">
										<span class="truncate font-medium">{activeTeam.name}</span>
										<span class="truncate text-xs">{activeTeam.plan}</span>
									</div>
									<IconPlaceholder
										lucide="ChevronsUpDownIcon"
										tabler="IconSelector"
										hugeicons="UnfoldMoreIcon"
										phosphor="CaretUpDownIcon"
										remixicon="RiArrowUpDownLine"
									/>
								</Sidebar.MenuButton>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content>
							<DropdownMenu.Group>
								<DropdownMenu.Label>{previewCopy("Teams", "团队")}</DropdownMenu.Label>
							</DropdownMenu.Group>
							<DropdownMenu.Group>
								{#each data.teams as team (team)}
									<DropdownMenu.Item onclick={() => (activeTeam = team)}>
										{team.name}
									</DropdownMenu.Item>
								{/each}
							</DropdownMenu.Group>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Header>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>{previewCopy("Platform", "平台")}</Sidebar.GroupLabel>
				<Sidebar.Menu>
					{#each data.navMain as item (item)}
						<Collapsible.Root open={item.isActive} class="group/collapsible">
							{#snippet child({ props })}
								<Sidebar.MenuItem {...props}>
									<Collapsible.Trigger>
										{#snippet child({ props })}
											<Sidebar.MenuButton tooltipContent={item.title} {...props}>
												{@render item.icon?.()}
												<span>{item.title}</span>
												<IconPlaceholder
													lucide="ChevronRightIcon"
													tabler="IconChevronRight"
													hugeicons="ArrowRight01Icon"
													phosphor="CaretRightIcon"
													remixicon="RiArrowRightSLine"
													class="ml-auto transition-transform duration-100 group-data-[state=open]/collapsible:rotate-90"
												/>
											</Sidebar.MenuButton>
										{/snippet}
									</Collapsible.Trigger>
									<Collapsible.Content>
										<Sidebar.MenuSub>
											{#each item.items ?? [] as subItem (subItem)}
												<Sidebar.MenuSubItem>
													<Sidebar.MenuSubButton>
														{#snippet child({ props })}
															<a href={subItem.url} {...props}>{subItem.title}</a>
														{/snippet}
													</Sidebar.MenuSubButton>
												</Sidebar.MenuSubItem>
											{/each}
										</Sidebar.MenuSub>
									</Collapsible.Content>
								</Sidebar.MenuItem>
							{/snippet}
						</Collapsible.Root>
					{/each}
				</Sidebar.Menu>
			</Sidebar.Group>
			<Sidebar.Group class="group-data-[collapsible=icon]:hidden">
				<Sidebar.GroupLabel>{previewCopy("Projects", "项目")}</Sidebar.GroupLabel>
				<Sidebar.Menu>
					{#each data.projects as item (item)}
						<Sidebar.MenuItem>
							<Sidebar.MenuButton>
								{#snippet child({ props })}
									<a href={item.url} {...props}>
										{@render item.icon?.()}
										{item.name}
									</a>
								{/snippet}
							</Sidebar.MenuButton>
						</Sidebar.MenuItem>
					{/each}
				</Sidebar.Menu>
			</Sidebar.Group>
		</Sidebar.Content>
		<Sidebar.Footer>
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
									<Avatar.Root>
										<Avatar.Image src={data.user.avatar} alt={data.user.name} />
										<Avatar.Fallback class="rounded-lg">CN</Avatar.Fallback>
									</Avatar.Root>
									<div class="grid flex-1 text-left text-sm leading-tight">
										<span class="truncate font-medium">{data.user.name}</span>
										<span class="truncate text-xs">{data.user.email}</span>
									</div>
									<IconPlaceholder
										lucide="ChevronsUpDownIcon"
										tabler="IconSelector"
										hugeicons="UnfoldMoreIcon"
										phosphor="CaretUpDownIcon"
										remixicon="RiArrowUpDownLine"
									/>
								</Sidebar.MenuButton>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content>
							<DropdownMenu.Group>
								<DropdownMenu.Label>
									<Item.Root size="xs">
										<Item.Media>
											<Avatar.Root>
												<Avatar.Image src={data.user.avatar} alt={data.user.name} />
												<Avatar.Fallback>CN</Avatar.Fallback>
											</Avatar.Root>
										</Item.Media>
										<Item.Content>
											<Item.Title>{data.user.name}</Item.Title>
											<Item.Description>{data.user.email}</Item.Description>
										</Item.Content>
									</Item.Root>
								</DropdownMenu.Label>
							</DropdownMenu.Group>
							<DropdownMenu.Separator />
							<DropdownMenu.Group>
								<DropdownMenu.Item>{previewCopy("Account", "账户")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Billing", "账单")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Settings", "设置")}</DropdownMenu.Item>
							</DropdownMenu.Group>
							<DropdownMenu.Separator />
							<DropdownMenu.Group>
								<DropdownMenu.Item>{previewCopy("Log out", "退出登录")}</DropdownMenu.Item>
							</DropdownMenu.Group>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Footer>
		<Sidebar.Rail
			aria-label={previewCopy("Toggle sidebar", "切换侧边栏")}
			title={previewCopy("Toggle sidebar", "切换侧边栏")}
		/>
	</Sidebar.Root>
	<Sidebar.Inset>
		<header
			class="flex h-16 shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12"
		>
			<div class="flex items-center gap-2 px-4">
				<Sidebar.Trigger label={previewCopy("Toggle sidebar", "切换侧边栏")} class="-ml-1" />
			</div>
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

{#snippet iconPlayground()}
	<IconPlaceholder
		lucide="TerminalSquareIcon"
		tabler="IconTerminal2"
		hugeicons="ComputerTerminalIcon"
		phosphor="TerminalIcon"
		remixicon="RiTerminalBoxLine"
	/>
{/snippet}
{#snippet iconModels()}
	<IconPlaceholder
		lucide="BotIcon"
		tabler="IconRobot"
		hugeicons="RoboticIcon"
		phosphor="RobotIcon"
		remixicon="RiRobotLine"
	/>
{/snippet}
{#snippet iconDocumentation()}
	<IconPlaceholder
		lucide="BookOpen"
		tabler="IconBook"
		hugeicons="BookOpen02Icon"
		phosphor="BookOpenIcon"
		remixicon="RiBookOpenLine"
	/>
{/snippet}
{#snippet iconSettings()}
	<IconPlaceholder
		lucide="Settings2Icon"
		tabler="IconSettings"
		hugeicons="Settings05Icon"
		phosphor="GearIcon"
		remixicon="RiSettingsLine"
	/>
{/snippet}
{#snippet iconDesignEngineering()}
	<IconPlaceholder
		lucide="FrameIcon"
		tabler="IconFrame"
		hugeicons="CropIcon"
		phosphor="CropIcon"
		remixicon="RiCropLine"
	/>
{/snippet}
{#snippet iconSalesMarketing()}
	<IconPlaceholder
		lucide="PieChartIcon"
		tabler="IconChartPie"
		hugeicons="PieChartIcon"
		phosphor="ChartPieIcon"
		remixicon="RiPieChartLine"
	/>
{/snippet}
{#snippet iconTravel()}
	<IconPlaceholder
		lucide="MapIcon"
		tabler="IconMap"
		hugeicons="MapsIcon"
		phosphor="MapTrifoldIcon"
		remixicon="RiMapLine"
	/>
{/snippet}
