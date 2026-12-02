<script lang="ts">
	import { untrack } from "svelte";
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import {
		FlexRender,
		type RowSelectionState,
		columnFilteringFeature,
		columnVisibilityFeature,
		createColumnHelper,
		createFilteredRowModel,
		createPaginatedRowModel,
		createSortedRowModel,
		createTable,
		createTableState,
		filterFn_includesString,
		renderComponent,
		renderSnippet,
		rowPaginationFeature,
		rowSelectionFeature,
		rowSortingFeature,
		sortFn_alphanumeric,
		sortFn_text,
		tableFeatures,
	} from "@tanstack/svelte-table";
	import { createRawSnippet } from "svelte";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Table from "$lib/registry/ui/table/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import DataTableActions from "./data-table/data-table-actions.svelte";
	import DataTableCheckbox from "./data-table/data-table-checkbox.svelte";
	import DataTableEmailButton from "./data-table/data-table-email-button.svelte";

	const defaultCopy = {
		failed: "Failed",
		success: "Success",
		processing: "Processing",
		pending: "Pending",
		amount: "Amount",
		email: "Email",
		viewPaymentDetails: "View payment details",
		viewCustomer: "View customer",
		copyPaymentId: "Copy payment ID",
		actions: "Actions",
		openMenu: "Open menu",
		filterByEmail: "Filter by email",
		columns: "Columns",
		noResults: "No results.",
		of: "of",
		rowSSelected: "row(s) selected.",
		previous: "Previous",
		next: "Next",
		selectAll: "Select all",
		selectRow: "Select row",
		status: "Status",
		sortByEmail: "Sort by Email",
		locale: "en-US",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const filterId = $props.id();

	type Payment = {
		id: string;
		amount: number;
		status: "pending" | "processing" | "success" | "failed";
		email: string;
	};

	// New in v9: declare the features this table uses — anything you don't
	// register is tree-shaken out of the bundle.
	const features = tableFeatures({
		columnFilteringFeature,
		columnVisibilityFeature,
		rowPaginationFeature,
		rowSelectionFeature,
		rowSortingFeature,
		filteredRowModel: createFilteredRowModel(),
		paginatedRowModel: createPaginatedRowModel(),
		sortedRowModel: createSortedRowModel(),
		filterFns: { includesString: filterFn_includesString },
		sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
	});

	const columnHelper = createColumnHelper<typeof features, Payment>();

	const data: Payment[] = [
		{
			id: "m5gr84i9",
			amount: 316,
			status: "success",
			email: "ken99@example.com",
		},
		{
			id: "3u1reuv4",
			amount: 242,
			status: "success",
			email: "Abe45@example.com",
		},
		{
			id: "derv1ws0",
			amount: 837,
			status: "processing",
			email: "Monserrat44@example.com",
		},
		{
			id: "5kma53ae",
			amount: 874,
			status: "success",
			email: "Silas22@example.com",
		},
		{
			id: "bhqecj4p",
			amount: 721,
			status: "failed",
			email: "carmella@example.com",
		},
	];

	const columns = untrack(() =>
		columnHelper.columns([
			columnHelper.display({
				id: "select",
				header: ({ table }) =>
					renderComponent(DataTableCheckbox, {
						checked: table.getIsAllPageRowsSelected(),
						indeterminate: table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected(),
						onCheckedChange: (value: boolean) => table.toggleAllPageRowsSelected(!!value),
						"aria-label": copy.selectAll,
					}),
				cell: ({ row }) =>
					renderComponent(DataTableCheckbox, {
						checked: row.getIsSelected(),
						onCheckedChange: (value: boolean) => row.toggleSelected(!!value),
						"aria-label": copy.selectRow,
					}),
				enableSorting: false,
				enableHiding: false,
			}),
			columnHelper.accessor("status", {
				header: copy.status,
				cell: ({ row }) => {
					return renderSnippet(statusCell, { status: row.original.status });
				},
			}),
			columnHelper.accessor("email", {
				header: ({ column }) =>
					renderComponent(DataTableEmailButton, {
						label: copy.email,
						onclick: column.getToggleSortingHandler(),
						"aria-label": copy.sortByEmail,
					}),
				cell: ({ row }) => {
					const emailSnippet = createRawSnippet<[{ email: string }]>((getEmail) => {
						const { email } = getEmail();
						return {
							render: () => `<div class="lowercase">${email}</div>`,
						};
					});

					return renderSnippet(emailSnippet, {
						email: row.original.email,
					});
				},
			}),
			columnHelper.accessor("amount", {
				header: () => {
					return renderSnippet(amountHeader);
				},
				cell: ({ row }) => {
					const formatter = new Intl.NumberFormat(copy.locale, {
						style: "currency",
						currency: "USD",
					});

					const amountCellSnippet = createRawSnippet<[{ amount: number }]>((getAmount) => {
						const { amount } = getAmount();
						const formatted = formatter.format(amount);
						return {
							render: () => `<div class="text-end font-medium">${formatted}</div>`,
						};
					});
					return renderSnippet(amountCellSnippet, {
						amount: row.original.amount,
					});
				},
			}),
			columnHelper.display({
				id: "actions",
				enableHiding: false,
				cell: ({ row }) => renderComponent(DataTableActions, { id: row.original.id, copy }),
			}),
		])
	);

	// Keep row selection outside the table so the rest of the app can read or update it.
	const [rowSelection, setRowSelection] = createTableState<RowSelectionState>({});

	// v9 manages the rest of its state internally — reads like
	// `table.getRowModel()` are rune-reactive, so no `$state` mirrors are needed.
	const table = createTable({
		features,
		get data() {
			return data;
		},
		columns,
		state: {
			get rowSelection() {
				return rowSelection();
			},
		},
		onRowSelectionChange: setRowSelection,
	});
	const emailDirection = $derived(table.getColumn("email")?.getIsSorted());
	const emailSort = $derived(
		emailDirection === "asc" ? "ascending" : emailDirection === "desc" ? "descending" : "none"
	);
</script>

{#snippet statusCell({ status }: { status: Payment["status"] })}
	<div class="capitalize">{copy[status]}</div>
{/snippet}

{#snippet amountHeader()}
	<div class="text-end">{copy.amount}</div>
{/snippet}

<div class="w-full">
	<div class="flex items-center gap-2 py-3">
		<Label for={filterId} class="shrink-0">{copy.filterByEmail}</Label>
		<Input
			id={filterId}
			placeholder="name@example.com"
			value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
			oninput={(e) => table.getColumn("email")?.setFilterValue(e.currentTarget.value)}
			onchange={(e) => {
				table.getColumn("email")?.setFilterValue(e.currentTarget.value);
			}}
			class="max-w-sm"
		/>
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<Button {...props} variant="outline" size="sm" class="ms-auto">
						{copy.columns}
						<ChevronDownIcon />
					</Button>
				{/snippet}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content align="end" class="w-44">
				<DropdownMenu.Group>
					{#each table.getAllColumns().filter((col) => col.getCanHide()) as column (column.id)}
						<DropdownMenu.CheckboxItem
							class="capitalize"
							bind:checked={() => column.getIsVisible(), (v) => column.toggleVisibility(!!v)}
						>
							{copy[column.id as "status" | "email" | "amount"]}
						</DropdownMenu.CheckboxItem>
					{/each}
				</DropdownMenu.Group>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</div>
	<div class="overflow-hidden rounded-[10px] border-[0.5px] border-border bg-card">
		<Table.Root>
			<Table.Header>
				{#each table.getHeaderGroups() as headerGroup (headerGroup.id)}
					<Table.Row>
						{#each headerGroup.headers as header (header.id)}
							<Table.Head aria-sort={header.column.id === "email" ? emailSort : undefined}>
								{#if !header.isPlaceholder}
									<FlexRender {header} />
								{/if}
							</Table.Head>
						{/each}
					</Table.Row>
				{/each}
			</Table.Header>
			<Table.Body>
				{#each table.getRowModel().rows as row (row.id)}
					<Table.Row data-state={row.getIsSelected() && "selected"}>
						{#each row.getVisibleCells() as cell (cell.id)}
							<Table.Cell>
								<FlexRender {cell} />
							</Table.Cell>
						{/each}
					</Table.Row>
				{:else}
					<Table.Row>
						<Table.Cell colspan={columns.length} class="h-24 text-center"
							>{copy.noResults}</Table.Cell
						>
					</Table.Row>
				{/each}
			</Table.Body>
		</Table.Root>
	</div>
	<div class="flex items-center justify-end gap-2 py-3">
		<div class="flex-1 text-xs text-muted-foreground tabular-nums">
			{table.getFilteredSelectedRowModel().rows.length}
			{copy.of}
			{table.getFilteredRowModel().rows.length}
			{copy.rowSSelected}
		</div>
		<div class="flex items-center gap-1.5">
			<Button
				variant="outline"
				size="sm"
				onclick={() => table.previousPage()}
				disabled={!table.getCanPreviousPage()}
			>
				{copy.previous}
			</Button>
			<Button
				variant="outline"
				size="sm"
				onclick={() => table.nextPage()}
				disabled={!table.getCanNextPage()}
			>
				{copy.next}
			</Button>
		</div>
	</div>
</div>
