<script lang="ts">
	import ChartPieIcon from "@lucide/svelte/icons/chart-pie";
	import FrameIcon from "@lucide/svelte/icons/frame";
	import LifeBuoyIcon from "@lucide/svelte/icons/life-buoy";
	import MapIcon from "@lucide/svelte/icons/map";
	import SendIcon from "@lucide/svelte/icons/send";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	const projects = $derived([
		{
			name: chinese ? "设计工程" : "Design Engineering",
			url: "#",
			icon: FrameIcon,
			badge: "24",
		},
		{
			name: chinese ? "销售与市场" : "Sales & Marketing",
			url: "#",
			icon: ChartPieIcon,
			badge: "12",
		},
		{
			name: chinese ? "旅行" : "Travel",
			url: "#",
			icon: MapIcon,
			badge: "3",
		},
		{
			name: chinese ? "支持" : "Support",
			url: "#",
			icon: LifeBuoyIcon,
			badge: "21",
		},
		{
			name: chinese ? "反馈" : "Feedback",
			url: "#",
			icon: SendIcon,
			badge: "8",
		},
	]);
</script>

<Sidebar.Provider>
	<Sidebar.Root>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>{chinese ? "项目" : "Projects"}</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						{#each projects as project (project.name)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton
									class="group-has-[[data-state=open]]/menu-item:bg-sidebar-accent"
								>
									{#snippet child({ props })}
										<a href={project.url} {...props}>
											<project.icon />
											<span>{project.name}</span>
										</a>
									{/snippet}
								</Sidebar.MenuButton>
								<Sidebar.MenuBadge>{project.badge}</Sidebar.MenuBadge>
							</Sidebar.MenuItem>
						{/each}
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>
	</Sidebar.Root>
</Sidebar.Provider>
