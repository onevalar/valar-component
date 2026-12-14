import { Button } from "@valar/react-ui/button";
import {
	CodeBlock as ValarCodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockFooter,
	CodeBlockHeader,
	CodeBlockTitle,
} from "@valar/react-ui/code-block";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@valar/react-ui/collapsible";
import { Progress } from "@valar/react-ui/progress";
import { StaticSparkline } from "@valar/react-ui/sparkline";
import {
	Table as ValarTable,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@valar/react-ui/table";
import { WaffleChart } from "@valar/react-ui/waffle-chart";
import { useEffect, useRef, useState } from "react";
import { demo, log, reference } from "../../../fixture";
import {
	CHART_DATA,
	CONTRIBUTION_DATA,
	FILE_TREE_DATA,
	SAMPLE_CODE,
	SCROLL_SECTIONS,
	TABLE_ROWS,
	computeScrollPercent,
	formatUSD,
	getCase,
	getWaffleSummary,
	prefersReducedMotion,
} from "../../../groups/data/data";
import "../../../groups/data/style.css";
import { IconiqCodeBlock } from "./CodeBlock";
import { ContributionGraph } from "./ContributionGraph";
import { DataChart } from "./DataChart";
import { DataTable } from "./DataTable";
import { FileTree } from "./FileTree";
import { ScrollProgress } from "./ScrollProgress";

function ChartsDemo({ activeCase }: { activeCase: string }) {
	const [mode, setMode] = useState<"bar" | "line">(activeCase === "line" ? "line" : "bar");
	if (reference) {
		if (activeCase === "empty") {
			return <p className="dg-muted">无趋势数据</p>;
		}
		return (
			<div className="dg-root" style={{ alignItems: "center" }}>
				<StaticSparkline
					values={CHART_DATA.map((d) => d.desktop)}
					style={{ width: 168, height: 72 }}
				/>
				<span className="dg-muted">StaticSparkline（Desktop 6 月趋势）</span>
			</div>
		);
	}
	return (
		<div className="dg-root">
			{activeCase !== "empty" && (
				<div className="dg-toolbar">
					<span className="dg-muted">Monthly traffic</span>
					<div className="dg-btn-group">
						<Button
							size="xs"
							variant={mode === "bar" ? "secondary" : "outline"}
							aria-pressed={mode === "bar"}
							onClick={() => {
								setMode("bar");
								log("mode", "bar");
							}}
						>
							Bar
						</Button>
						<Button
							size="xs"
							variant={mode === "line" ? "secondary" : "outline"}
							aria-pressed={mode === "line"}
							onClick={() => {
								setMode("line");
								log("mode", "line");
							}}
						>
							Line
						</Button>
					</div>
				</div>
			)}
			<DataChart
				data={activeCase === "empty" ? [] : CHART_DATA}
				mode={mode}
				onSelect={(d) => log("select", d.month, d.desktop, d.mobile)}
				onToggleSeries={(key, vis) => log("series", key, vis)}
			/>
		</div>
	);
}

function ContributionDemo({ activeCase }: { activeCase: string }) {
	if (reference) {
		if (activeCase === "empty") return <p className="dg-muted">无贡献分布</p>;
		return (
			<div className="dg-root" style={{ alignItems: "center" }}>
				<div className="dg-waffle-box">
					<WaffleChart data={getWaffleSummary(CONTRIBUTION_DATA)} label="贡献强度占比" />
				</div>
				<span className="dg-muted">WaffleChart（按 0–4 级天数占比）</span>
			</div>
		);
	}
	const minimal = activeCase === "minimal";
	return (
		<div className="dg-root">
			<ContributionGraph
				data={activeCase === "empty" ? [] : CONTRIBUTION_DATA}
				blockSize={minimal ? 10 : 12}
				blockMargin={minimal ? 3 : 4}
				hideMonthLabels={minimal}
				onSelect={(a) => log("select", a.date, a.count)}
			/>
		</div>
	);
}

function TableDemo({ activeCase }: { activeCase: string }) {
	if (reference) {
		const rows = activeCase === "empty" ? [] : TABLE_ROWS.slice(0, 4);
		return (
			<div className="dg-root">
				<ValarTable>
					<TableHeader>
						<TableRow>
							<TableHead>Customer</TableHead>
							<TableHead>Status</TableHead>
							<TableHead className="text-right">Amount</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{rows.length === 0 ? (
							<TableRow>
								<TableCell colSpan={3} className="text-center text-muted-foreground">
									No invoices found.
								</TableCell>
							</TableRow>
						) : (
							rows.map((r) => (
								<TableRow key={r.id}>
									<TableCell>{r.customer}</TableCell>
									<TableCell>{r.status}</TableCell>
									<TableCell className="text-right">{formatUSD(r.amount)}</TableCell>
								</TableRow>
							))
						)}
					</TableBody>
				</ValarTable>
			</div>
		);
	}
	return (
		<DataTable
			rows={activeCase === "empty" ? [] : TABLE_ROWS}
			compact={activeCase === "compact"}
			loading={activeCase === "loading"}
			onSort={(k, d) => log("sort", k, d)}
			onSelectChange={(ids) => log("select", ids)}
			onPageChange={(p) => log("page", p)}
		/>
	);
}

function FileTreeDemo({ activeCase }: { activeCase: string }) {
	const [open, setOpen] = useState(true);
	if (reference) {
		return (
			<div className="dg-root">
				<Collapsible
					open={open}
					onOpenChange={(next) => {
						setOpen(next);
						log("expand", "src/components", next);
					}}
				>
					<CollapsibleTrigger asChild>
						<Button variant="outline" size="sm" className="w-full justify-between">
							<span>src/components</span>
							<span>{open ? "−" : "+"}</span>
						</Button>
					</CollapsibleTrigger>
					<CollapsibleContent>
						<div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "8px 12px" }}>
							<span>Button.tsx</span>
							<span>Table.tsx</span>
						</div>
					</CollapsibleContent>
				</Collapsible>
			</div>
		);
	}
	return (
		<FileTree
			items={FILE_TREE_DATA}
			selectionMode={activeCase === "multi" ? "multiple" : "single"}
			initialQuery={activeCase === "empty" ? "zzzz-missing" : ""}
			onExpand={(id, exp) => log("expand", id, exp)}
			onSelectChange={(ids) => log("select", ids)}
			onSearch={(q) => log("search", q)}
		/>
	);
}

function CodeBlockDemo({ activeCase }: { activeCase: string }) {
	const isPlain = activeCase === "plain";
	const isEmpty = activeCase === "empty";
	if (reference) {
		const code = isEmpty ? "" : SAMPLE_CODE;
		return (
			<div className="dg-root">
				<ValarCodeBlock size="sm">
					{!isPlain && (
						<CodeBlockHeader>
							<CodeBlockTitle>useScroll.ts</CodeBlockTitle>
							<CodeBlockActions>
								<CodeBlockCopyButton value={code} onClick={() => log("copy", `${code.length} chars`)} />
							</CodeBlockActions>
						</CodeBlockHeader>
					)}
					<CodeBlockContent code={code || "// empty"} lineNumbers={!isPlain} />
					<CodeBlockFooter>TS · {code ? code.split("\n").length : 0} lines</CodeBlockFooter>
				</ValarCodeBlock>
			</div>
		);
	}
	return (
		<div className="dg-root">
			<IconiqCodeBlock
				code={isEmpty ? "" : SAMPLE_CODE}
				language="ts"
				filename={isPlain ? undefined : "useScroll.ts"}
				showLineNumbers={!isPlain}
				highlightLines={isEmpty || isPlain ? [] : [4, 5]}
				onCopy={(c) => log("copy", `${c.length} chars`)}
			/>
		</div>
	);
}

function ScrollProgressDemo({ activeCase }: { activeCase: string }) {
	const boxRef = useRef<HTMLDivElement>(null);
	const [pct, setPct] = useState(0);
	const position =
		activeCase === "left" ? "left" : activeCase === "no-label" ? "bottom-right" : "right";
	const showLabel = activeCase !== "no-label";

	useEffect(() => {
		const el = boxRef.current;
		if (!el || !reference) return;
		const onScroll = () => setPct(Math.round(computeScrollPercent(el)));
		onScroll();
		el.addEventListener("scroll", onScroll, { passive: true });
		return () => el.removeEventListener("scroll", onScroll);
	}, []);

	const jumpTo = (ratio: number) => {
		const el = boxRef.current;
		if (!el) return;
		const max = el.scrollHeight - el.clientHeight;
		el.scrollTo({
			top: Math.round(max * ratio),
			behavior: prefersReducedMotion() ? "instant" : "smooth",
		});
		log("scroll", Math.round(ratio * 100));
	};

	if (reference) {
		return (
			<div className="dg-root">
				<div className="dg-toolbar">
					<span className="dg-muted">Progress: {pct}%</span>
					<div className="dg-btn-group">
						{[0, 0.5, 1].map((r) => (
							<Button key={r} size="xs" variant="outline" onClick={() => jumpTo(r)}>
								{Math.round(r * 100)}%
							</Button>
						))}
					</div>
				</div>
				<Progress value={pct} aria-label="Scroll progress" />
				<div ref={boxRef} className="dg-scroll-box" style={{ height: 170, padding: "12px 14px" }} tabIndex={0}>
					{SCROLL_SECTIONS.map((s) => (
						<section key={s.heading} className="dg-scroll-section">
							<h3>{s.heading}</h3>
							<p>{s.body}</p>
						</section>
					))}
				</div>
			</div>
		);
	}

	return (
		<div className="dg-root">
			<div className="dg-toolbar">
				<span className="dg-muted">Article scroll</span>
				<div className="dg-btn-group">
					{[0, 0.5, 1].map((r) => (
						<Button key={r} size="xs" variant="outline" onClick={() => jumpTo(r)}>
							{Math.round(r * 100)}%
						</Button>
					))}
				</div>
			</div>
			<div className="dg-scroll-stage">
				<div
					ref={boxRef}
					className="dg-scroll-box"
					data-side={position === "left" ? "left" : "right"}
					tabIndex={0}
					aria-label="Scrollable article"
				>
					{SCROLL_SECTIONS.map((s) => (
						<section key={s.heading} className="dg-scroll-section">
							<h3>{s.heading}</h3>
							<p>{s.body}</p>
						</section>
					))}
				</div>
				<ScrollProgress containerRef={boxRef} position={position} tickCount={28} showLabel={showLabel} />
			</div>
		</div>
	);
}

export default function DataReactDemo() {
	const activeCase = getCase();
	if (demo === "charts") return <ChartsDemo activeCase={activeCase} />;
	if (demo === "contribution-graph") return <ContributionDemo activeCase={activeCase} />;
	if (demo === "table") return <TableDemo activeCase={activeCase} />;
	if (demo === "file-tree") return <FileTreeDemo activeCase={activeCase} />;
	if (demo === "code-block") return <CodeBlockDemo activeCase={activeCase} />;
	if (demo === "scroll-progress") return <ScrollProgressDemo activeCase={activeCase} />;
	return <p className="dg-muted">Unknown demo: {demo}</p>;
}
