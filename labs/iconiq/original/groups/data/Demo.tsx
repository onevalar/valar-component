import { useRef, useState } from "react";
import { BarChart, CartesianGrid, LineChart, XAxis, YAxis } from "recharts";
import { demo, log } from "../../../fixture";
import {
	CHART_DATA,
	CONTRIBUTION_DATA,
	FILE_TREE_DATA,
	SAMPLE_CODE,
	SCROLL_SECTIONS,
	TABLE_ROWS,
	formatUSD,
	getCase,
	sortTableRows,
	type FileTreeNode,
	type TableSortDir,
	type TableSortKey,
} from "../../../groups/data/data";
import "../../../groups/data/style.css";
import {
	ChartBar,
	ChartContainer,
	ChartEmptyState,
	ChartLegend,
	ChartLine,
	ChartTooltip,
	ChartTooltipContent,
	type ChartConfig,
} from "../../registry/charts";
import { CodeBlock } from "../../registry/code-block";
import {
	ContributionGraph,
	ContributionGraphBlock,
	ContributionGraphCalendar,
	ContributionGraphFooter,
	ContributionGraphLegend,
	ContributionGraphTotalCount,
} from "../../registry/contribution-graph";
import { FileTreeFromItems, type FileTreeHandle, type FileTreeNodeData } from "../../registry/file-tree";
import { ScrollProgress } from "../../registry/scroll-progress";
import {
	Table,
	TableBody,
	TableCell,
	TableEmpty,
	TableHead,
	TableHeader,
	TableLoading,
	TablePagination,
	TableRow,
	TableSelectCell,
	TableSelectHead,
	TableSortButton,
} from "../../registry/table";

const chartConfig: ChartConfig = {
	desktop: { label: "Desktop", color: "var(--chart-1)" },
	mobile: { label: "Mobile", color: "var(--chart-2)" },
};

function ChartsOriginal({ activeCase }: { activeCase: string }) {
	const [mode, setMode] = useState<"bar" | "line">(activeCase === "line" ? "line" : "bar");
	if (activeCase === "empty") {
		return (
			<div className="dg-root">
				<ChartEmptyState label="No data available" description="Try adjusting filters or adding data." />
			</div>
		);
	}
	return (
		<div className="dg-root">
			<div className="dg-toolbar">
				<span className="dg-muted">Monthly traffic</span>
				<div className="dg-btn-group">
					<button
						type="button"
						className="dg-btn"
						aria-pressed={mode === "bar"}
						onClick={() => {
							setMode("bar");
							log("mode", "bar");
						}}
					>
						Bar
					</button>
					<button
						type="button"
						className="dg-btn"
						aria-pressed={mode === "line"}
						onClick={() => {
							setMode("line");
							log("mode", "line");
						}}
					>
						Line
					</button>
				</div>
			</div>
			<ChartContainer config={chartConfig} className="min-h-[210px] h-[210px] w-full">
				{mode === "bar" ? (
					<BarChart
						data={CHART_DATA}
						margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
						onClick={(state) => {
							if (state && state.activeLabel) log("select", state.activeLabel);
						}}
					>
						<CartesianGrid vertical={false} />
						<XAxis dataKey="month" tickLine={false} axisLine={false} />
						<YAxis tickLine={false} axisLine={false} />
						<ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
						<ChartLegend />
						<ChartBar dataKey="desktop" fill="var(--color-desktop)" radius={4} seriesIndex={0} />
						<ChartBar dataKey="mobile" fill="var(--color-mobile)" radius={4} seriesIndex={1} />
					</BarChart>
				) : (
					<LineChart
						data={CHART_DATA}
						margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
						onClick={(state) => {
							if (state && state.activeLabel) log("select", state.activeLabel);
						}}
					>
						<CartesianGrid vertical={false} />
						<XAxis dataKey="month" tickLine={false} axisLine={false} />
						<YAxis tickLine={false} axisLine={false} />
						<ChartTooltip content={<ChartTooltipContent indicator="line" />} />
						<ChartLegend />
						<ChartLine
							dataKey="desktop"
							type="monotone"
							stroke="var(--color-desktop)"
							strokeWidth={2}
							dot={{ r: 3 }}
							seriesIndex={0}
						/>
						<ChartLine
							dataKey="mobile"
							type="monotone"
							stroke="var(--color-mobile)"
							strokeWidth={2}
							dot={{ r: 3 }}
							seriesIndex={1}
						/>
					</LineChart>
				)}
			</ChartContainer>
		</div>
	);
}

function ContributionGraphOriginal({ activeCase }: { activeCase: string }) {
	if (activeCase === "empty") {
		return (
			<div className="dg-root">
				<ContributionGraph data={[]}>
					<ContributionGraphCalendar>
						{({ activity, dayIndex, weekIndex }) => (
							<ContributionGraphBlock activity={activity} dayIndex={dayIndex} weekIndex={weekIndex} />
						)}
					</ContributionGraphCalendar>
				</ContributionGraph>
				<div className="dg-empty">
					<p className="dg-empty-title">No contributions</p>
					<p className="dg-empty-desc">Original renders null when data is empty.</p>
				</div>
			</div>
		);
	}
	const minimal = activeCase === "minimal";
	return (
		<div className="dg-root">
			<ContributionGraph
				data={CONTRIBUTION_DATA}
				blockSize={minimal ? 10 : 12}
				blockMargin={minimal ? 3 : 4}
				fontSize={12}
				className="w-full"
			>
				<ContributionGraphCalendar hideMonthLabels={minimal}>
					{({ activity, dayIndex, weekIndex }) => (
						<ContributionGraphBlock
							activity={activity}
							dayIndex={dayIndex}
							weekIndex={weekIndex}
							onClick={() => log("select", activity.date, activity.count)}
						/>
					)}
				</ContributionGraphCalendar>
				<ContributionGraphFooter className="text-xs">
					<ContributionGraphTotalCount />
					<ContributionGraphLegend />
				</ContributionGraphFooter>
			</ContributionGraph>
		</div>
	);
}

function TableOriginal({ activeCase }: { activeCase: string }) {
	const [sortKey, setSortKey] = useState<TableSortKey | null>(null);
	const [sortDir, setSortDir] = useState<TableSortDir>("asc");
	const [selected, setSelected] = useState<Set<string>>(() => new Set(["INV-101"]));
	const [page, setPage] = useState(1);

	const pageSize = 4;
	const rows = activeCase === "empty" ? [] : sortTableRows(TABLE_ROWS, sortKey, sortDir);
	const pageCount = Math.ceil(rows.length / pageSize);
	const visible = rows.slice((page - 1) * pageSize, page * pageSize);

	const allSelected = visible.length > 0 && visible.every((r) => selected.has(r.id));
	const someSelected = visible.some((r) => selected.has(r.id)) && !allSelected;

	const toggleSort = (key: TableSortKey) => {
		const nextDir: TableSortDir = sortKey === key && sortDir === "asc" ? "desc" : "asc";
		setSortKey(key);
		setSortDir(nextDir);
		setPage(1);
		log("sort", key, nextDir);
	};

	const toggleAll = (checked: boolean) => {
		setSelected((prev) => {
			const next = new Set(prev);
			for (const r of visible) {
				if (checked) next.add(r.id);
				else next.delete(r.id);
			}
			log("select", [...next]);
			return next;
		});
	};

	const toggleRow = (id: string, checked: boolean) => {
		setSelected((prev) => {
			const next = new Set(prev);
			if (checked) next.add(id);
			else next.delete(id);
			log("select", [...next]);
			return next;
		});
	};

	const columns = "32px minmax(92px,1fr) 68px 98px";

	return (
		<div className="dg-root">
			<div style={{ maxHeight: 252, overflowY: "auto", width: "100%" }}>
				<Table
					columns={columns}
					size={activeCase === "compact" ? "compact" : "default"}
					stickyHeader
				>
					<TableHeader>
						<TableRow variant="header">
							<TableSelectHead
								checked={allSelected}
								indeterminate={someSelected}
								onCheckedChange={toggleAll}
							/>
							<TableHead sortDirection={sortKey === "customer" ? sortDir : "none"}>
								<TableSortButton
									active={sortKey === "customer"}
									direction={sortDir}
									onClick={() => toggleSort("customer")}
									className="min-h-7 px-1 py-0.5 text-xs"
								>
									Customer
								</TableSortButton>
							</TableHead>
							<TableHead>Status</TableHead>
							<TableHead align="right" sortDirection={sortKey === "amount" ? sortDir : "none"}>
								<TableSortButton
									align="right"
									active={sortKey === "amount"}
									direction={sortDir}
									onClick={() => toggleSort("amount")}
									className="min-h-7 px-1 py-0.5 text-xs"
								>
									Amount
								</TableSortButton>
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{activeCase === "loading" ? (
							<TableLoading rows={4} />
						) : visible.length === 0 ? (
							<TableEmpty>No invoices found.</TableEmpty>
						) : (
							visible.map((row, idx) => (
								<TableRow
									key={row.id}
									index={idx}
									hoverable
									selected={selected.has(row.id)}
								>
									<TableSelectCell
										checked={selected.has(row.id)}
										onCheckedChange={(c) => toggleRow(row.id, c)}
									/>
									<TableCell className="truncate">{row.customer}</TableCell>
									<TableCell>{row.status}</TableCell>
									<TableCell align="right">{formatUSD(row.amount)}</TableCell>
								</TableRow>
							))
						)}
					</TableBody>
				</Table>
			</div>
			{activeCase !== "loading" && rows.length > 0 && (
				<TablePagination
					page={page}
					pageCount={pageCount}
					pageSize={pageSize}
					totalItems={rows.length}
					onPageChange={(next) => {
						setPage(next);
						log("page", next);
					}}
				/>
			)}
		</div>
	);
}

function toIconiqNodes(nodes: FileTreeNode[]): FileTreeNodeData[] {
	return nodes.map((n) => ({
		id: n.id,
		label: n.label,
		disabled: n.disabled,
		highlight: n.highlight,
		children: n.children ? toIconiqNodes(n.children) : undefined,
	}));
}

const ICONIQ_TREE_ITEMS = toIconiqNodes(FILE_TREE_DATA);

function FileTreeOriginal({ activeCase }: { activeCase: string }) {
	const treeRef = useRef<FileTreeHandle>(null);
	const [query, setQuery] = useState(activeCase === "empty" ? "zzzz-missing" : "");

	return (
		<div className="dg-root">
			<div className="dg-toolbar">
				<input
					type="search"
					className="dg-input"
					placeholder="Filter files..."
					aria-label="Filter files"
					value={query}
					onChange={(e) => {
						setQuery(e.target.value);
						log("search", e.target.value);
					}}
				/>
				<div className="dg-btn-group">
					<button type="button" className="dg-btn" onClick={() => treeRef.current?.expandAll()}>
						Expand
					</button>
					<button type="button" className="dg-btn" onClick={() => treeRef.current?.collapseAll()}>
						Collapse
					</button>
				</div>
			</div>
			<FileTreeFromItems
				ref={treeRef}
				items={ICONIQ_TREE_ITEMS}
				defaultExpandedIds={["src", "src/components"]}
				defaultSelectedId="src/components/Button.tsx"
				selectionMode={activeCase === "multi" ? "multiple" : "single"}
				searchQuery={query}
				maxHeight={300}
				truncate
				onNodeExpand={(id, expanded) => log("expand", id, expanded)}
				onSelectedIdsChange={(ids) => log("select", ids)}
			/>
		</div>
	);
}

function CodeBlockOriginal({ activeCase }: { activeCase: string }) {
	const isPlain = activeCase === "plain";
	const isEmpty = activeCase === "empty";
	return (
		<div className="dg-root">
			<CodeBlock
				code={isEmpty ? "" : SAMPLE_CODE}
				language="ts"
				filename={isPlain ? undefined : "useScroll.ts"}
				showLineNumbers={!isPlain}
				highlightLines={isEmpty || isPlain ? undefined : [4, 5]}
				maxHeight={210}
				onCopy={(code) => log("copy", `${code.length} chars`)}
			/>
		</div>
	);
}

function ScrollProgressOriginal({ activeCase }: { activeCase: string }) {
	const containerRef = useRef<HTMLDivElement>(null);
	const position =
		activeCase === "left" ? "left" : activeCase === "no-label" ? "bottom-right" : "right";
	const showLabel = activeCase !== "no-label";

	const jumpTo = (ratio: number) => {
		const el = containerRef.current;
		if (!el) return;
		const max = el.scrollHeight - el.clientHeight;
		el.scrollTo({ top: Math.round(max * ratio), behavior: "instant" });
		log("scroll", Math.round(ratio * 100));
	};

	return (
		<div className="dg-root">
			<div className="dg-toolbar">
				<span className="dg-muted">Article scroll</span>
				<div className="dg-btn-group">
					{[0, 0.5, 1].map((r) => (
						<button key={r} type="button" className="dg-btn" onClick={() => jumpTo(r)}>
							{Math.round(r * 100)}%
						</button>
					))}
				</div>
			</div>
			<div className="dg-scroll-stage">
				<div
					ref={containerRef}
					className="dg-scroll-box"
					data-side={position === "left" ? "left" : "right"}
					tabIndex={0}
					aria-label="Scrollable article"
				>
					{SCROLL_SECTIONS.map((sec) => (
						<section key={sec.heading} className="dg-scroll-section">
							<h3>{sec.heading}</h3>
							<p>{sec.body}</p>
						</section>
					))}
				</div>
				<ScrollProgress
					container={containerRef}
					position={position}
					tickCount={28}
					height={150}
					width={14}
					showLabel={showLabel}
				/>
			</div>
		</div>
	);
}

export default function DataOriginalDemo() {
	const activeCase = getCase();
	if (demo === "charts") return <ChartsOriginal activeCase={activeCase} />;
	if (demo === "contribution-graph") return <ContributionGraphOriginal activeCase={activeCase} />;
	if (demo === "table") return <TableOriginal activeCase={activeCase} />;
	if (demo === "file-tree") return <FileTreeOriginal activeCase={activeCase} />;
	if (demo === "code-block") return <CodeBlockOriginal activeCase={activeCase} />;
	if (demo === "scroll-progress") return <ScrollProgressOriginal activeCase={activeCase} />;
	return <p className="dg-muted">Unknown demo: {demo}</p>;
}
