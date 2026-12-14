<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { prefersReducedMotion, subscribeReducedMotion } from "../../../groups/dates/calendar-core";
import {
	buildTimeLabelCells,
	formatTimezoneTime,
	resolveTimezone,
	resolveTimezoneAriaLive,
	subscribeClock,
	toTimezoneDateTime,
	type TimezoneAriaLive,
	type TimezoneFormat,
	type TimezoneZoneName,
} from "../../../groups/dates/timezone-core";
import RollingDigit from "./RollingDigit.vue";

const props = withDefaults(
	defineProps<{
		zone: string;
		format?: TimezoneFormat;
		showAbbreviation?: boolean;
		showZoneLabel?: boolean;
		zoneName?: TimezoneZoneName;
		live?: boolean;
		locale?: string;
		fallback?: string;
		animate?: boolean;
		ariaLive?: TimezoneAriaLive;
	}>(),
	{
		format: "12h",
		showAbbreviation: undefined,
		showZoneLabel: undefined,
		zoneName: "abbreviation",
		live: false,
		locale: "en-US",
		fallback: undefined,
		animate: true,
		ariaLive: undefined,
	},
);

const emit = defineEmits<{
	error: [zone: string];
}>();

const resolvedZone = computed(() => resolveTimezone(props.zone));
const now = ref<Date>(new Date());
const reducedMotion = ref<boolean>(prefersReducedMotion());
let unsubscribeClock: (() => void) | null = null;
let unsubscribeMotion: (() => void) | null = null;

onMounted(() => {
	unsubscribeMotion = subscribeReducedMotion((next) => {
		reducedMotion.value = next;
	});
});

watch(
	[() => props.zone, () => props.live, resolvedZone],
	([zone, live, resolved]) => {
		unsubscribeClock?.();
		unsubscribeClock = null;
		if (!resolved) {
			emit("error", zone);
			return;
		}
		unsubscribeClock = subscribeClock(live, (next) => {
			now.value = next;
		});
	},
	{ immediate: true },
);

onBeforeUnmount(() => {
	unsubscribeClock?.();
	unsubscribeMotion?.();
});

const showLabel = computed(() => props.showZoneLabel ?? props.showAbbreviation ?? true);
const shouldAnimate = computed(() => props.animate && !reducedMotion.value);
const resolvedAriaLive = computed(() => resolveTimezoneAriaLive(props.ariaLive, props.live));
const clockKey = computed(
	() =>
		`${resolvedZone.value ?? ""}-${props.format}-${showLabel.value ? props.zoneName : "plain"}-${props.live ? "live" : "minute"}`,
);

const label = computed(() => {
	if (!resolvedZone.value) return "";
	return formatTimezoneTime({
		date: now.value,
		locale: props.locale,
		timeZone: resolvedZone.value,
		format: props.format,
		showZoneLabel: showLabel.value,
		zoneName: props.zoneName,
		live: props.live,
	});
});

const dateTime = computed(() =>
	resolvedZone.value ? toTimezoneDateTime(now.value, resolvedZone.value) : "",
);
const cells = computed(() => buildTimeLabelCells(label.value));
</script>

<template>
	<output v-if="!resolvedZone" class="dates-tz-error" :title="zone">
		<slot name="fallback">
			{{ fallback ?? `Unknown timezone: ${zone}` }}
		</slot>
	</output>
	<time v-else class="dates-tz-clock" :datetime="dateTime" :title="`${zone} (${resolvedZone})`">
		<span class="dates-lab-sr" :aria-live="resolvedAriaLive">
			{{ label }}
		</span>
		<span
			v-if="shouldAnimate"
			:key="clockKey"
			aria-hidden="true"
			style="display: inline-flex; align-items: baseline"
		>
			<template v-for="cell in cells" :key="cell.key">
				<RollingDigit v-if="cell.kind === 'digit'" :char="cell.char" :animate="shouldAnimate" />
				<span
					v-else-if="cell.kind === 'colon'"
					class="dates-tz-colon"
					:data-live="live || undefined"
					aria-hidden="true"
				>
					{{ cell.char }}
				</span>
				<span v-else-if="cell.kind === 'space'">&nbsp;</span>
				<span v-else :key="`${cell.key}-${cell.char}`" class="dates-tz-glyph">{{ cell.char }}</span>
			</template>
		</span>
		<span v-else aria-hidden="true">{{ label }}</span>
	</time>
</template>
