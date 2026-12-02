<script lang="ts" module>
	import AudioWaveformIcon from "@lucide/svelte/icons/audio-waveform";
	import BlocksIcon from "@lucide/svelte/icons/blocks";
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import CommandIcon from "@lucide/svelte/icons/command";
	import HouseIcon from "@lucide/svelte/icons/house";
	import InboxIcon from "@lucide/svelte/icons/inbox";
	import MessageCircleQuestionIcon from "@lucide/svelte/icons/message-circle-question";
	import SearchIcon from "@lucide/svelte/icons/search";
	import Settings2Icon from "@lucide/svelte/icons/settings-2";
	import SparklesIcon from "@lucide/svelte/icons/sparkles";
	import Trash2Icon from "@lucide/svelte/icons/trash-2";
</script>

<script lang="ts">
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import NavFavorites from "./nav-favorites.svelte";
	import NavMain from "./nav-main.svelte";
	import NavSecondary from "./nav-secondary.svelte";
	import NavWorkspaces from "./nav-workspaces.svelte";
	import TeamSwitcher from "./team-switcher.svelte";
	import type { ComponentProps } from "svelte";

	let {
		chinese = false,
		ref = $bindable(null),
		...restProps
	}: ComponentProps<typeof Sidebar.Root> & { chinese?: boolean } = $props();

	// This is sample data.
	const data = $derived({
		teams: [
			{
				name: "Acme Inc",
				logo: CommandIcon,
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
				title: chinese ? "搜索" : "Search",
				url: "#",
				icon: SearchIcon,
			},
			{
				title: chinese ? "询问 AI" : "Ask AI",
				url: "#",
				icon: SparklesIcon,
			},
			{
				title: chinese ? "首页" : "Home",
				url: "#",
				icon: HouseIcon,
				isActive: true,
			},
			{
				title: chinese ? "收件箱" : "Inbox",
				url: "#",
				icon: InboxIcon,
				badge: "10",
			},
		],
		navSecondary: [
			{
				title: chinese ? "日历" : "Calendar",
				url: "#",
				icon: CalendarIcon,
			},
			{
				title: chinese ? "设置" : "Settings",
				url: "#",
				icon: Settings2Icon,
			},
			{
				title: chinese ? "模板" : "Templates",
				url: "#",
				icon: BlocksIcon,
			},
			{
				title: chinese ? "回收站" : "Trash",
				url: "#",
				icon: Trash2Icon,
			},
			{
				title: chinese ? "帮助" : "Help",
				url: "#",
				icon: MessageCircleQuestionIcon,
			},
		],
		favorites: [
			{
				name: chinese ? "项目管理与任务跟踪" : "Project Management & Task Tracking",
				url: "#",
				emoji: "📊",
			},
			{
				name: chinese ? "家庭食谱与膳食计划" : "Family Recipe Collection & Meal Planning",
				url: "#",
				emoji: "🍳",
			},
			{
				name: chinese ? "健身记录与训练计划" : "Fitness Tracker & Workout Routines",
				url: "#",
				emoji: "💪",
			},
			{
				name: chinese ? "读书笔记与书单" : "Book Notes & Reading List",
				url: "#",
				emoji: "📚",
			},
			{
				name: chinese ? "可持续园艺与植物养护" : "Sustainable Gardening Tips & Plant Care",
				url: "#",
				emoji: "🌱",
			},
			{
				name: chinese ? "语言学习进度与资源" : "Language Learning Progress & Resources",
				url: "#",
				emoji: "🗣️",
			},
			{
				name: chinese ? "装修创意与预算记录" : "Home Renovation Ideas & Budget Tracker",
				url: "#",
				emoji: "🏠",
			},
			{
				name: chinese ? "个人财务与投资组合" : "Personal Finance & Investment Portfolio",
				url: "#",
				emoji: "💰",
			},
			{
				name: chinese ? "影视片单与影评" : "Movie & TV Show Watchlist with Reviews",
				url: "#",
				emoji: "🎬",
			},
			{
				name: chinese ? "日常习惯与目标" : "Daily Habit Tracker & Goal Setting",
				url: "#",
				emoji: "✅",
			},
		],
		workspaces: [
			{
				name: chinese ? "个人生活管理" : "Personal Life Management",
				emoji: "🏠",
				pages: [
					{
						name: chinese ? "日记与反思" : "Daily Journal & Reflection",
						url: "#",
						emoji: "📔",
					},
					{
						name: chinese ? "健康记录" : "Health & Wellness Tracker",
						url: "#",
						emoji: "🍏",
					},
					{
						name: chinese ? "个人成长与学习目标" : "Personal Growth & Learning Goals",
						url: "#",
						emoji: "🌟",
					},
				],
			},
			{
				name: chinese ? "职业发展" : "Professional Development",
				emoji: "💼",
				pages: [
					{
						name: chinese ? "职业目标与里程碑" : "Career Objectives & Milestones",
						url: "#",
						emoji: "🎯",
					},
					{
						name: chinese ? "技能学习与训练记录" : "Skill Acquisition & Training Log",
						url: "#",
						emoji: "🧠",
					},
					{
						name: chinese ? "人脉与活动" : "Networking Contacts & Events",
						url: "#",
						emoji: "🤝",
					},
				],
			},
			{
				name: chinese ? "创意项目" : "Creative Projects",
				emoji: "🎨",
				pages: [
					{
						name: chinese ? "写作创意与故事大纲" : "Writing Ideas & Story Outlines",
						url: "#",
						emoji: "✍️",
					},
					{
						name: chinese ? "艺术与设计作品集" : "Art & Design Portfolio",
						url: "#",
						emoji: "🖼️",
					},
					{
						name: chinese ? "作曲与练习日志" : "Music Composition & Practice Log",
						url: "#",
						emoji: "🎵",
					},
				],
			},
			{
				name: chinese ? "家庭管理" : "Home Management",
				emoji: "🏡",
				pages: [
					{
						name: chinese ? "家庭预算与支出记录" : "Household Budget & Expense Tracking",
						url: "#",
						emoji: "💰",
					},
					{
						name: chinese ? "家居维护日程与任务" : "Home Maintenance Schedule & Tasks",
						url: "#",
						emoji: "🔧",
					},
					{
						name: chinese ? "家庭日历与活动规划" : "Family Calendar & Event Planning",
						url: "#",
						emoji: "📅",
					},
				],
			},
			{
				name: chinese ? "旅行与探险" : "Travel & Adventure",
				emoji: "🧳",
				pages: [
					{
						name: chinese ? "行程规划" : "Trip Planning & Itineraries",
						url: "#",
						emoji: "🗺️",
					},
					{
						name: chinese ? "旅行心愿与灵感" : "Travel Bucket List & Inspiration",
						url: "#",
						emoji: "🌎",
					},
					{
						name: chinese ? "旅行日记与相册" : "Travel Journal & Photo Gallery",
						url: "#",
						emoji: "📸",
					},
				],
			},
		],
	});
</script>

<Sidebar.Root bind:ref class="border-e-0" {...restProps}>
	<Sidebar.Header>
		<TeamSwitcher {chinese} teams={data.teams} />
		<NavMain items={data.navMain} />
	</Sidebar.Header>
	<Sidebar.Content>
		<NavFavorites {chinese} favorites={data.favorites} />
		<NavWorkspaces {chinese} workspaces={data.workspaces} />
		<NavSecondary items={data.navSecondary} class="mt-auto" />
	</Sidebar.Content>
	<Sidebar.Rail
		aria-label={chinese ? "切换侧边栏" : "Toggle sidebar"}
		title={chinese ? "切换侧边栏" : "Toggle sidebar"}
	/>
</Sidebar.Root>
