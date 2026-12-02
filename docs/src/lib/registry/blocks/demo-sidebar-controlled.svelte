<script lang="ts">
	import ChartPieIcon from "@lucide/svelte/icons/chart-pie";
	import FrameIcon from "@lucide/svelte/icons/frame";
	import LifeBuoyIcon from "@lucide/svelte/icons/life-buoy";
	import MapIcon from "@lucide/svelte/icons/map";
	import PanelLeftCloseIcon from "@lucide/svelte/icons/panel-left-close";
	import PanelLeftOpenIcon from "@lucide/svelte/icons/panel-left-open";
	import SendIcon from "@lucide/svelte/icons/send";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	const projects = $derived([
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
		{
			name: chinese ? "支持" : "Support",
			url: "#",
			icon: LifeBuoyIcon,
		},
		{
			name: chinese ? "反馈" : "Feedback",
			url: "#",
			icon: SendIcon,
		},
	]);

	let open = $state(true);
</script>

<Sidebar.Provider bind:open={() => open, (v) => (open = v)}>
	<Sidebar.Root>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>{chinese ? "项目" : "Projects"}</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						{#each projects as project (project.name)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton>
									{#snippet child({ props })}
										<a href={project.url} {...props}>
											<project.icon />
											<span>{project.name}</span>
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
			<Button onclick={() => (open = !open)} size="sm" variant="ghost">
				{#if open}
					<PanelLeftCloseIcon />
				{:else}
					<PanelLeftOpenIcon />
				{/if}
				<span
					>{open
						? chinese
							? "关闭侧边栏"
							: "Close Sidebar"
						: chinese
							? "打开侧边栏"
							: "Open Sidebar"}</span
				>
			</Button>
		</header>
	</Sidebar.Inset>
</Sidebar.Provider>
