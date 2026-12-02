<script lang="ts">
	import CirclePlusFilledIcon from "@tabler/icons-svelte/icons/circle-plus-filled";
	import MailIcon from "@tabler/icons-svelte/icons/mail";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import type { Icon } from "@tabler/icons-svelte";

	let {
		chinese = false,
		items,
	}: { items: { title: string; url: string; icon?: Icon }[] } & { chinese?: boolean } = $props();
</script>

<Sidebar.Group>
	<Sidebar.GroupContent class="flex flex-col gap-2">
		<Sidebar.Menu>
			<Sidebar.MenuItem class="flex items-center gap-2">
				<Sidebar.MenuButton
					class="min-w-8 bg-primary text-primary-foreground duration-200 ease-linear hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground"
					tooltipContent={chinese ? "快速创建" : "Quick create"}
				>
					<CirclePlusFilledIcon />
					<span>{chinese ? "快速创建" : "Quick Create"}</span>
				</Sidebar.MenuButton>
				<Button
					aria-label={chinese ? "收件箱" : "Inbox"}
					size="icon-sm"
					class="group-data-[collapsible=icon]:opacity-0"
					variant="outline"
				>
					<MailIcon />
				</Button>
			</Sidebar.MenuItem>
		</Sidebar.Menu>
		<Sidebar.Menu>
			{#each items as item (item.title)}
				<Sidebar.MenuItem>
					<Sidebar.MenuButton tooltipContent={item.title}>
						{#if item.icon}
							<item.icon />
						{/if}
						<span>{item.title}</span>
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
			{/each}
		</Sidebar.Menu>
	</Sidebar.GroupContent>
</Sidebar.Group>
