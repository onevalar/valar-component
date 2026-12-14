<script setup lang="ts">
import { computed } from "vue";
import {
	buildRevealUnits,
	isCoarsePointer,
	prefersReducedMotion,
	type RevealSplitMode,
} from "../../../groups/text/logic";

const props = withDefaults(
	defineProps<{
		text: string | readonly string[];
		as?: string;
		split?: RevealSplitMode;
		stagger?: number;
		delay?: number;
		blur?: number;
		yOffset?: string | number;
		replayKey?: number;
	}>(),
	{
		as: "p",
		split: "word",
		stagger: 0.09,
		delay: 0,
		blur: 12,
		yOffset: "40%",
		replayKey: 0,
	},
);

const parsed = computed(() => buildRevealUnits(props.text, props.split, props.delay, props.stagger));
const useBlur = computed(() => !isCoarsePointer() && !prefersReducedMotion() && props.blur > 0);
const yVal = computed(() => (typeof props.yOffset === "number" ? `${props.yOffset}px` : props.yOffset));
</script>

<template>
	<template v-if="parsed.accessibleText">
		<span class="sr-only">{{ parsed.accessibleText }}</span>
		<component :is="as" :key="`${replayKey}-${split}`" class="vt-reveal" aria-hidden="true">
			<span v-for="(row, lineIdx) in parsed.unitsByLine" :key="lineIdx" class="vt-reveal-line">
				<span
					v-for="item in row"
					:key="item.key"
					:class="useBlur ? 'vt-reveal-unit' : 'vt-reveal-unit vt-reveal-unit--noblur'"
					:style="{
						'--vt-delay': `${item.delaySec}s`,
						'--vt-blur': `${blur}px`,
						'--vt-y': yVal,
					}"
				>
					{{ item.unit }}<span v-if="item.spaceAfter" class="vt-reveal-space">&nbsp;</span>
				</span>
			</span>
		</component>
	</template>
</template>
