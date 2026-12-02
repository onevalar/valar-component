<script lang="ts" module>
	import ArchiveXIcon from "@lucide/svelte/icons/archive-x";
	import FileIcon from "@lucide/svelte/icons/file";
	import InboxIcon from "@lucide/svelte/icons/inbox";
	import SendIcon from "@lucide/svelte/icons/send";
	import Trash2Icon from "@lucide/svelte/icons/trash-2";
</script>

<script lang="ts">
	import CommandIcon from "@lucide/svelte/icons/command";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { useSidebar } from "$lib/registry/ui/sidebar/context.svelte.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import NavUser from "./nav-user.svelte";
	import type { ComponentProps } from "svelte";

	let {
		chinese = false,
		ref = $bindable(null),
		...restProps
	}: ComponentProps<typeof Sidebar.Root> & { chinese?: boolean } = $props();

	// This is sample data
	const data = $derived({
		user: {
			name: "Valar",
			email: "m@example.com",
			avatar: "/favicon.svg",
		},
		navMain: [
			{
				title: chinese ? "收件箱" : "Inbox",
				url: "#",
				icon: InboxIcon,
				isActive: true,
			},
			{
				title: chinese ? "草稿" : "Drafts",
				url: "#",
				icon: FileIcon,
				isActive: false,
			},
			{
				title: chinese ? "已发送" : "Sent",
				url: "#",
				icon: SendIcon,
				isActive: false,
			},
			{
				title: chinese ? "垃圾邮件" : "Junk",
				url: "#",
				icon: ArchiveXIcon,
				isActive: false,
			},
			{
				title: chinese ? "回收站" : "Trash",
				url: "#",
				icon: Trash2Icon,
				isActive: false,
			},
		],
		mails: [
			{
				name: "William Smith",
				email: "williamsmith@example.com",
				subject: chinese ? "明天的会议" : "Meeting Tomorrow",
				date: chinese ? "上午 9:34" : "09:34 AM",
				teaser: chinese
					? "大家好，提醒一下，明天上午十点开会。请准备好项目进展。"
					: "Hi team, just a reminder about our meeting tomorrow at 10 AM.\nPlease come prepared with your project updates.",
			},
			{
				name: "Alice Smith",
				email: "alicesmith@example.com",
				subject: chinese ? "回复：项目进展" : "Re: Project Update",
				date: chinese ? "昨天" : "Yesterday",
				teaser: chinese
					? "感谢更新，进展很顺利！我们约个时间讨论下一步吧。"
					: "Thanks for the update. The progress looks great so far.\nLet's schedule a call to discuss the next steps.",
			},
			{
				name: "Bob Johnson",
				email: "bobjohnson@example.com",
				subject: chinese ? "周末计划" : "Weekend Plans",
				date: chinese ? "两天前" : "2 days ago",
				teaser: chinese
					? "这个周末想组织团队出游，大家想去徒步还是去海边？"
					: "Hey everyone! I'm thinking of organizing a team outing this weekend.\nWould you be interested in a hiking trip or a beach day?",
			},
			{
				name: "Emily Davis",
				email: "emilydavis@example.com",
				subject: chinese ? "回复：预算问题" : "Re: Question about Budget",
				date: chinese ? "两天前" : "2 days ago",
				teaser: chinese
					? "我看过预算数字了。方便通话讨论一下可能的调整吗？"
					: "I've reviewed the budget numbers you sent over.\nCan we set up a quick call to discuss some potential adjustments?",
			},
			{
				name: "Michael Wilson",
				email: "michaelwilson@example.com",
				subject: chinese ? "重要通知" : "Important Announcement",
				date: chinese ? "一周前" : "1 week ago",
				teaser: chinese
					? "请参加周五下午三点的全员会议，我们会分享公司的最新计划。"
					: "Please join us for an all-hands meeting this Friday at 3 PM.\nWe have some exciting news to share about the company's future.",
			},
			{
				name: "Sarah Brown",
				email: "sarahbrown@example.com",
				subject: chinese ? "回复：提案反馈" : "Re: Feedback on Proposal",
				date: chinese ? "一周前" : "1 week ago",
				teaser: chinese
					? "感谢发来提案，我已经审阅过了。我们找时间详细讨论一下？"
					: "Thank you for sending over the proposal. I've reviewed it and have some thoughts.\nCould we schedule a meeting to discuss my feedback in detail?",
			},
			{
				name: "David Lee",
				email: "davidlee@example.com",
				subject: chinese ? "新项目想法" : "New Project Idea",
				date: chinese ? "一周前" : "1 week ago",
				teaser: chinese
					? "我想到了一个新项目，这周有空讨论它的影响和可行性吗？"
					: "I've been brainstorming and came up with an interesting project concept.\nDo you have time this week to discuss its potential impact and feasibility?",
			},
			{
				name: "Olivia Wilson",
				email: "oliviawilson@example.com",
				subject: chinese ? "休假计划" : "Vacation Plans",
				date: chinese ? "一周前" : "1 week ago",
				teaser: chinese
					? "我下个月会休假两周，出发前会更新好所有项目。"
					: "Just a heads up that I'll be taking a two-week vacation next month.\nI'll make sure all my projects are up to date before I leave.",
			},
			{
				name: "James Martin",
				email: "jamesmartin@example.com",
				subject: chinese ? "回复：会议报名" : "Re: Conference Registration",
				date: chinese ? "一周前" : "1 week ago",
				teaser: chinese
					? "我已完成技术大会报名。如果需要其他资料请告诉我。"
					: "I've completed the registration for the upcoming tech conference.\nLet me know if you need any additional information from my end.",
			},
			{
				name: "Sophia White",
				email: "sophiawhite@example.com",
				subject: chinese ? "团队聚餐" : "Team Dinner",
				date: chinese ? "一周前" : "1 week ago",
				teaser: chinese
					? "为了庆祝项目成功，我想安排一次团队聚餐。下周五晚有空吗？"
					: "To celebrate our recent project success, I'd like to organize a team dinner.\nAre you available next Friday evening? Please let me know your preferences.",
			},
		],
	});

	let activeIndex = $state(0);
	let mailIndices = $state<number[] | undefined>();
	const mails = $derived(mailIndices?.map((index) => data.mails[index]) ?? data.mails);
	const sidebar = useSidebar();
</script>

<Sidebar.Root
	bind:ref
	collapsible="icon"
	class="overflow-hidden [&>[data-sidebar=sidebar]]:flex-row"
	{...restProps}
>
	<!-- This is the first sidebar -->
	<!-- We disable collapsible and adjust width to icon. -->
	<!-- This will make the sidebar appear as icons. -->
	<Sidebar.Root collapsible="none" class="!w-[calc(var(--sidebar-width-icon)_+_1px)] border-e">
		<Sidebar.Header>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<Sidebar.MenuButton size="lg" class="md:h-8 md:p-0">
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
			<Sidebar.Group>
				<Sidebar.GroupContent class="px-1.5 md:px-0">
					<Sidebar.Menu>
						{#each data.navMain as item, index (index)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton
									tooltipContentProps={{
										hidden: false,
									}}
									onclick={() => {
										activeIndex = index;
										const mail = data.mails.map((_, i) => i).sort(() => Math.random() - 0.5);
										mailIndices = mail.slice(0, Math.max(5, Math.floor(Math.random() * 10) + 1));
										sidebar.setOpen(true);
									}}
									isActive={activeIndex === index}
									class="px-2.5 md:px-2"
								>
									{#snippet tooltipContent()}
										{item.title}
									{/snippet}
									<item.icon />
									<span>{item.title}</span>
								</Sidebar.MenuButton>
							</Sidebar.MenuItem>
						{/each}
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>
		<Sidebar.Footer>
			<NavUser {chinese} user={data.user} />
		</Sidebar.Footer>
	</Sidebar.Root>

	<!-- This is the second sidebar -->
	<!-- We disable collapsible and let it fill remaining space -->
	<Sidebar.Root collapsible="none" class="hidden flex-1 md:flex">
		<Sidebar.Header class="gap-3.5 border-b p-4">
			<div class="flex w-full items-center justify-between">
				<div class="text-base font-medium text-foreground">
					{data.navMain[activeIndex].title}
				</div>
				<Label class="flex items-center gap-2 text-sm">
					<span>{chinese ? "未读" : "Unreads"}</span>
					<Switch class="shadow-none" />
				</Label>
			</div>
			<Sidebar.Input placeholder={chinese ? "输入以搜索…" : "Type to search..."} />
		</Sidebar.Header>
		<Sidebar.Content>
			<Sidebar.Group class="px-0">
				<Sidebar.GroupContent>
					{#each mails as mail (mail.email)}
						<a
							href="##"
							class="flex flex-col items-start gap-2 border-b p-4 text-sm leading-tight whitespace-nowrap last:border-b-0 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
						>
							<div class="flex w-full items-center gap-2">
								<span>{mail.name}</span>
								<span class="ms-auto text-xs">{mail.date}</span>
							</div>
							<span class="font-medium">{mail.subject}</span>
							<span class="line-clamp-2 w-[260px] text-xs whitespace-break-spaces">
								{mail.teaser}
							</span>
						</a>
					{/each}
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>
	</Sidebar.Root>
</Sidebar.Root>
