<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { computed, onMounted, onUnmounted, ref } from "vue";
import { isReducedMotion } from "../../../groups/content/data";

withDefaults(
	defineProps<{
		items: string[];
		duration?: number;
		reverse?: boolean;
		fadeEdges?: boolean;
		variant?: "default" | "brand" | "warning";
		pauseOnHover?: boolean;
	}>(),
	{
		duration: 12,
		reverse: false,
		fadeEdges: false,
		variant: "default",
		pauseOnHover: true,
	},
);

const emit = defineEmits<{ pauseChange: [paused: boolean] }>();

const manualPaused = ref(false);
const hiddenPaused = ref(false);
const reduced = isReducedMotion();
const paused = computed(() => manualPaused.value || hiddenPaused.value || reduced);

function onVis() {
	hiddenPaused.value = document.hidden;
}

onMounted(() => {
	onVis();
	document.addEventListener("visibilitychange", onVis);
});

onUnmounted(() => {
	document.removeEventListener("visibilitychange", onVis);
});

function togglePause() {
	manualPaused.value = !manualPaused.value;
	emit("pauseChange", manualPaused.value);
}
</script>

<template>
	<div class="vc-stage">
		<div
			class="vc-ribbon vc-focus"
			role="region"
			tabindex="0"
			:aria-label="items.join('，')"
			:data-variant="variant"
			:data-pause-hover="pauseOnHover"
		>
			<div v-if="reduced" class="vc-ribbon-static">
				<span v-for="item in items" :key="item">{{ item }}</span>
			</div>
			<div v-else class="vc-ribbon-viewport" :data-fade="fadeEdges">
				<div
					class="vc-ribbon-track"
					:data-direction="reverse ? 'reverse' : 'forward'"
					:data-paused="paused"
					:style="{ '--vc-ribbon-duration': `${duration}s` }"
				>
					<div
						v-for="half in [0, 1]"
						:key="half"
						class="vc-ribbon-half"
						:aria-hidden="half === 1 || undefined"
					>
						<span v-for="rep in [0, 1]" :key="rep" class="vc-ribbon-seg">
							<span v-for="(text, idx) in items" :key="text">
								<span v-if="idx > 0" class="vc-ribbon-sep">·</span>{{ text }}
							</span>
						</span>
					</div>
				</div>
			</div>
		</div>
		<div class="vc-ribbon-bar">
			<span class="vc-ribbon-status">
				{{ reduced ? "已开启减动（静态展示）" : manualPaused ? "已暂停滚动" : "连续滚动中" }}
			</span>
			<Button :disabled="reduced" size="sm" variant="outline" @click="togglePause">
				{{ manualPaused ? "恢复滚动" : "暂停滚动" }}
			</Button>
		</div>
	</div>
</template>
