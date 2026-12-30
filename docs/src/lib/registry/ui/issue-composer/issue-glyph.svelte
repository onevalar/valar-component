<script lang="ts">
	import type { IssuePriority, IssueStatus } from "./issue-options.js";

	let { value }: { value: IssuePriority | IssueStatus } = $props();

	const statusColors = {
		backlog: "",
		todo: "",
		progress: "text-amber-500",
		done: "text-indigo-500",
		canceled: "",
	};
	const levels = { high: 3, medium: 2, low: 1 };
</script>

{#if value in statusColors}
	<svg
		class="size-3.5 shrink-0 {statusColors[value as IssueStatus]}"
		viewBox="0 0 16 16"
		fill="none"
		stroke="currentColor"
		stroke-width="1.5"
		aria-hidden="true"
	>
		<circle
			cx="8"
			cy="8"
			r="6.5"
			fill={value === "done" ? "currentColor" : "none"}
			stroke-dasharray={value === "backlog" ? "3 2.1" : undefined}
		/>
		{#if value === "done"}
			<path
				d="m4.7 8 2.1 2.1 4.5-4.5"
				stroke="white"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		{:else if value === "canceled"}
			<path d="m5.6 5.6 4.8 4.8m0-4.8-4.8 4.8" stroke-linecap="round" />
		{:else if value === "progress"}
			<path d="M8 1.5a6.5 6.5 0 0 0 0 13Z" fill="currentColor" stroke="none" />
		{/if}
	</svg>
{:else}
	<span class="inline-flex size-3.5 shrink-0 items-center justify-center" aria-hidden="true">
		{#if value === "urgent"}
			<span
				class="grid size-full place-items-center rounded-[3px] bg-orange-600 leading-none font-semibold text-white"
				style:font-size="calc(10 * var(--issue-glyph-unit, 1px))">!</span
			>
		{:else if value === "none"}
			<span
				class="leading-none tracking-tighter"
				style:font-size="calc(12 * var(--issue-glyph-unit, 1px))">···</span
			>
		{:else if value === "high" || value === "medium" || value === "low"}
			{#each [1, 2, 3] as bar (bar)}
				<span
					class="self-end rounded-full bg-current"
					style:margin-inline="var(--issue-glyph-unit, 1px)"
					style:width="calc(2 * var(--issue-glyph-unit, 1px))"
					style:height={`calc(${3 + bar * 3} * var(--issue-glyph-unit, 1px))`}
					style:opacity={bar <= levels[value] ? 1 : 0.25}
				></span>
			{/each}
		{/if}
	</span>
{/if}
