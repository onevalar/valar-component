<script lang="ts" module>
	import BookOpenIcon from "@lucide/svelte/icons/book-open";
	import BotIcon from "@lucide/svelte/icons/bot";
	import CommandIcon from "@lucide/svelte/icons/command";
	import FrameIcon from "@lucide/svelte/icons/frame";
	import LifeBuoyIcon from "@lucide/svelte/icons/life-buoy";
	import MapIcon from "@lucide/svelte/icons/map";
	import PieChartIcon from "@lucide/svelte/icons/pie-chart";
	import SendIcon from "@lucide/svelte/icons/send";
	import Settings2Icon from "@lucide/svelte/icons/settings-2";
	import SquareTerminalIcon from "@lucide/svelte/icons/square-terminal";
</script>

<script lang="ts">
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import NavMain from "./nav-main.svelte";
	import NavProjects from "./nav-projects.svelte";
	import NavSecondary from "./nav-secondary.svelte";
	import NavUser from "./nav-user.svelte";
	import type { ComponentProps } from "svelte";

	let {
		chinese = false,
		ref = $bindable(null),
		...restProps
	}: ComponentProps<typeof Sidebar.Root> & { chinese?: boolean } = $props();

	const data = $derived({
		user: {
			name: "Valar",
			email: "m@example.com",
			avatar: "/favicon.svg",
		},
		navMain: [
			{
				title: chinese ? "试验场" : "Playground",
				url: "#",
				icon: SquareTerminalIcon,
				isActive: true,
				items: [
					{
						title: chinese ? "历史记录" : "History",
						url: "#",
					},
					{
						title: chinese ? "星标" : "Starred",
						url: "#",
					},
					{
						title: chinese ? "设置" : "Settings",
						url: "#",
					},
				],
			},
			{
				title: chinese ? "模型" : "Models",
				url: "#",
				icon: BotIcon,
				items: [
					{
						title: "Genesis",
						url: "#",
					},
					{
						title: chinese ? "探索" : "Explorer",
						url: "#",
					},
					{
						title: "Quantum",
						url: "#",
					},
				],
			},
			{
				title: chinese ? "文档" : "Documentation",
				url: "#",
				icon: BookOpenIcon,
				items: [
					{
						title: chinese ? "简介" : "Introduction",
						url: "#",
					},
					{
						title: chinese ? "开始使用" : "Get Started",
						url: "#",
					},
					{
						title: chinese ? "教程" : "Tutorials",
						url: "#",
					},
					{
						title: chinese ? "更新日志" : "Changelog",
						url: "#",
					},
				],
			},
			{
				title: chinese ? "设置" : "Settings",
				url: "#",
				icon: Settings2Icon,
				items: [
					{
						title: chinese ? "常规" : "General",
						url: "#",
					},
					{
						title: chinese ? "团队" : "Team",
						url: "#",
					},
					{
						title: chinese ? "账单" : "Billing",
						url: "#",
					},
					{
						title: chinese ? "限额" : "Limits",
						url: "#",
					},
				],
			},
		],
		navSecondary: [
			{
				title: chinese ? "支持" : "Support",
				url: "#",
				icon: LifeBuoyIcon,
			},
			{
				title: chinese ? "反馈" : "Feedback",
				url: "#",
				icon: SendIcon,
			},
		],
		projects: [
			{
				name: chinese ? "设计工程" : "Design Engineering",
				url: "#",
				icon: FrameIcon,
			},
			{
				name: chinese ? "销售与市场" : "Sales & Marketing",
				url: "#",
				icon: PieChartIcon,
			},
			{
				name: chinese ? "旅行" : "Travel",
				url: "#",
				icon: MapIcon,
			},
		],
	});
</script>

<Sidebar.Root
	bind:ref
	class="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
	{...restProps}
>
	<Sidebar.Header>
		<Sidebar.Menu>
			<Sidebar.MenuItem>
				<Sidebar.MenuButton size="lg">
					{#snippet child({ props })}
						<a href="##" {...props}>
							<div
								class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
							>
								<CommandIcon class="size-4" />
							</div>
							<div class="grid flex-1 text-start text-sm leading-tight">
								<span class="truncate font-medium">Acme Inc</span>
								<span class="truncate text-xs">{chinese ? "企业版" : "Enterprise"}</span>
							</div>
						</a>
					{/snippet}
				</Sidebar.MenuButton>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
	</Sidebar.Header>
	<Sidebar.Content>
		<NavMain {chinese} items={data.navMain} />
		<NavProjects {chinese} projects={data.projects} />
		<NavSecondary items={data.navSecondary} class="mt-auto" />
	</Sidebar.Content>
	<Sidebar.Footer>
		<NavUser {chinese} user={data.user} />
	</Sidebar.Footer>
</Sidebar.Root>
