<script lang="ts">
	import CircleCheckFilledIcon from "@tabler/icons-svelte/icons/circle-check-filled";
	import LoaderIcon from "@tabler/icons-svelte/icons/loader";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { documentLabel } from "./document-label.js";
	import type { DashboardTableFeatures } from "./data-table-features.js";
	import type { Schema } from "./schemas.js";
	import type { Row } from "@tanstack/svelte-table";

	let { chinese = false, row }: { chinese?: boolean; row: Row<DashboardTableFeatures, Schema> } =
		$props();
</script>

<Badge variant="outline" class="px-1.5 text-muted-foreground">
	{#if row.original.status === "Done"}
		<CircleCheckFilledIcon class="fill-chart-2" />
	{:else}
		<LoaderIcon />
	{/if}
	{documentLabel(row.original.status, chinese)}
</Badge>
