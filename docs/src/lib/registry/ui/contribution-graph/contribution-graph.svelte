<script lang="ts">
	import {
		Empty,
		EmptyDescription,
		EmptyHeader,
		EmptyTitle,
	} from "$lib/registry/ui/empty/index.js";
	import {
		buildContributionGrid,
		styles,
		graphLabels,
		revealJitter,
		type ContributionActivity,
	} from "./model.js";

	let {
		data,
		locale,
		blockSize = 12,
		blockMargin = 4,
		hideMonthLabels = false,
		onSelect,
	}: {
		data: ContributionActivity[];
		locale?: string;
		blockSize?: number;
		blockMargin?: number;
		hideMonthLabels?: boolean;
		onSelect?: (activity: ContributionActivity) => void;
	} = $props();

	let scrollEl = $state<HTMLDivElement | null>(null);
	let tooltip = $state<{ activity: ContributionActivity; x: number; y: number } | null>(null);
	let focusedDate = $state<string | null>(null);

	const text = $derived(graphLabels(locale));
	const grid = $derived(buildContributionGrid(data, 0));
	const labelHeight = $derived(hideMonthLabels ? 0 : 18);
	const width = $derived(Math.max(1, grid.weeks.length * (blockSize + blockMargin) - blockMargin));
	const height = $derived(labelHeight + 7 * (blockSize + blockMargin) - blockMargin);
	const defaultFocusDate = $derived(
		grid.weeks[grid.weeks.length - 1]?.find((a) => a !== undefined)?.date ?? null
	);
	const activeFocusDate = $derived(
		grid.weeks.some((w) => w.some((a) => a?.date === focusedDate)) ? focusedDate : defaultFocusDate
	);

	$effect(() => {
		const el = scrollEl;
		const len = grid.weeks.length;
		if (el && len > 0) {
			el.scrollLeft = el.scrollWidth - el.clientWidth;
		}
	});

	$effect(() => {
		const dismiss = () => {
			tooltip = null;
		};
		window.addEventListener("scroll", dismiss, true);
		window.addEventListener("resize", dismiss);
		return () => {
			window.removeEventListener("scroll", dismiss, true);
			window.removeEventListener("resize", dismiss);
		};
	});

	function showTip(activity: ContributionActivity, target: SVGRectElement) {
		const rect = target.getBoundingClientRect();
		const clampedX = Math.max(112, Math.min(window.innerWidth - 112, rect.left + rect.width / 2));
		tooltip = { activity, x: clampedX, y: Math.max(42, rect.top) };
	}

	function moveFocus(nextW: number, nextD: number) {
		const el = scrollEl?.querySelector<SVGRectElement>(`rect[data-pos="${nextW}-${nextD}"]`);
		if (el) {
			const date = el.getAttribute("data-date");
			if (date) focusedDate = date;
			el.focus();
		}
	}

	function handleKeyDown(e: KeyboardEvent, activity: ContributionActivity, wi: number, di: number) {
		const week = grid.weeks[wi];
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			onSelect?.(activity);
		} else if (e.key === "Escape") {
			tooltip = null;
		} else if (e.key === "ArrowRight") {
			e.preventDefault();
			moveFocus(wi + 1, di);
		} else if (e.key === "ArrowLeft") {
			e.preventDefault();
			moveFocus(wi - 1, di);
		} else if (e.key === "ArrowDown") {
			e.preventDefault();
			moveFocus(wi, di + 1);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			moveFocus(wi, di - 1);
		} else if (e.key === "Home") {
			e.preventDefault();
			moveFocus(wi, week.findIndex(Boolean));
		} else if (e.key === "End") {
			e.preventDefault();
			moveFocus(wi, week.length - 1);
		}
	}
</script>

<svelte:element this={"style"}>{styles}</svelte:element>

{#if grid.weeks.length === 0}
	<Empty class="valar-contribution-graph-empty" role="status">
		<EmptyHeader>
			<EmptyTitle class="valar-contribution-graph-empty-title">{text.empty}</EmptyTitle>
			<EmptyDescription class="valar-contribution-graph-empty-desc">{text.hint}</EmptyDescription>
		</EmptyHeader>
	</Empty>
{:else}
	<div class="valar-contribution-graph-cg-shell">
		<div
			bind:this={scrollEl}
			class="valar-contribution-graph-cg-scroll"
			onscroll={() => (tooltip = null)}
		>
			<svg
				class="valar-contribution-graph-cg-svg"
				{width}
				{height}
				viewBox="0 0 {width} {height}"
				role="grid"
				aria-label={text.name}
			>
				{#if !hideMonthLabels}
					<g aria-hidden="true">
						{#each grid.monthLabels as m (m.weekIndex)}
							<text
								class="valar-contribution-graph-cg-month"
								x={m.weekIndex * (blockSize + blockMargin)}
								y={11}
							>
								{text.month(m.label)}
							</text>
						{/each}
					</g>
				{/if}

				{#each grid.weekdays as di (di)}
					<g role="row">
						{#each grid.weeks as week, wi (wi)}
							{@const activity = week[di]}
							{#if activity}
								{@const delay =
									activity.level === 0
										? 0
										: 160 + (activity.level - 1) * 110 + revealJitter(wi, di)}
								<rect
									class="valar-contribution-graph-cg-cell"
									data-pos="{wi}-{di}"
									data-date={activity.date}
									data-count={activity.count}
									data-level={activity.level}
									x={wi * (blockSize + blockMargin)}
									y={labelHeight + di * (blockSize + blockMargin)}
									width={blockSize}
									height={blockSize}
									rx={2}
									ry={2}
									tabindex={activity.date === activeFocusDate ? 0 : -1}
									role="gridcell"
									aria-colindex={wi + 1}
									aria-label={text.cell(activity)}
									style="animation-delay: {delay}ms"
									onmouseenter={(e) => showTip(activity, e.currentTarget)}
									onmouseleave={() => (tooltip = null)}
									onfocus={(e) => {
										focusedDate = activity.date;
										showTip(activity, e.currentTarget);
									}}
									onblur={() => (tooltip = null)}
									onclick={() => {
										focusedDate = activity.date;
										onSelect?.(activity);
									}}
									onkeydown={(e) => handleKeyDown(e, activity, wi, di)}
								/>
							{/if}
						{/each}
					</g>
				{/each}
			</svg>
		</div>

		{#if tooltip}
			<div
				class="valar-contribution-graph-cg-tooltip"
				role="tooltip"
				style="left: {tooltip.x}px; top: {tooltip.y}px"
			>
				<strong>{text.count(tooltip.activity.count)}</strong>
				<span class="valar-contribution-graph-muted"> {text.date(tooltip.activity.date)}</span>
			</div>
		{/if}

		<div class="valar-contribution-graph-cg-footer">
			<span>{text.total(grid.totalCount, grid.year)}</span>
			<div class="valar-contribution-graph-cg-legend" aria-label={text.legend}>
				<span>{text.less}</span>
				{#each [0, 1, 2, 3, 4] as level (level)}
					<svg width={blockSize} height={blockSize} aria-hidden="true">
						<rect
							class="valar-contribution-graph-cg-cell"
							data-level={level}
							width={blockSize}
							height={blockSize}
							rx={2}
							ry={2}
							style="animation: none; cursor: default"
						/>
					</svg>
				{/each}
				<span>{text.more}</span>
			</div>
		</div>
	</div>
{/if}
