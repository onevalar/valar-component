<script lang="ts">
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import Metadata from "$lib/components/metadata.svelte";
	import { t } from "$lib/i18n/index.js";
	import AppSidebar from "./components/app-sidebar.svelte";
	import ChartAreaInteractive from "./components/chart-area-interactive.svelte";
	import DataTable from "./components/data-table.svelte";
	import SectionCards from "./components/section-cards.svelte";
	import SiteHeader from "./components/site-header.svelte";
	import { data } from "./data.js";
	import MobilePreview from "../mobile-preview.svelte";
	import { copy } from "../copy.js";

	const title = $derived(t("examples.dashboard"));
	const description = $derived(
		copy("A dashboard built using the components.", "用组件搭建的仪表盘。")
	);
</script>

<Metadata
	{title}
	{description}
	ogImage={{
		url: `/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`,
	}}
/>

<MobilePreview example="dashboard" />
<Sidebar.Provider
	class="hidden md:flex"
	style="--sidebar-width: calc(var(--spacing) * 64); --header-height: calc(var(--spacing) * 12 + 1px);"
>
	<AppSidebar variant="sidebar" />
	<Sidebar.Inset>
		<SiteHeader />
		<div class="flex flex-1 flex-col">
			<div class="@container/main flex flex-1 flex-col gap-2">
				<div class="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
					<SectionCards />
					<div class="px-4 lg:px-6">
						<ChartAreaInteractive />
					</div>
					<DataTable {data} />
				</div>
			</div>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
