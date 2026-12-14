<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { ref, watchEffect } from "vue";
const { chinese: zh = false } = defineProps<{ chinese?: boolean }>();
const step = ref(0);
watchEffect((cleanup) => {
	if (step.value === 0) return;
	const id = window.setTimeout(() => {
		step.value = step.value === 1 ? 2 : 0;
	}, 900);
	cleanup(() => clearTimeout(id));
});
</script>
<template>
	<div class="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
		<div aria-live="polite">
			<Button
				:aria-disabled="step !== 0"
				:class="'min-w-24'"
				@click="
					if (step === 0) {
						step = 1;
					}
				"
				>{{
					step === 0
						? zh
							? "保存"
							: "Save"
						: step === 1
							? zh
								? "保存中…"
								: "Saving…"
							: zh
								? "已保存"
								: "Saved"
				}}</Button
			>
		</div>
	</div>
</template>
