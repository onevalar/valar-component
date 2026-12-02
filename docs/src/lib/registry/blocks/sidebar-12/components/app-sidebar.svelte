<script lang="ts">
	import PlusIcon from "@lucide/svelte/icons/plus";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import Calendars from "./calendars.svelte";
	import DatePicker from "./date-picker.svelte";
	import NavUser from "./nav-user.svelte";
	import type { ComponentProps } from "svelte";

	let {
		chinese = false,
		ref = $bindable(null),
		...restProps
	}: ComponentProps<typeof Sidebar.Root> & { chinese?: boolean } = $props();

	// This is sample data.
	const data = $derived({
		user: {
			name: "Valar",
			email: "m@example.com",
			avatar: "/favicon.svg",
		},
		calendars: [
			{
				name: chinese ? "我的日历" : "My Calendars",
				items: [
					chinese ? "个人" : "Personal",
					chinese ? "工作" : "Work",
					chinese ? "家庭" : "Family",
				],
			},
			{
				name: chinese ? "收藏夹" : "Favorites",
				items: [chinese ? "节假日" : "Holidays", chinese ? "生日" : "Birthdays"],
			},
			{
				name: chinese ? "其他" : "Other",
				items: [
					chinese ? "旅行" : "Travel",
					chinese ? "提醒事项" : "Reminders",
					chinese ? "截止日期" : "Deadlines",
				],
			},
		],
	});
</script>

<Sidebar.Root bind:ref {...restProps}>
	<Sidebar.Header class="h-16 border-b border-sidebar-border">
		<NavUser {chinese} user={data.user} />
	</Sidebar.Header>
	<Sidebar.Content>
		<DatePicker {chinese} />
		<Sidebar.Separator class="mx-0" />
		<Calendars calendars={data.calendars} />
	</Sidebar.Content>
	<Sidebar.Footer>
		<Sidebar.Menu>
			<Sidebar.MenuItem>
				<Sidebar.MenuButton>
					<PlusIcon />
					<span>{chinese ? "新建日历" : "New Calendar"}</span>
				</Sidebar.MenuButton>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
	</Sidebar.Footer>
	<Sidebar.Rail
		aria-label={chinese ? "切换侧边栏" : "Toggle sidebar"}
		title={chinese ? "切换侧边栏" : "Toggle sidebar"}
	/>
</Sidebar.Root>
