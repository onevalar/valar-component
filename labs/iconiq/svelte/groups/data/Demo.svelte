<script lang="ts">
	import { Button } from "@valar/svelte-ui/button";
	import {
		CodeBlock as ValarCodeBlock,
		CodeBlockActions,
		CodeBlockContent,
		CodeBlockCopyButton,
		CodeBlockFooter,
		CodeBlockHeader,
		CodeBlockTitle,
	} from "@valar/svelte-ui/code-block";
	import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@valar/svelte-ui/collapsible";
	import { Progress } from "@valar/svelte-ui/progress";
	import { StaticSparkline } from "@valar/svelte-ui/sparkline";
	import {
		Table as ValarTable,
		TableBody,
		TableCell,
		TableHead,
		TableHeader,
		TableRow,
	} from "@valar/svelte-ui/table";
	import { WaffleChart } from "@valar/svelte-ui/waffle-chart";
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
	import IconiqCodeBlock from "./CodeBlock.svelte";
	import ContributionGraph from "./ContributionGraph.svelte";
	import DataChart from "./DataChart.svelte";
	import DataTable from "./DataTable.svelte";
	import FileTree from "./FileTree.svelte";
	import ScrollProgress from "./ScrollProgress.svelte";

	const activeCase = getCase();
	let chartMode = $state<"bar" | "line">(activeCase === "line" ? "line" : "bar");
	let collapsibleOpen = $state(true);
	let scrollBox = $state<HTMLDivElement | null>(null);
	let refPct = $state(0);

	const spPosition =
		activeCase === "left" ? "left" : activeCase === "no-label" ? "bottom-right" : "right";
	const spShowLabel = activeCase !== "no-label";

	$effect(() => {
		if (demo !== "scroll-progress" || !reference || !scrollBox) return;
		const el = scrollBox;
		const update = () => {
			refPct = Math.round(computeScrollPercent(el));
		};
		update();
		el.addEventListener("scroll", update, { passive: true });
		return () => el.removeEventListener("scroll", update);
	});

	function jumpTo(ratio: number) {
		if (!scrollBox) return;
		const max = scrollBox.scrollHeight - scrollBox.clientHeight;
		scrollBox.scrollTo({
			top: Math.round(max * ratio),
			behavior: prefersReducedMotion() ? "instant" : "smooth",
		});
		log("scroll", Math.round(ratio * 100));
	}

	const isPlainCode = activeCase === "plain";
	const isEmptyCode = activeCase === "empty";
	const codeValue = isEmptyCode ? "" : SAMPLE_CODE;
</script>

{#if demo === "charts"}
	{#if reference}
		{#if activeCase === "empty"}
			<p class="dg-muted">无趋势数据</p>
		{:else}
			<div class="dg-root" style="align-items: center">
				<StaticSparkline values={CHART_DATA.map((d) => d.desktop)} style="width: 168px; height: 72px" />
				<span class="dg-muted">StaticSparkline（Desktop 6 月趋势）</span>
			</div>
		{/if}
	{:else}
		<div class="dg-root">
			{#if activeCase !== "empty"}
				<div class="dg-toolbar">
					<span class="dg-muted">Monthly traffic</span>
					<div class="dg-btn-group">
						<Button
							size="xs"
							variant={chartMode === "bar" ? "secondary" : "outline"}
							aria-pressed={chartMode === "bar"}
							onclick={() => {
								chartMode = "bar";
								log("mode", "bar");
							}}
						>
							Bar
						</Button>
						<Button
							size="xs"
							variant={chartMode === "line" ? "secondary" : "outline"}
							aria-pressed={chartMode === "line"}
							onclick={() => {
								chartMode = "line";
								log("mode", "line");
							}}
						>
							Line
						</Button>
					</div>
				</div>
			{/if}
			<DataChart
				data={activeCase === "empty" ? [] : CHART_DATA}
				mode={chartMode}
				onSelect={(d) => log("select", d.month, d.desktop, d.mobile)}
				onToggleSeries={(k, v) => log("series", k, v)}
			/>
		</div>
	{/if}
{:else if demo === "contribution-graph"}
	{#if reference}
		{#if activeCase === "empty"}
			<p class="dg-muted">无贡献分布</p>
		{:else}
			<div class="dg-root" style="align-items: center">
				<div class="dg-waffle-box">
					<WaffleChart data={getWaffleSummary(CONTRIBUTION_DATA)} label="贡献强度占比" />
				</div>
				<span class="dg-muted">WaffleChart（按 0–4 级天数占比）</span>
			</div>
		{/if}
	{:else}
		<div class="dg-root">
			<ContributionGraph
				data={activeCase === "empty" ? [] : CONTRIBUTION_DATA}
				blockSize={activeCase === "minimal" ? 10 : 12}
				blockMargin={activeCase === "minimal" ? 3 : 4}
				hideMonthLabels={activeCase === "minimal"}
				onSelect={(a) => log("select", a.date, a.count)}
			/>
		</div>
	{/if}
{:else if demo === "table"}
	{#if reference}
		<div class="dg-root">
			<ValarTable>
				<TableHeader>
					<TableRow>
						<TableHead>Customer</TableHead>
						<TableHead>Status</TableHead>
						<TableHead class="text-right">Amount</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{#if activeCase === "empty"}
						<TableRow>
							<TableCell colspan={3} class="text-center text-muted-foreground">No invoices found.</TableCell>
						</TableRow>
					{:else}
						{#each TABLE_ROWS.slice(0, 4) as r (r.id)}
							<TableRow>
								<TableCell>{r.customer}</TableCell>
								<TableCell>{r.status}</TableCell>
								<TableCell class="text-right">{formatUSD(r.amount)}</TableCell>
							</TableRow>
						{/each}
					{/if}
				</TableBody>
			</ValarTable>
		</div>
	{:else}
		<DataTable
			rows={activeCase === "empty" ? [] : TABLE_ROWS}
			compact={activeCase === "compact"}
			loading={activeCase === "loading"}
			onSort={(k, d) => log("sort", k, d)}
			onSelectChange={(ids) => log("select", ids)}
			onPageChange={(p) => log("page", p)}
		/>
	{/if}
{:else if demo === "file-tree"}
	{#if reference}
		<div class="dg-root">
			<Collapsible
				bind:open={collapsibleOpen}
				onOpenChange={(next) => log("expand", "src/components", next)}
			>
				<CollapsibleTrigger>
					{#snippet child({ props })}
						<Button {...props} variant="outline" size="sm" class="w-full justify-between">
							<span>src/components</span>
							<span>{collapsibleOpen ? "−" : "+"}</span>
						</Button>
					{/snippet}
				</CollapsibleTrigger>
				<CollapsibleContent>
					<div style="display: flex; flex-direction: column; gap: 4px; padding: 8px 12px">
						<span>Button.tsx</span>
						<span>Table.tsx</span>
					</div>
				</CollapsibleContent>
			</Collapsible>
		</div>
	{:else}
		<FileTree
			items={FILE_TREE_DATA}
			selectionMode={activeCase === "multi" ? "multiple" : "single"}
			initialQuery={activeCase === "empty" ? "zzzz-missing" : ""}
			onExpand={(id, exp) => log("expand", id, exp)}
			onSelectChange={(ids) => log("select", ids)}
			onSearch={(q) => log("search", q)}
		/>
	{/if}
{:else if demo === "code-block"}
	{#if reference}
		<div class="dg-root">
			<ValarCodeBlock size="sm">
				{#if !isPlainCode}
					<CodeBlockHeader>
						<CodeBlockTitle>useScroll.ts</CodeBlockTitle>
						<CodeBlockActions>
							<CodeBlockCopyButton value={codeValue} onclick={() => log("copy", `${codeValue.length} chars`)} />
						</CodeBlockActions>
					</CodeBlockHeader>
				{/if}
				<CodeBlockContent code={codeValue || "// empty"} lineNumbers={!isPlainCode} />
				<CodeBlockFooter>TS · {codeValue ? codeValue.split("\n").length : 0} lines</CodeBlockFooter>
			</ValarCodeBlock>
		</div>
	{:else}
		<div class="dg-root">
			<IconiqCodeBlock
				code={codeValue}
				language="ts"
				filename={isPlainCode ? undefined : "useScroll.ts"}
				showLineNumbers={!isPlainCode}
				highlightLines={isEmptyCode || isPlainCode ? [] : [4, 5]}
				onCopy={(c) => log("copy", `${c.length} chars`)}
			/>
		</div>
	{/if}
{:else if demo === "scroll-progress"}
	{#if reference}
		<div class="dg-root">
			<div class="dg-toolbar">
				<span class="dg-muted">Progress: {refPct}%</span>
				<div class="dg-btn-group">
					{#each [0, 0.5, 1] as r (r)}
						<Button size="xs" variant="outline" onclick={() => jumpTo(r)}>
							{Math.round(r * 100)}%
						</Button>
					{/each}
				</div>
			</div>
			<Progress value={refPct} aria-label="Scroll progress" />
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<div bind:this={scrollBox} class="dg-scroll-box" style="height: 170px; padding: 12px 14px" role="region" aria-label="Scrollable article" tabindex="0">
				{#each SCROLL_SECTIONS as s (s.heading)}
					<section class="dg-scroll-section">
						<h3>{s.heading}</h3>
						<p>{s.body}</p>
					</section>
				{/each}
			</div>
		</div>
	{:else}
		<div class="dg-root">
			<div class="dg-toolbar">
				<span class="dg-muted">Article scroll</span>
				<div class="dg-btn-group">
					{#each [0, 0.5, 1] as r (r)}
						<Button size="xs" variant="outline" onclick={() => jumpTo(r)}>
							{Math.round(r * 100)}%
						</Button>
					{/each}
				</div>
			</div>
			<div class="dg-scroll-stage">
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<div
					bind:this={scrollBox}
					class="dg-scroll-box"
					data-side={spPosition === "left" ? "left" : "right"}
					role="region"
					tabindex="0"
					aria-label="Scrollable article"
				>
					{#each SCROLL_SECTIONS as s (s.heading)}
						<section class="dg-scroll-section">
							<h3>{s.heading}</h3>
							<p>{s.body}</p>
						</section>
					{/each}
				</div>
				<ScrollProgress
					container={scrollBox}
					position={spPosition}
					tickCount={28}
					showLabel={spShowLabel}
				/>
			</div>
		</div>
	{/if}
{:else}
	<p class="dg-muted">Unknown demo: {demo}</p>
{/if}
