<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { Card } from "@valar/vue-ui/card";
import { computed, ref } from "vue";
import { type ChecklistStep, clampFraction } from "../../../groups/workflow/data";

const props = withDefaults(
	defineProps<{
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
	}>(),
	{
		completedIds: undefined,
		defaultCompletedIds: () => [],
		progressLabel: "完成进度",
		actionLabel: "继续配置",
	},
);

const PIE_R = 4.5;
const PIE_C = 2 * Math.PI * PIE_R;

const internal = ref<string[]>([...props.defaultCompletedIds]);
const completed = computed(() => props.completedIds ?? internal.value);

function toggle(id: string) {
	const cur = completed.value;
	const isDone = cur.includes(id);
	const next = isDone ? cur.filter((v) => v !== id) : [...cur, id];
	if (props.completedIds === undefined) internal.value = next;
	props.onCompletedChange?.(next);
	props.onItemToggle?.(id, !isDone);
}

const fraction = computed(() => {
	if (props.steps.length === 0) return 0;
	const doneCount = props.steps.filter((s) => completed.value.includes(s.id)).length;
	return clampFraction(doneCount / props.steps.length);
});

const percent = computed(() => Math.round(fraction.value * 100));
const dashOffset = computed(() => (fraction.value >= 1 ? 0 : PIE_C * (1 - fraction.value)));
</script>

<template>
	<Card size="sm" class="wf-card" role="region" :aria-label="title">
		<div>
			<h2 class="wf-title">{{ title }}</h2>
			<p v-if="description" class="wf-desc">{{ description }}</p>
		</div>

		<ul class="wf-cl-list">
			<li v-for="step in steps" :key="step.id">
				<button
					type="button"
					class="wf-cl-item wf-focusable"
					:aria-pressed="completed.includes(step.id)"
					@click="toggle(step.id)"
				>
					<span class="wf-icon-tile" aria-hidden="true">
						<svg v-if="step.icon === 'workspace'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
						</svg>
						<svg v-else-if="step.icon === 'invite'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
							<circle cx="9" cy="7" r="4" />
							<path d="M22 21v-2a4 4 0 0 0-3-3.87" />
							<path d="M16 3.13a4 4 0 0 1 0 7.75" />
						</svg>
						<svg v-else width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
							<path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
						</svg>
					</span>
					<span style="min-width: 0; flex: 1">
						<span class="wf-cl-title">{{ step.title }}</span>
						<span class="wf-cl-sub">{{ step.description }}</span>
					</span>
					<span v-if="completed.includes(step.id)" class="wf-cl-check" aria-hidden="true">
						<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
							<path d="M4.5 12.5l5 5L19.5 6.5" />
						</svg>
					</span>
				</button>
			</li>
		</ul>

		<div class="wf-cl-footer">
			<div class="wf-cl-progress-pill" role="status" aria-live="polite">
				<span>
					{{ progressLabel }}: <span class="wf-cl-pct">{{ percent }}%</span>
				</span>
				<svg class="wf-cl-pie" aria-hidden="true" viewBox="0 0 20 20">
					<circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" stroke-width="1.5" />
					<circle
						class="wf-cl-pie-fill"
						cx="10"
						cy="10"
						:r="PIE_R"
						fill="none"
						stroke="currentColor"
						:stroke-width="PIE_R * 2"
						:stroke-dasharray="PIE_C"
						:stroke-dashoffset="dashOffset"
					/>
				</svg>
			</div>
			<Button v-if="onAction" size="sm" @click="onAction?.()">{{ actionLabel }}</Button>
		</div>
	</Card>
</template>
