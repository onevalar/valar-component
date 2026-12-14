<script setup lang="ts">
import { ref, watch } from "vue";
import { shouldDigitRollUp } from "../../../groups/dates/timezone-core";

const props = defineProps<{
	char: string;
	animate: boolean;
}>();

const roll = ref<{ prev: string; dir: "up" | "down"; seq: number } | null>(null);

watch(
	() => props.char,
	(next, prev) => {
		if (!props.animate || !prev || prev === next) return;
		const dir = shouldDigitRollUp(prev, next) ? "up" : "down";
		roll.value = { prev, dir, seq: (roll.value?.seq ?? 0) + 1 };
	},
);
</script>

<template>
	<span v-if="!animate">{{ char }}</span>
	<span v-else class="dates-tz-digit" aria-hidden="true">
		<span
			v-if="roll"
			:key="`out-${roll.seq}`"
			class="dates-tz-digit-out"
			:data-dir="roll.dir"
			@animationend="roll = null"
		>
			{{ roll.prev }}
		</span>
		<span
			:key="roll ? `in-${roll.seq}` : 'init'"
			:class="roll ? 'dates-tz-digit-in' : undefined"
			:data-dir="roll?.dir"
		>
			{{ char }}
		</span>
	</span>
</template>
