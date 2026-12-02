<script lang="ts" module>
	import AudioWaveformIcon from "@lucide/svelte/icons/audio-waveform";
	import BookOpenIcon from "@lucide/svelte/icons/book-open";
	import BotIcon from "@lucide/svelte/icons/bot";
	import ChartPieIcon from "@lucide/svelte/icons/chart-pie";
	import CommandIcon from "@lucide/svelte/icons/command";
	import FrameIcon from "@lucide/svelte/icons/frame";
	import GalleryVerticalEndIcon from "@lucide/svelte/icons/gallery-vertical-end";
	import MapIcon from "@lucide/svelte/icons/map";
	import Settings2Icon from "@lucide/svelte/icons/settings-2";
	import SquareTerminalIcon from "@lucide/svelte/icons/square-terminal";
</script>

<script lang="ts">
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import NavMain from "./nav-main.svelte";
	import NavProjects from "./nav-projects.svelte";
	import NavUser from "./nav-user.svelte";
	import TeamSwitcher from "./team-switcher.svelte";
	import type { ComponentProps } from "svelte";

	let {
		chinese = false,
		ref = $bindable(null),
		collapsible = "icon",
		...restProps
	}: ComponentProps<typeof Sidebar.Root> & { chinese?: boolean } = $props();

	// This is sample data.
	const data = $derived({
		user: {
			name: "Valar",
			email: "m@example.com",
			avatar: "/favicon.svg",
		},
		teams: [
			{
				name: "Acme Inc",
				logo: GalleryVerticalEndIcon,
				plan: chinese ? "企业版" : "Enterprise",
			},
			{
				name: "Acme Corp.",
				logo: AudioWaveformIcon,
				plan: chinese ? "初创版" : "Startup",
			},
			{
				name: "Evil Corp.",
				logo: CommandIcon,
				plan: chinese ? "免费版" : "Free",
			},
		],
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
		projects: [
			{
				name: chinese ? "设计工程" : "Design Engineering",
				url: "#",
				icon: FrameIcon,
			},
			{
				name: chinese ? "销售与市场" : "Sales & Marketing",
				url: "#",
				icon: ChartPieIcon,
			},
			{
				name: chinese ? "旅行" : "Travel",
				url: "#",
				icon: MapIcon,
			},
		],
	});
</script>

<Sidebar.Root bind:ref {collapsible} {...restProps}>
	<Sidebar.Header>
		<TeamSwitcher {chinese} teams={data.teams} />
	</Sidebar.Header>
	<Sidebar.Content>
		<NavMain {chinese} items={data.navMain} />
		<NavProjects {chinese} projects={data.projects} />
	</Sidebar.Content>
	<Sidebar.Footer>
		<NavUser {chinese} user={data.user} />
	</Sidebar.Footer>
	<Sidebar.Rail
		aria-label={chinese ? "切换侧边栏" : "Toggle sidebar"}
		title={chinese ? "切换侧边栏" : "Toggle sidebar"}
	/>
</Sidebar.Root>
