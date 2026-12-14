<script lang="ts">
	import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@valar/svelte-ui/empty";
	import {
		buildContributionGrid,
		formatActivityDate,
		formatCommitLabel,
		revealJitter,
		type ContributionActivity,
	} from "../../../groups/data/data";

	let {
		data,
		blockSize = 12,
		blockMargin = 4,
		hideMonthLabels = false,
		onSelect,
	}: {
		data: ContributionActivity[];
		blockSize?: number;
		blockMargin?: number;
		hideMonthLabels?: boolean;
		onSelect?: (activity: ContributionActivity) => void;
	} = $props();

	let scrollEl = $state<HTMLDivElement | null>(null);
	let tooltip = $state<{ activity: ContributionActivity; x: number; y: number } | null>(null);
	let focusedDate = $state<string | null>(null);

	const grid = $derived(buildContributionGrid(data, 0));
	const labelHeight = $derived(hideMonthLabels ? 0 : 18);
	const width = $derived(Math.max(1, grid.weeks.length * (blockSize + blockMargin) - blockMargin));
	const height = $derived(labelHeight + 7 * (blockSize + blockMargin) - blockMargin);
	const defaultFocusDate = $derived(
		grid.weeks[grid.weeks.length - 1]?.find((a) => a !== undefined)?.date ?? null,
	);
	const activeFocusDate = $derived(focusedDate ?? defaultFocusDate);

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
		const clampedX = Math.max(72, Math.min(window.innerWidth - 72, rect.left + rect.width / 2));
		tooltip = { activity, x: clampedX, y: Math.max(36, rect.top) };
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
			moveFocus(wi, 0);
		} else if (e.key === "End") {
			e.preventDefault();
			moveFocus(wi, 6);
		}
	}
</script>

{#if data.length === 0}
	<Empty class="dg-empty" role="status">
		<EmptyHeader>
			<EmptyTitle class="dg-empty-title">No contributions</EmptyTitle>
			<EmptyDescription class="dg-empty-desc">No activity records in this range.</EmptyDescription>
		</EmptyHeader>
	</Empty>
{:else}
	<div class="dg-cg-shell">
		<div bind:this={scrollEl} class="dg-cg-scroll" onscroll={() => (tooltip = null)}>
			<svg
				class="dg-cg-svg"
				{width}
				{height}
				viewBox="0 0 {width} {height}"
				role="grid"
				aria-label="Contribution graph"
			>
				{#if !hideMonthLabels}
					<g>
						{#each grid.monthLabels as m (m.weekIndex)}
							<text class="dg-cg-month" x={m.weekIndex * (blockSize + blockMargin)} y={11}>
								{m.label}
							</text>
						{/each}
					</g>
				{/if}

				{#each grid.weeks as week, wi (wi)}
					{#each week as activity, di (di)}
						{#if activity}
							{@const delay =
								activity.level === 0
									? 0
									: 160 + (activity.level - 1) * 110 + revealJitter(wi, di)}
							<rect
								class="dg-cg-cell"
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
								aria-label="{formatCommitLabel(activity.count)} on {formatActivityDate(activity.date)}"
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
				{/each}
			</svg>
		</div>

		{#if tooltip}
			<div class="dg-cg-tooltip" role="tooltip" style="left: {tooltip.x}px; top: {tooltip.y}px">
				<strong>{formatCommitLabel(tooltip.activity.count)}</strong>
				<span class="dg-muted"> on {formatActivityDate(tooltip.activity.date)}</span>
			</div>
		{/if}

		<div class="dg-cg-footer">
			<span>{grid.totalCount} activities in {grid.year}</span>
			<div class="dg-cg-legend" aria-label="Activity intensity legend">
				<span>Less</span>
				{#each [0, 1, 2, 3, 4] as level (level)}
					<svg width={blockSize} height={blockSize} aria-hidden="true">
						<rect
							class="dg-cg-cell"
							data-level={level}
							width={blockSize}
							height={blockSize}
							rx={2}
							ry={2}
							style="animation: none; cursor: default"
						/>
					</svg>
				{/each}
				<span>More</span>
			</div>
		</div>
	</div>
{/if}
