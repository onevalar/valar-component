<script lang="ts">
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import AppSidebar from "./components/app-sidebar.svelte";
	import ChartAreaInteractive from "./components/chart-area-interactive.svelte";
	import DataTable from "./components/data-table.svelte";
	import SectionCards from "./components/section-cards.svelte";
	import SiteHeader from "./components/site-header.svelte";
	import data from "./data.js";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<Sidebar.Provider
	style="--sidebar-width: calc(var(--spacing) * 72); --header-height: calc(var(--spacing) * 12);"
>
	<AppSidebar {chinese} variant="inset" />
	<Sidebar.Inset>
		<SiteHeader {chinese} />
		<div class="flex flex-1 flex-col">
			<div class="@container/main flex flex-1 flex-col gap-2">
				<div class="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
					<SectionCards {chinese} />
					<div class="px-4 lg:px-6">
						<ChartAreaInteractive {chinese} />
					</div>
					<DataTable {chinese} {data} />
				</div>
			</div>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
