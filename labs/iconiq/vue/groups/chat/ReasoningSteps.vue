<script setup lang="ts">
import { Badge } from "@valar/vue-ui/badge";
import {
	Trace,
	TraceCollapsible,
	TraceCollapsibleContent,
	TraceCollapsibleTrigger,
	TraceDescription,
	TraceLine,
	TraceTitle,
} from "@valar/vue-ui/trace";
import { computed, onUnmounted, ref, watch } from "vue";
import type { ReasoningStepItem } from "../../../groups/chat/chat-data";

const props = withDefaults(
	defineProps<{
		title?: string;
		steps: ReasoningStepItem[];
		duration?: number;
		open?: boolean;
		defaultOpen?: boolean;
	}>(),
	{
		title: "Reasoning",
		open: undefined,
		defaultOpen: false,
	},
);

const emit = defineEmits<{ "update:open": [open: boolean] }>();

const internalOpen = ref(props.defaultOpen);
const detailOpen = ref<Record<string, boolean>>({});
const elapsed = ref(0);
let startTime: number | null = null;
let timer: number | undefined;

const isOpen = computed(() => (props.open !== undefined ? props.open : internalOpen.value));
const visibleSteps = computed(() => props.steps.filter((s) => s.status !== "pending"));
const activeStep = computed(() => visibleSteps.value.find((s) => s.status === "active"));
const hasActive = computed(() => activeStep.value !== undefined);
const shownDuration = computed(() => props.duration ?? elapsed.value);

function clearTimer() {
	if (timer !== undefined) {
		window.clearInterval(timer);
		timer = undefined;
	}
}

watch(
	[() => props.duration, hasActive],
	([dur, active]) => {
		clearTimer();
		if (dur !== undefined || !active) return;
		if (startTime === null) startTime = Date.now();
		const base = startTime;
		const tick = () => (elapsed.value = Math.round((Date.now() - base) / 1000));
		tick();
		timer = window.setInterval(tick, 1000);
	},
	{ immediate: true },
);

onUnmounted(clearTimer);

function handleOpenChange(next: boolean) {
	if (props.open === undefined) internalOpen.value = next;
	emit("update:open", next);
}

function setDetailOpen(id: string, next: boolean) {
	detailOpen.value = { ...detailOpen.value, [id]: next };
}
</script>

<template>
	<Trace class="vchat-rs" :data-open="isOpen">
		<TraceCollapsible :open="isOpen" @update:open="handleOpenChange">
			<TraceCollapsibleTrigger class="vchat-rs-trigger">
				<span class="vchat-rs-trigger-body">
					<TraceLine :status="hasActive ? 'running' : undefined" class="vchat-rs-title-row">
						<TraceTitle class="vchat-rs-title">{{ title }}</TraceTitle>
						<TraceDescription v-if="shownDuration > 0" class="vchat-rs-duration">
							{{ shownDuration }}s
						</TraceDescription>
					</TraceLine>
					<span v-if="!isOpen && activeStep" :key="activeStep.id" class="vchat-rs-preview">
						{{ activeStep.label }}
					</span>
				</span>
			</TraceCollapsibleTrigger>

			<TraceCollapsibleContent class="vchat-rs-panel">
				<ul class="vchat-rs-list">
					<li v-for="step in visibleSteps" :key="step.id" class="vchat-rs-item">
						<div class="vchat-rs-rail">
							<div class="vchat-rs-glyph">
								<svg v-if="step.status === 'done'" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
									<path d="M20 6 9 17l-5-5" />
								</svg>
								<span v-else class="vchat-rs-dot" />
							</div>
							<span class="vchat-rs-connector" :data-done="step.status === 'done'" aria-hidden="true" />
						</div>
						<div class="vchat-rs-step-body">
							<p class="vchat-rs-step-label" :data-active="step.status === 'active'">{{ step.label }}</p>
							<p v-if="step.description" class="vchat-rs-step-desc">{{ step.description }}</p>
							<TraceCollapsible
								v-if="step.details"
								:open="Boolean(detailOpen[step.id])"
								@update:open="(next) => setDetailOpen(step.id, next)"
							>
								<TraceCollapsibleTrigger class="vchat-rs-detail-btn">
									<span>{{ step.details.summary }}</span>
								</TraceCollapsibleTrigger>
								<TraceCollapsibleContent class="vchat-rs-detail-panel">
									<div class="vchat-rs-detail-lines">
										<span v-for="line in step.details.lines" :key="line">{{ line }}</span>
									</div>
								</TraceCollapsibleContent>
							</TraceCollapsible>
							<div v-if="step.sources?.length" class="vchat-rs-sources">
								<Badge
									v-for="src in step.sources"
									:key="src.label"
									variant="outline"
									class="vchat-rs-source"
									:href="src.href"
									:target="src.href ? '_blank' : undefined"
									:rel="src.href ? 'noreferrer noopener' : undefined"
								>
									{{ src.label }}
								</Badge>
							</div>
							<figure v-if="step.image" class="vchat-rs-figure">
								<img :src="step.image.src" :alt="step.image.alt" width="220" height="84" />
								<figcaption>{{ step.image.caption }}</figcaption>
							</figure>
						</div>
					</li>
				</ul>
			</TraceCollapsibleContent>
		</TraceCollapsible>
	</Trace>
</template>
