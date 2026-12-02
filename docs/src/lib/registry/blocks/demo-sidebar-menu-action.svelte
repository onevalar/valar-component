<script lang="ts">
	import ChartPieIcon from "@lucide/svelte/icons/chart-pie";
	import EllipsisIcon from "@lucide/svelte/icons/ellipsis";
	import FrameIcon from "@lucide/svelte/icons/frame";
	import LifeBuoyIcon from "@lucide/svelte/icons/life-buoy";
	import MapIcon from "@lucide/svelte/icons/map";
	import SendIcon from "@lucide/svelte/icons/send";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";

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
								<DropdownMenu.Root>
									<DropdownMenu.Trigger>
										{#snippet child({ props })}
											<Sidebar.MenuAction {...props}>
												<EllipsisIcon />
												<span class="sr-only">{chinese ? "更多" : "More"}</span>
											</Sidebar.MenuAction>
										{/snippet}
									</DropdownMenu.Trigger>
									<DropdownMenu.Content side="right" align="start">
										<DropdownMenu.Item>
											<span>{chinese ? "编辑项目" : "Edit Project"}</span>
										</DropdownMenu.Item>
										<DropdownMenu.Item>
											<span>{chinese ? "删除项目" : "Delete Project"}</span>
										</DropdownMenu.Item>
									</DropdownMenu.Content>
								</DropdownMenu.Root>
							</Sidebar.MenuItem>
						{/each}
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>
	</Sidebar.Root>
</Sidebar.Provider>
