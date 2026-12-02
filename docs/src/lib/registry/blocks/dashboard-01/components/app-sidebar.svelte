<script lang="ts">
	import CameraIcon from "@tabler/icons-svelte/icons/camera";
	import ChartBarIcon from "@tabler/icons-svelte/icons/chart-bar";
	import DashboardIcon from "@tabler/icons-svelte/icons/dashboard";
	import DatabaseIcon from "@tabler/icons-svelte/icons/database";
	import FileAiIcon from "@tabler/icons-svelte/icons/file-ai";
	import FileDescriptionIcon from "@tabler/icons-svelte/icons/file-description";
	import FileWordIcon from "@tabler/icons-svelte/icons/file-word";
	import FolderIcon from "@tabler/icons-svelte/icons/folder";
	import HelpIcon from "@tabler/icons-svelte/icons/help";
	import InnerShadowTopIcon from "@tabler/icons-svelte/icons/inner-shadow-top";
	import ListDetailsIcon from "@tabler/icons-svelte/icons/list-details";
	import ReportIcon from "@tabler/icons-svelte/icons/report";
	import SearchIcon from "@tabler/icons-svelte/icons/search";
	import SettingsIcon from "@tabler/icons-svelte/icons/settings";
	import UsersIcon from "@tabler/icons-svelte/icons/users";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import NavDocuments from "./nav-documents.svelte";
	import NavMain from "./nav-main.svelte";
	import NavSecondary from "./nav-secondary.svelte";
	import NavUser from "./nav-user.svelte";
	import type { ComponentProps } from "svelte";

	let {
		chinese = false,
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
				title: chinese ? "概览" : "Dashboard",
				url: "#",
				icon: DashboardIcon,
			},
			{
				title: chinese ? "生命周期" : "Lifecycle",
				url: "#",
				icon: ListDetailsIcon,
			},
			{
				title: chinese ? "分析" : "Analytics",
				url: "#",
				icon: ChartBarIcon,
			},
			{
				title: chinese ? "项目" : "Projects",
				url: "#",
				icon: FolderIcon,
			},
			{
				title: chinese ? "团队" : "Team",
				url: "#",
				icon: UsersIcon,
			},
		],
		navClouds: [
			{
				title: chinese ? "采集" : "Capture",
				icon: CameraIcon,
				isActive: true,
				url: "#",
				items: [
					{
						title: chinese ? "进行中的提案" : "Active Proposals",
						url: "#",
					},
					{
						title: chinese ? "已归档" : "Archived",
						url: "#",
					},
				],
			},
			{
				title: chinese ? "提案" : "Proposal",
				icon: FileDescriptionIcon,
				url: "#",
				items: [
					{
						title: chinese ? "进行中的提案" : "Active Proposals",
						url: "#",
					},
					{
						title: chinese ? "已归档" : "Archived",
						url: "#",
					},
				],
			},
			{
				title: chinese ? "提示词" : "Prompts",
				icon: FileAiIcon,
				url: "#",
				items: [
					{
						title: chinese ? "进行中的提案" : "Active Proposals",
						url: "#",
					},
					{
						title: chinese ? "已归档" : "Archived",
						url: "#",
					},
				],
			},
		],
		navSecondary: [
			{
				title: chinese ? "设置" : "Settings",
				url: "#",
				icon: SettingsIcon,
			},
			{
				title: chinese ? "获取帮助" : "Get Help",
				url: "#",
				icon: HelpIcon,
			},
			{
				title: chinese ? "搜索" : "Search",
				url: "#",
				icon: SearchIcon,
			},
		],
		documents: [
			{
				name: chinese ? "资料库" : "Data Library",
				url: "#",
				icon: DatabaseIcon,
			},
			{
				name: chinese ? "报告" : "Reports",
				url: "#",
				icon: ReportIcon,
			},
			{
				name: chinese ? "写作助手" : "Word Assistant",
				url: "#",
				icon: FileWordIcon,
			},
		],
	});
</script>

<Sidebar.Root collapsible="offcanvas" {...restProps}>
	<Sidebar.Header>
		<Sidebar.Menu>
			<Sidebar.MenuItem>
				<Sidebar.MenuButton class="data-[slot=sidebar-menu-button]:!p-1.5">
					{#snippet child({ props })}
						<a href="##" {...props}>
							<InnerShadowTopIcon class="!size-5" />
							<span class="text-base font-semibold">Acme Inc.</span>
						</a>
					{/snippet}
				</Sidebar.MenuButton>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
	</Sidebar.Header>
	<Sidebar.Content>
		<NavMain {chinese} items={data.navMain} />
		<NavDocuments {chinese} items={data.documents} />
		<NavSecondary items={data.navSecondary} class="mt-auto" />
	</Sidebar.Content>
	<Sidebar.Footer>
		<NavUser {chinese} user={data.user} />
	</Sidebar.Footer>
</Sidebar.Root>
