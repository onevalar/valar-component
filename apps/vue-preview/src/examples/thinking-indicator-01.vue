<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { ref, watchEffect } from "vue";
const { chinese: zh = false } = defineProps<{ chinese?: boolean }>();
const running = ref(true);
const step = ref(0);
watchEffect((cleanup) => {
	if (!running.value) return;
	const id = window.setInterval(() => {
		step.value = (step.value + 1) % 3;
	}, 1800);
	cleanup(() => clearInterval(id));
});
</script>
<template>
	<div class="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
		<div class="flex items-center gap-2">
			<span
				aria-hidden="true"
				:class="running ? 'size-2 rounded-full bg-primary motion-safe:animate-pulse' : 'hidden'"
			></span
			><span>{{
				running
					? (zh
							? ["思考中…", "整理信息…", "检查结果…"]
							: ["Thinking…", "Organizing…", "Checking…"])[step]
					: zh
						? "已停止"
						: "Stopped"
			}}</span>
		</div>
		<Button
			variant="outline"
			@click="
				running = !running;
				step = 0;
			"
			>{{ running ? (zh ? "停止" : "Stop") : zh ? "重新开始" : "Restart" }}</Button
		>
	</div>
</template>
