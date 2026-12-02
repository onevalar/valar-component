<script lang="ts">
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { documentLabel } from "./document-label.js";
	import type { DashboardTableFeatures } from "./data-table-features.js";
	import type { Schema } from "./schemas.js";
	import type { Row } from "@tanstack/svelte-table";

	let { chinese = false, row }: { chinese?: boolean; row: Row<DashboardTableFeatures, Schema> } =
		$props();
</script>

<div class="w-32">
	<Badge variant="outline" class="px-1.5 text-muted-foreground">
		{documentLabel(row.original.type, chinese)}
	</Badge>
</div>
