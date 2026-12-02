<script lang="ts">
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import HouseIcon from "@lucide/svelte/icons/house";
	import InboxIcon from "@lucide/svelte/icons/inbox";
	import SearchIcon from "@lucide/svelte/icons/search";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	// Menu items.
	const items = $derived([
		{
			title: chinese ? "首页" : "Home",
			url: "#",
			icon: HouseIcon,
		},
		{
			title: chinese ? "收件箱" : "Inbox",
			url: "#",
			icon: InboxIcon,
		},
		{
			title: chinese ? "日历" : "Calendar",
			url: "#",
			icon: CalendarIcon,
		},
		{
			title: chinese ? "搜索" : "Search",
			url: "#",
			icon: SearchIcon,
		},
		{
			title: chinese ? "设置" : "Settings",
			url: "#",
			icon: SettingsIcon,
		},
	]);
</script>

<Sidebar.Provider>
	<Sidebar.Root>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>{chinese ? "应用" : "Application"}</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						{#each items as item (item.title)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton>
									{#snippet child({ props })}
										<a href={item.url} {...props}>
											<item.icon />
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
	</Sidebar.Root>
	<Sidebar.Inset>
		<header class="flex h-12 items-center justify-between px-4">
			<Sidebar.Trigger label={chinese ? "切换侧边栏" : "Toggle sidebar"} />
		</header>
	</Sidebar.Inset>
</Sidebar.Provider>
