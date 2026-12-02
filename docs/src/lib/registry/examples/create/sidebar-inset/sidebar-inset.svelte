<script lang="ts">
	/* eslint-disable @typescript-eslint/no-explicit-any */
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";

	const data = {
		navMain: [
			{
				get title() {
					return previewCopy("Dashboard", "仪表盘");
				},
				url: "#",
				lucide: "HomeIcon",
				tabler: "IconHome",
				hugeicons: "Home01Icon",
				phosphor: "HouseIcon",
				remixicon: "RiHomeLine",
				isActive: true,
				items: [
					{
						get title() {
							return previewCopy("Overview", "概览");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Analytics", "分析");
						},
						url: "#",
					},
				],
			},
			{
				get title() {
					return previewCopy("Analytics", "分析");
				},
				url: "#",
				lucide: "ChartLineIcon",
				tabler: "IconChartLine",
				hugeicons: "ChartIcon",
				phosphor: "ChartLineIcon",
				remixicon: "RiLineChartLine",
				items: [
					{
						get title() {
							return previewCopy("Reports", "报告");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Metrics", "指标");
						},
						url: "#",
					},
				],
			},
			{
				get title() {
					return previewCopy("Orders", "订单");
				},
				url: "#",
				lucide: "ShoppingBagIcon",
				tabler: "IconShoppingBag",
				hugeicons: "ShoppingBag01Icon",
				phosphor: "BagIcon",
				remixicon: "RiShoppingBagLine",
				items: [
					{
						get title() {
							return previewCopy("All Orders", "所有订单");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Pending", "待处理");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Completed", "已完成");
						},
						url: "#",
					},
				],
			},
			{
				get title() {
					return previewCopy("Products", "产品");
				},
				url: "#",
				lucide: "ShoppingCartIcon",
				tabler: "IconShoppingCart",
				hugeicons: "ShoppingCart01Icon",
				phosphor: "ShoppingCartIcon",
				remixicon: "RiShoppingCartLine",
				items: [
					{
						get title() {
							return previewCopy("All Products", "所有产品");
						},
						url: "#",
					},
					{
						get title() {
							return previewCopy("Categories", "分类");
						},
						url: "#",
					},
				],
			},
			{
				get title() {
					return previewCopy("Invoices", "发票");
				},
				url: "#",
				lucide: "FileIcon",
				tabler: "IconFile",
				hugeicons: "File01Icon",
				phosphor: "FileIcon",
				remixicon: "RiFileLine",
			},
			{
				get title() {
					return previewCopy("Customers", "客户");
				},
				url: "#",
				lucide: "UserIcon",
				tabler: "IconUser",
				hugeicons: "UserIcon",
				phosphor: "UserIcon",
				remixicon: "RiUserLine",
			},
			{
				get title() {
					return previewCopy("Settings", "设置");
				},
				url: "#",
				lucide: "Settings2Icon",
				tabler: "IconSettings",
				hugeicons: "Settings05Icon",
				phosphor: "GearIcon",
				remixicon: "RiSettingsLine",
			},
		],
		navSecondary: [
			{
				get title() {
					return previewCopy("Support", "支持");
				},
				url: "#",
				lucide: "LifeBuoy",
				tabler: "IconLifebuoy",
				hugeicons: "ChartRingIcon",
				phosphor: "LifebuoyIcon",
				remixicon: "RiLifebuoyLine",
			},
			{
				get title() {
					return previewCopy("Feedback", "反馈");
				},
				url: "#",
				lucide: "Send",
				tabler: "IconSend",
				hugeicons: "SentIcon",
				phosphor: "PaperPlaneTiltIcon",
				remixicon: "RiSendPlaneLine",
			},
		],
	};
</script>

<Sidebar.Provider>
	<Sidebar.Root
		mobileTitle={previewCopy("Sidebar", "侧边栏")}
		mobileDescription={previewCopy("Mobile sidebar navigation", "移动端侧边栏导航")}
		mobileCloseLabel={previewCopy("Close", "关闭")}
		variant="inset"
		class="absolute"
	>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>{previewCopy("Dashboard", "仪表盘")}</Sidebar.GroupLabel>
				<Sidebar.Menu>
					{#each data.navMain as item (item)}
						<Collapsible.Root open={item.isActive}>
							{#snippet child({ props })}
								<Sidebar.MenuItem {...props}>
									<Sidebar.MenuButton isActive={item.isActive}>
										{#snippet child({ props })}
											<a href={item.url} {...props}>
												<IconPlaceholder
													lucide={item.lucide as any}
													tabler={item.tabler as any}
													hugeicons={item.hugeicons as any}
													phosphor={item.phosphor as any}
													remixicon={item.remixicon as any}
												/>
												<span>{item.title}</span>
											</a>
										{/snippet}
									</Sidebar.MenuButton>
									{#if item.items?.length}
										<Collapsible.Trigger>
											{#snippet child({ props })}
												<Sidebar.MenuAction class="data-[state=open]:rotate-90" {...props}>
													<IconPlaceholder
														lucide="ChevronRightIcon"
														tabler="IconChevronRight"
														hugeicons="ArrowRight01Icon"
														phosphor="CaretRightIcon"
														remixicon="RiArrowRightSLine"
													/>
													<span class="sr-only">{previewCopy("Toggle", "展开或收起")}</span>
												</Sidebar.MenuAction>
											{/snippet}
										</Collapsible.Trigger>
										<Collapsible.Content>
											<Sidebar.MenuSub>
												{#each item.items as subItem (subItem)}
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
									{/if}
								</Sidebar.MenuItem>
							{/snippet}
						</Collapsible.Root>
					{/each}
				</Sidebar.Menu>
			</Sidebar.Group>
			<Sidebar.Group class="mt-auto">
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						{#each data.navSecondary as item (item)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton size="sm">
									{#snippet child({ props })}
										<a href={item.url} {...props}>
											<IconPlaceholder
												lucide={item.lucide as any}
												tabler={item.tabler as any}
												hugeicons={item.hugeicons as any}
												phosphor={item.phosphor as any}
												remixicon={item.remixicon as any}
											/>
											<span>{item.title}</span>
										</a>
									{/snippet}
								</Sidebar.MenuButton>
							</Sidebar.MenuItem>
						{/each}
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>
		<Sidebar.Rail
			aria-label={previewCopy("Toggle sidebar", "切换侧边栏")}
			title={previewCopy("Toggle sidebar", "切换侧边栏")}
		/>
	</Sidebar.Root>
	<Sidebar.Inset>
		<header class="flex h-16 shrink-0 items-center gap-2 border-b px-4">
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
