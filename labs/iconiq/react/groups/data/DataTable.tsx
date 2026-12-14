import { Badge } from "@valar/react-ui/badge";
import { Button } from "@valar/react-ui/button";
import { Checkbox } from "@valar/react-ui/checkbox";
import { Skeleton } from "@valar/react-ui/skeleton";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@valar/react-ui/table";
import { useMemo, useState } from "react";
import {
	formatUSD,
	sortTableRows,
	type InvoiceRow,
	type TableSortDir,
	type TableSortKey,
} from "../../../groups/data/data";

export type DataTableProps = {
	rows: InvoiceRow[];
	compact?: boolean;
	loading?: boolean;
	pageSize?: number;
	onSort?: (key: TableSortKey, dir: TableSortDir) => void;
	onSelectChange?: (ids: string[]) => void;
	onPageChange?: (page: number) => void;
};

export function DataTable({
	rows,
	compact = false,
	loading = false,
	pageSize = 4,
	onSort,
	onSelectChange,
	onPageChange,
}: DataTableProps) {
	const [sortKey, setSortKey] = useState<TableSortKey | null>(null);
	const [sortDir, setSortDir] = useState<TableSortDir>("asc");
	const [selected, setSelected] = useState<Set<string>>(() => new Set(["INV-101"]));
	const [page, setPage] = useState(1);

	const sorted = useMemo(
		() => sortTableRows(rows, sortKey, sortDir),
		[rows, sortKey, sortDir],
	);

	const pageCount = Math.ceil(sorted.length / pageSize);
	const safePage = pageCount === 0 ? 1 : Math.min(Math.max(page, 1), pageCount);
	const visible = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

	const allSelected = visible.length > 0 && visible.every((r) => selected.has(r.id));
	const someSelected = visible.some((r) => selected.has(r.id)) && !allSelected;

	const toggleSort = (key: TableSortKey) => {
		const nextDir: TableSortDir = sortKey === key && sortDir === "asc" ? "desc" : "asc";
		setSortKey(key);
		setSortDir(nextDir);
		setPage(1);
		onSort?.(key, nextDir);
	};

	const toggleAll = (checked: boolean) => {
		setSelected((prev) => {
			const next = new Set(prev);
			for (const r of visible) {
				if (checked) next.add(r.id);
				else next.delete(r.id);
			}
			onSelectChange?.([...next]);
			return next;
		});
	};

	const toggleRow = (id: string, checked: boolean) => {
		setSelected((prev) => {
			const next = new Set(prev);
			if (checked) next.add(id);
			else next.delete(id);
			onSelectChange?.([...next]);
			return next;
		});
	};

	const goPage = (next: number) => {
		const clamped = Math.min(Math.max(next, 1), Math.max(1, pageCount));
		setPage(clamped);
		onPageChange?.(clamped);
	};

	const rangeStart = sorted.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
	const rangeEnd = Math.min(safePage * pageSize, sorted.length);
	const rowClass = compact ? "dg-tr dg-tr-body dg-tr-compact" : "dg-tr dg-tr-body";

	return (
		<div className="dg-root">
			<div className="dg-table-wrap">
				<Table className="dg-table" aria-label="Invoices">
					<TableHeader className="dg-thead">
						<TableRow className={compact ? "dg-tr dg-tr-head dg-tr-compact" : "dg-tr dg-tr-head"}>
							<TableHead className="dg-th dg-cell-center" scope="col">
								<Checkbox
									aria-label="Select all rows"
									checked={someSelected ? "indeterminate" : allSelected}
									disabled={loading || visible.length === 0}
									onCheckedChange={(v) => toggleAll(v === true)}
								/>
							</TableHead>
							<TableHead
								className="dg-th"
								scope="col"
								aria-sort={sortKey === "customer" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
							>
								<button
									type="button"
									className="dg-sort-btn"
									data-active={sortKey === "customer" ? "true" : "false"}
									onClick={() => toggleSort("customer")}
								>
									<span>Customer</span>
									<span
										className="dg-sort-icon"
										data-desc={sortKey === "customer" && sortDir === "desc" ? "true" : "false"}
										aria-hidden="true"
									>
										↕
									</span>
								</button>
							</TableHead>
							<TableHead className="dg-th" scope="col">
								Status
							</TableHead>
							<TableHead
								className="dg-th dg-cell-right"
								scope="col"
								aria-sort={sortKey === "amount" ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
							>
								<button
									type="button"
									className="dg-sort-btn"
									data-active={sortKey === "amount" ? "true" : "false"}
									onClick={() => toggleSort("amount")}
								>
									<span>Amount</span>
									<span
										className="dg-sort-icon"
										data-desc={sortKey === "amount" && sortDir === "desc" ? "true" : "false"}
										aria-hidden="true"
									>
										↕
									</span>
								</button>
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody className="dg-tbody">
						{loading ? (
							[0, 1, 2, 3].map((i) => (
								<TableRow key={i} className={rowClass}>
									<TableCell className="dg-td dg-cell-center">
										<Skeleton className="dg-skel" style={{ width: 14 }} />
									</TableCell>
									<TableCell className="dg-td">
										<Skeleton className="dg-skel" style={{ width: "75%" }} />
									</TableCell>
									<TableCell className="dg-td">
										<Skeleton className="dg-skel" style={{ width: 44 }} />
									</TableCell>
									<TableCell className="dg-td">
										<Skeleton className="dg-skel" style={{ width: 48, marginLeft: "auto" }} />
									</TableCell>
								</TableRow>
							))
						) : visible.length === 0 ? (
							<TableRow>
								<TableCell colSpan={4} style={{ padding: "24px 12px", textAlign: "center" }} className="dg-muted">
									No invoices found.
								</TableCell>
							</TableRow>
						) : (
							visible.map((row) => {
								const isSelected = selected.has(row.id);
								const badgeVariant =
									row.status === "Overdue" ? "destructive" : row.status === "Paid" ? "secondary" : "outline";
								return (
									<TableRow
										key={row.id}
										className={rowClass}
										data-selected={isSelected ? "true" : "false"}
										data-state={isSelected ? "selected" : undefined}
									>
										<TableCell className="dg-td dg-cell-center">
											<Checkbox
												aria-label={`Select ${row.customer}`}
												checked={isSelected}
												onCheckedChange={(v) => toggleRow(row.id, v === true)}
											/>
										</TableCell>
										<TableCell className="dg-td" title={row.customer}>
											{row.customer}
										</TableCell>
										<TableCell className="dg-td">
											<Badge variant={badgeVariant} data-status={row.status}>
												{row.status}
											</Badge>
										</TableCell>
										<TableCell className="dg-td dg-cell-right">{formatUSD(row.amount)}</TableCell>
									</TableRow>
								);
							})
						)}
					</TableBody>
				</Table>
			</div>

			{!loading && sorted.length > 0 && (
				<div className="dg-pagination">
					<span>
						{rangeStart}–{rangeEnd} of {sorted.length}
					</span>
					<div className="dg-btn-group">
						<Button
							size="xs"
							variant="outline"
							aria-label="Previous page"
							disabled={safePage <= 1}
							onClick={() => goPage(safePage - 1)}
						>
							‹
						</Button>
						<Button
							size="xs"
							variant="outline"
							aria-label="Next page"
							disabled={safePage >= pageCount}
							onClick={() => goPage(safePage + 1)}
						>
							›
						</Button>
					</div>
				</div>
			)}
		</div>
	);
}
