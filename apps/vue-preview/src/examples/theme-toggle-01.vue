<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { ref } from "vue";
const { chinese: zh = false } = defineProps<{ chinese?: boolean }>();
const dark = ref(false);
</script>
<template>
	<div class="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
		<div :class="dark ? 'dark' : 'scheme-light [--background:Canvas] [--foreground:CanvasText]'">
			<div
				class="flex flex-wrap items-center gap-3 rounded-lg border bg-background p-4 text-foreground"
			>
				{{ dark ? (zh ? "深色" : "Dark") : zh ? "浅色" : "Light"
				}}<Button :aria-pressed="dark" variant="outline" @click="dark = !dark">{{
					zh ? "深色模式" : "Dark mode"
				}}</Button>
			</div>
		</div>
	</div>
</template>
