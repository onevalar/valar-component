<script setup lang="ts">
import { Badge } from "@valar/vue-ui/badge";
import { Button } from "@valar/vue-ui/button";
import { Checkbox } from "@valar/vue-ui/checkbox";
import { Skeleton } from "@valar/vue-ui/skeleton";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@valar/vue-ui/table";
import { computed, ref } from "vue";
import {
	formatUSD,
	sortTableRows,
	type InvoiceRow,
	type TableSortDir,
	type TableSortKey,
} from "../../../groups/data/data";

const props = withDefaults(
	defineProps<{
		rows: InvoiceRow[];
		compact?: boolean;
		loading?: boolean;
		pageSize?: number;
	}>(),
	{ compact: false, loading: false, pageSize: 4 },
);

const emit = defineEmits<{
	sort: [key: TableSortKey, dir: TableSortDir];
	selectChange: [ids: string[]];
	pageChange: [page: number];
}>();

const sortKey = ref<TableSortKey | null>(null);
const sortDir = ref<TableSortDir>("asc");
const selected = ref<Set<string>>(new Set(["INV-101"]));
const page = ref(1);

const sorted = computed(() => sortTableRows(props.rows, sortKey.value, sortDir.value));
const pageCount = computed(() => Math.ceil(sorted.value.length / props.pageSize));
const safePage = computed(() =>
	pageCount.value === 0 ? 1 : Math.min(Math.max(page.value, 1), pageCount.value),
);
const visible = computed(() =>
	sorted.value.slice((safePage.value - 1) * props.pageSize, safePage.value * props.pageSize),
);

const allSelected = computed(
	() => visible.value.length > 0 && visible.value.every((r) => selected.value.has(r.id)),
);
const someSelected = computed(
	() => visible.value.some((r) => selected.value.has(r.id)) && !allSelected.value,
);

const rangeStart = computed(() =>
	sorted.value.length === 0 ? 0 : (safePage.value - 1) * props.pageSize + 1,
);
const rangeEnd = computed(() => Math.min(safePage.value * props.pageSize, sorted.value.length));
const rowClass = computed(() =>
	props.compact ? "dg-tr dg-tr-body dg-tr-compact" : "dg-tr dg-tr-body",
);

function toggleSort(key: TableSortKey) {
	const nextDir: TableSortDir = sortKey.value === key && sortDir.value === "asc" ? "desc" : "asc";
	sortKey.value = key;
	sortDir.value = nextDir;
	page.value = 1;
	emit("sort", key, nextDir);
}

function toggleAll(checked: boolean) {
	const next = new Set(selected.value);
	for (const r of visible.value) {
		if (checked) next.add(r.id);
		else next.delete(r.id);
	}
	selected.value = next;
	emit("selectChange", [...next]);
}

function toggleRow(id: string, checked: boolean) {
	const next = new Set(selected.value);
	if (checked) next.add(id);
	else next.delete(id);
	selected.value = next;
	emit("selectChange", [...next]);
}

function goPage(next: number) {
	const clamped = Math.min(Math.max(next, 1), Math.max(1, pageCount.value));
	page.value = clamped;
	emit("pageChange", clamped);
}

function statusVariant(status: InvoiceRow["status"]) {
	if (status === "Overdue") return "destructive";
	if (status === "Paid") return "secondary";
	return "outline";
}
</script>

<template>
	<div class="dg-root">
		<div class="dg-table-wrap">
			<Table class="dg-table" aria-label="Invoices">
				<TableHeader class="dg-thead">
					<TableRow :class="compact ? 'dg-tr dg-tr-head dg-tr-compact' : 'dg-tr dg-tr-head'">
						<TableHead class="dg-th dg-cell-center" scope="col">
							<Checkbox
								aria-label="Select all rows"
								:model-value="someSelected ? 'indeterminate' : allSelected"
								:disabled="loading || visible.length === 0"
								@update:model-value="toggleAll($event === true)"
							/>
						</TableHead>
						<TableHead
							class="dg-th"
							scope="col"
							:aria-sort="sortKey === 'customer' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'"
						>
							<button
								type="button"
								class="dg-sort-btn"
								:data-active="sortKey === 'customer' ? 'true' : 'false'"
								@click="toggleSort('customer')"
							>
								<span>Customer</span>
								<span
									class="dg-sort-icon"
									:data-desc="sortKey === 'customer' && sortDir === 'desc' ? 'true' : 'false'"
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
							:aria-sort="sortKey === 'amount' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'"
						>
							<button
								type="button"
								class="dg-sort-btn"
								:data-active="sortKey === 'amount' ? 'true' : 'false'"
								@click="toggleSort('amount')"
							>
								<span>Amount</span>
								<span
									class="dg-sort-icon"
									:data-desc="sortKey === 'amount' && sortDir === 'desc' ? 'true' : 'false'"
									aria-hidden="true"
								>
									↕
								</span>
							</button>
						</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody class="dg-tbody">
					<template v-if="loading">
						<TableRow v-for="i in [0, 1, 2, 3]" :key="i" :class="rowClass">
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
					</template>
					<TableRow v-else-if="visible.length === 0">
						<TableCell colspan="4" style="padding: 24px 12px; text-align: center" class="dg-muted">
							No invoices found.
						</TableCell>
					</TableRow>
					<template v-else>
						<TableRow
							v-for="row in visible"
							:key="row.id"
							:class="rowClass"
							:data-selected="selected.has(row.id) ? 'true' : 'false'"
							:data-state="selected.has(row.id) ? 'selected' : undefined"
						>
							<TableCell class="dg-td dg-cell-center">
								<Checkbox
									:aria-label="`Select ${row.customer}`"
									:model-value="selected.has(row.id)"
									@update:model-value="toggleRow(row.id, $event === true)"
								/>
							</TableCell>
							<TableCell class="dg-td" :title="row.customer">{{ row.customer }}</TableCell>
							<TableCell class="dg-td">
								<Badge :variant="statusVariant(row.status)" :data-status="row.status">
									{{ row.status }}
								</Badge>
							</TableCell>
							<TableCell class="dg-td dg-cell-right">{{ formatUSD(row.amount) }}</TableCell>
						</TableRow>
					</template>
				</TableBody>
			</Table>
		</div>

		<div v-if="!loading && sorted.length > 0" class="dg-pagination">
			<span>{{ rangeStart }}–{{ rangeEnd }} of {{ sorted.length }}</span>
			<div class="dg-btn-group">
				<Button
					size="xs"
					variant="outline"
					aria-label="Previous page"
					:disabled="safePage <= 1"
					@click="goPage(safePage - 1)"
				>
					‹
				</Button>
				<Button
					size="xs"
					variant="outline"
					aria-label="Next page"
					:disabled="safePage >= pageCount"
					@click="goPage(safePage + 1)"
				>
					›
				</Button>
			</div>
		</div>
	</div>
</template>
