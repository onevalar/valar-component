<script lang="ts" generics="TData extends RowData">
	import Settings2Icon from "@lucide/svelte/icons/settings-2";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";
	import { copy } from "../../copy.js";
	import type { TasksTableFeatures } from "./data-table-features.js";
	import type { RowData, SvelteTable } from "@tanstack/svelte-table";

	const columnNames: Record<string, string> = { title: "标题", status: "状态", priority: "优先级" };
	let { table }: { table: SvelteTable<TasksTableFeatures, TData> } = $props();
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger
		class={buttonVariants({
			variant: "outline",
			size: "sm",
			class: "ms-auto hidden h-8 lg:flex",
		})}
	>
		<Settings2Icon />
		{copy("View", "视图")}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content>
		<DropdownMenu.Group>
			<DropdownMenu.Label>{copy("Toggle columns", "选择显示的列")}</DropdownMenu.Label>
			<DropdownMenu.Separator />
			{#each table
				.getAllColumns()
				.filter((col) => typeof col.accessorFn !== "undefined" && col.getCanHide()) as column (column.id)}
				<DropdownMenu.CheckboxItem
					bind:checked={() => column.getIsVisible(), (v) => column.toggleVisibility(!!v)}
					class="capitalize"
				>
					{copy(column.id, columnNames[column.id] ?? column.id)}
				</DropdownMenu.CheckboxItem>
			{/each}
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>
