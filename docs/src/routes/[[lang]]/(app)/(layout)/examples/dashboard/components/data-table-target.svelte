<script lang="ts">
	import { toast } from "svelte-sonner";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { copy } from "../../copy.js";
	import { dashboardLabel } from "../labels.js";
	import type { DashboardTableFeatures } from "./data-table-features.js";
	import type { Schema } from "./schemas.js";
	import type { Row } from "@tanstack/svelte-table";

	let { row }: { row: Row<DashboardTableFeatures, Schema> } = $props();
</script>

<form
	onsubmit={(e) => {
		e.preventDefault();
		toast.promise(new Promise((resolve) => setTimeout(resolve, 1000)), {
			loading: copy(
				`Saving ${row.original.header}`,
				`正在保存${dashboardLabel(row.original.header)}`
			),
			success: copy("Done", "已保存"),
			error: copy("Error", "保存失败"),
		});
	}}
>
	<Label for="{row.original.id}-target" class="sr-only">{copy("Target", "目标")}</Label>
	<Input
		class="h-8 w-16 border-transparent bg-transparent text-end shadow-none hover:bg-input/30 focus-visible:border focus-visible:bg-background dark:bg-transparent dark:hover:bg-input/30 dark:focus-visible:bg-input/30"
		value={row.original.target}
		id="{row.original.id}-target"
	/>
</form>
