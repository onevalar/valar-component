<script lang="ts">
	import { Badge } from "@valar/svelte-ui/badge";
	import { Button } from "@valar/svelte-ui/button";
	import { Checkbox } from "@valar/svelte-ui/checkbox";
	import { Skeleton } from "@valar/svelte-ui/skeleton";
	import {
		Table,
		TableBody,
		TableCell,
		TableHead,
		TableHeader,
		TableRow,
	} from "@valar/svelte-ui/table";
	import {
		formatUSD,
		sortTableRows,
		type InvoiceRow,
		type TableSortDir,
		type TableSortKey,
	} from "../../../groups/data/data";

	let {
		rows,
		compact = false,
		loading = false,
		pageSize = 4,
		onSort,
		onSelectChange,
		onPageChange,
	}: {
		rows: InvoiceRow[];
		compact?: boolean;
		loading?: boolean;
		pageSize?: number;
		onSort?: (key: TableSortKey, dir: TableSortDir) => void;
		onSelectChange?: (ids: string[]) => void;
		onPageChange?: (page: number) => void;
	} = $props();

	let sortKey = $state<TableSortKey | null>(null);
	let sortDir = $state<TableSortDir>("asc");
	let selected = $state<Set<string>>(new Set(["INV-101"]));
	let page = $state(1);

	const sorted = $derived(sortTableRows(rows, sortKey, sortDir));
	const pageCount = $derived(Math.ceil(sorted.length / pageSize));
	const safePage = $derived(pageCount === 0 ? 1 : Math.min(Math.max(page, 1), pageCount));
	const visible = $derived(sorted.slice((safePage - 1) * pageSize, safePage * pageSize));

	const allSelected = $derived(visible.length > 0 && visible.every((r) => selected.has(r.id)));
	const someSelected = $derived(visible.some((r) => selected.has(r.id)) && !allSelected);

	const rangeStart = $derived(sorted.length === 0 ? 0 : (safePage - 1) * pageSize + 1);
	const rangeEnd = $derived(Math.min(safePage * pageSize, sorted.length));
	const rowClass = $derived(compact ? "dg-tr dg-tr-body dg-tr-compact" : "dg-tr dg-tr-body");

	function toggleSort(key: TableSortKey) {
		const nextDir: TableSortDir = sortKey === key && sortDir === "asc" ? "desc" : "asc";
		sortKey = key;
		sortDir = nextDir;
		page = 1;
		onSort?.(key, nextDir);
	}

	function toggleAll(checked: boolean) {
		const next = new Set(selected);
		for (const r of visible) {
			if (checked) next.add(r.id);
			else next.delete(r.id);
		}
		selected = next;
		onSelectChange?.([...next]);
	}

	function toggleRow(id: string, checked: boolean) {
		const next = new Set(selected);
		if (checked) next.add(id);
		else next.delete(id);
		selected = next;
		onSelectChange?.([...next]);
	}

	function goPage(next: number) {
		const clamped = Math.min(Math.max(next, 1), Math.max(1, pageCount));
		page = clamped;
		onPageChange?.(clamped);
	}
</script>

<div class="dg-root">
	<div class="dg-table-wrap">
		<Table class="dg-table" aria-label="Invoices">
			<TableHeader class="dg-thead">
				<TableRow class={compact ? "dg-tr dg-tr-head dg-tr-compact" : "dg-tr dg-tr-head"}>
					<TableHead class="dg-th dg-cell-center" scope="col">
						<Checkbox
							aria-label="Select all rows"
							checked={allSelected}
							indeterminate={someSelected}
							disabled={loading || visible.length === 0}
							onCheckedChange={(v) => toggleAll(v)}
						/>
					</TableHead>
					<TableHead
						class="dg-th"
						scope="col"
						aria-sort={sortKey === "customer" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
					>
						<button
							type="button"
							class="dg-sort-btn"
							data-active={sortKey === "customer" ? "true" : "false"}
							onclick={() => toggleSort("customer")}
						>
							<span>Customer</span>
							<span
								class="dg-sort-icon"
								data-desc={sortKey === "customer" && sortDir === "desc" ? "true" : "false"}
								aria-hidden="true"
							>
								↕
							</span>
						</button>
					</TableHead>
					<TableHead class="dg-th" scope="col">Status</TableHead>
					<TableHead
						class="dg-th dg-cell-right"
						scope="col"
						aria-sort={sortKey === "amount" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
					>
						<button
							type="button"
							class="dg-sort-btn"
							data-active={sortKey === "amount" ? "true" : "false"}
							onclick={() => toggleSort("amount")}
						>
							<span>Amount</span>
							<span
								class="dg-sort-icon"
								data-desc={sortKey === "amount" && sortDir === "desc" ? "true" : "false"}
								aria-hidden="true"
							>
								↕
							</span>
						</button>
					</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody class="dg-tbody">
				{#if loading}
					{#each [0, 1, 2, 3] as i (i)}
						<TableRow class={rowClass}>
							<TableCell class="dg-td dg-cell-center">
								<Skeleton class="dg-skel" style="width: 14px" />
							</TableCell>
							<TableCell class="dg-td">
								<Skeleton class="dg-skel" style="width: 75%" />
							</TableCell>
							<TableCell class="dg-td">
								<Skeleton class="dg-skel" style="width: 44px" />
							</TableCell>
							<TableCell class="dg-td">
								<Skeleton class="dg-skel" style="width: 48px; margin-left: auto" />
							</TableCell>
						</TableRow>
					{/each}
				{:else if visible.length === 0}
					<TableRow>
						<TableCell colspan={4} style="padding: 24px 12px; text-align: center" class="dg-muted">
							No invoices found.
						</TableCell>
					</TableRow>
				{:else}
					{#each visible as row (row.id)}
						{@const isSelected = selected.has(row.id)}
						{@const badgeVariant =
							row.status === "Overdue" ? "destructive" : row.status === "Paid" ? "secondary" : "outline"}
						<TableRow
							class={rowClass}
							data-selected={isSelected ? "true" : "false"}
							data-state={isSelected ? "selected" : undefined}
						>
							<TableCell class="dg-td dg-cell-center">
								<Checkbox
									aria-label="Select {row.customer}"
									checked={isSelected}
									onCheckedChange={(v) => toggleRow(row.id, v)}
								/>
							</TableCell>
							<TableCell class="dg-td" title={row.customer}>{row.customer}</TableCell>
							<TableCell class="dg-td">
								<Badge variant={badgeVariant} data-status={row.status}>{row.status}</Badge>
							</TableCell>
							<TableCell class="dg-td dg-cell-right">{formatUSD(row.amount)}</TableCell>
						</TableRow>
					{/each}
				{/if}
			</TableBody>
		</Table>
	</div>

	{#if !loading && sorted.length > 0}
		<div class="dg-pagination">
			<span>{rangeStart}–{rangeEnd} of {sorted.length}</span>
			<div class="dg-btn-group">
				<Button
					size="xs"
					variant="outline"
					aria-label="Previous page"
					disabled={safePage <= 1}
					onclick={() => goPage(safePage - 1)}
				>
					‹
				</Button>
				<Button
					size="xs"
					variant="outline"
					aria-label="Next page"
					disabled={safePage >= pageCount}
					onclick={() => goPage(safePage + 1)}
				>
					›
				</Button>
			</div>
		</div>
	{/if}
</div>
