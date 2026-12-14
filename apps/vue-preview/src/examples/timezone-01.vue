<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { ref, onMounted, onUnmounted } from "vue";
const { chinese: zh = false } = defineProps<{ chinese?: boolean }>();
const hour12 = ref(false);
const now = ref(0);
const zones = ["Asia/Shanghai", "Europe/London", "America/New_York"];
const tick = () => {
	now.value = Date.now();
};
let id: number;
onMounted(() => {
	tick();
	id = window.setInterval(tick, 1000);
});
onUnmounted(() => clearInterval(id));
function time(date: number, timeZone: string, hour12: boolean) {
	return date
		? new Intl.DateTimeFormat(zh ? "zh-CN" : "en-US", {
				timeZone,
				hour12,
				timeStyle: "medium",
				dateStyle: "short",
			}).format(date)
		: "…";
}
</script>
<template>
	<section class="mx-auto grid w-full max-w-md min-w-0 gap-3 p-3 text-sm">
		<template v-for="item in zones" :key="item"
			><div class="flex flex-wrap justify-between gap-2 border-b pb-2">
				<span>{{
					zh ? ["上海", "伦敦", "纽约"][zones.indexOf(item)] : item.split("/")[1].replace("_", " ")
				}}</span
				><span class="tabular-nums">{{ time(now, item, hour12) }}</span>
			</div></template
		><Button variant="outline" :aria-pressed="hour12" @click="hour12 = !hour12">{{
			zh ? "12 小时制" : "12-hour clock"
		}}</Button>
	</section>
</template>
