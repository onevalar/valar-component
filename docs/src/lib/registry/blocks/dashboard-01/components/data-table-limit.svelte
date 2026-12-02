<script lang="ts">
	import { toast } from "svelte-sonner";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { documentLabel } from "./document-label.js";
	import type { DashboardTableFeatures } from "./data-table-features.js";
	import type { Schema } from "./schemas.js";
	import type { Row } from "@tanstack/svelte-table";

	let {
		chinese = false,
		row,
	}: { row: Row<DashboardTableFeatures, Schema> } & { chinese?: boolean } = $props();
</script>

<form
	onsubmit={(e) => {
		e.preventDefault();
		toast.promise(new Promise((resolve) => setTimeout(resolve, 1000)), {
			loading: chinese
				? `正在保存${documentLabel(row.original.header, true)}`
				: `Saving ${row.original.header}`,
			success: chinese ? "已完成" : "Done",
			error: chinese ? "出错了" : "Error",
		});
	}}
>
	<Label for="{row.original.id}-limit" class="sr-only">{chinese ? "上限" : "Limit"}</Label>
	<Input
		class="h-8 w-16 border-transparent bg-transparent text-end shadow-none hover:bg-input/30 focus-visible:border focus-visible:bg-background dark:bg-transparent dark:hover:bg-input/30 dark:focus-visible:bg-input/30"
		value={row.original.limit}
		id="{row.original.id}-limit"
	/>
</form>
