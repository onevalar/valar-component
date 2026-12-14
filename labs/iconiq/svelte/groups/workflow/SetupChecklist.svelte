<script lang="ts">
	import { Button } from "@valar/svelte-ui/button";
	import { Card } from "@valar/svelte-ui/card";
	import { type ChecklistStep, clampFraction } from "../../../groups/workflow/data";

	let {
		title,
		description,
		steps,
		completedIds,
		defaultCompletedIds = [],
		progressLabel = "完成进度",
		actionLabel = "继续配置",
		onCompletedChange,
		onItemToggle,
		onAction,
	}: {
		title: string;
		description?: string;
		steps: ChecklistStep[];
		completedIds?: string[];
		defaultCompletedIds?: string[];
		progressLabel?: string;
		actionLabel?: string;
		onCompletedChange?: (ids: string[]) => void;
		onItemToggle?: (id: string, completed: boolean) => void;
		onAction?: () => void;
	} = $props();

	const PIE_R = 4.5;
	const PIE_C = 2 * Math.PI * PIE_R;

	let internal = $state<string[] | null>(null);
	const completed = $derived(completedIds ?? internal ?? defaultCompletedIds);

	function toggle(id: string) {
		const isDone = completed.includes(id);
		const next = isDone ? completed.filter((v) => v !== id) : [...completed, id];
		if (completedIds === undefined) internal = next;
		onCompletedChange?.(next);
		onItemToggle?.(id, !isDone);
	}

	const fraction = $derived(
		steps.length > 0
			? clampFraction(steps.filter((s) => completed.includes(s.id)).length / steps.length)
			: 0,
	);
	const percent = $derived(Math.round(fraction * 100));
	const dashOffset = $derived(fraction >= 1 ? 0 : PIE_C * (1 - fraction));
</script>

<Card size="sm" class="wf-card" role="region" aria-label={title}>
	<div>
		<h2 class="wf-title">{title}</h2>
		{#if description}
			<p class="wf-desc">{description}</p>
		{/if}
	</div>

	<ul class="wf-cl-list">
		{#each steps as step (step.id)}
			{@const done = completed.includes(step.id)}
			<li>
				<button
					type="button"
					class="wf-cl-item wf-focusable"
					aria-pressed={done}
					onclick={() => toggle(step.id)}
				>
					<span class="wf-icon-tile" aria-hidden="true">
						{#if step.icon === "workspace"}
							<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
								<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
							</svg>
						{:else if step.icon === "invite"}
							<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
								<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
								<circle cx="9" cy="7" r="4" />
								<path d="M22 21v-2a4 4 0 0 0-3-3.87" />
								<path d="M16 3.13a4 4 0 0 1 0 7.75" />
							</svg>
						{:else}
							<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
								<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
								<path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
							</svg>
						{/if}
					</span>
					<span style="min-width: 0; flex: 1">
						<span class="wf-cl-title">{step.title}</span>
						<span class="wf-cl-sub">{step.description}</span>
					</span>
					{#if done}
						<span class="wf-cl-check" aria-hidden="true">
							<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
								<path d="M4.5 12.5l5 5L19.5 6.5" />
							</svg>
						</span>
					{/if}
				</button>
			</li>
		{/each}
	</ul>

	<div class="wf-cl-footer">
		<div class="wf-cl-progress-pill" role="status" aria-live="polite">
			<span>
				{progressLabel}: <span class="wf-cl-pct">{percent}%</span>
			</span>
			<svg class="wf-cl-pie" aria-hidden="true" viewBox="0 0 20 20">
				<circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" stroke-width="1.5" />
				<circle
					class="wf-cl-pie-fill"
					cx="10"
					cy="10"
					r={PIE_R}
					fill="none"
					stroke="currentColor"
					stroke-width={PIE_R * 2}
					stroke-dasharray={PIE_C}
					stroke-dashoffset={dashOffset}
				/>
			</svg>
		</div>
		{#if onAction}
			<Button size="sm" onclick={onAction}>{actionLabel}</Button>
		{/if}
	</div>
</Card>
