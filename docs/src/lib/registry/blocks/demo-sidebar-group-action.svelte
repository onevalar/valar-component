<script lang="ts">
	import ChartPieIcon from "@lucide/svelte/icons/chart-pie";
	import FrameIcon from "@lucide/svelte/icons/frame";
	import MapIcon from "@lucide/svelte/icons/map";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import { toast } from "svelte-sonner";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import { Toaster } from "$lib/registry/ui/sonner/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<Sidebar.Provider>
	<Toaster
		position="bottom-left"
		toastOptions={{
			class: "ms-[160px]",
		}}
	/>
	<Sidebar.Root>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>{chinese ? "项目" : "Projects"}</Sidebar.GroupLabel>
				<Sidebar.GroupAction
					title={chinese ? "添加项目" : "Add Project"}
					onclick={() => toast(chinese ? "你点击了分组操作！" : "You clicked the group action!")}
				>
					<PlusIcon /> <span class="sr-only">{chinese ? "添加项目" : "Add Project"}</span>
				</Sidebar.GroupAction>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						<Sidebar.MenuItem>
							<Sidebar.MenuButton>
								{#snippet child({ props })}
									<a href="##" {...props}>
										<FrameIcon />
										<span>{chinese ? "设计工程" : "Design Engineering"}</span>
									</a>
								{/snippet}
							</Sidebar.MenuButton>
						</Sidebar.MenuItem>
						<Sidebar.MenuItem>
							<Sidebar.MenuButton>
								{#snippet child({ props })}
									<a href="##" {...props}>
										<ChartPieIcon />
										<span>{chinese ? "销售与市场" : "Sales & Marketing"}</span>
									</a>
								{/snippet}
							</Sidebar.MenuButton>
						</Sidebar.MenuItem>
						<Sidebar.MenuItem>
							<Sidebar.MenuButton>
								{#snippet child({ props })}
									<a href="##" {...props}>
										<MapIcon />
										<span>{chinese ? "旅行" : "Travel"}</span>
									</a>
								{/snippet}
							</Sidebar.MenuButton>
						</Sidebar.MenuItem>
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>
	</Sidebar.Root>
</Sidebar.Provider>
