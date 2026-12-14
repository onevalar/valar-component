<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { ref } from "vue";
const { chinese: zh = false } = defineProps<{ chinese?: boolean }>();
const open = ref(true);
const details = ref(false);
</script>
<template>
	<section class="mx-auto grid w-full max-w-md min-w-0 gap-3 p-3 text-sm">
		<div class="flex flex-wrap items-center gap-2 rounded-xl border bg-muted p-3">
			<template v-if="open"
				><strong class="grow">{{ zh ? "离线编辑已上线" : "Offline editing is here" }}</strong
				><Button size="sm" variant="outline" :aria-expanded="details" @click="details = !details">{{
					zh ? "详情" : "Details"
				}}</Button></template
			><Button
				size="sm"
				variant="ghost"
				@click="
					open = !open;
					details = false;
				"
				>{{ open ? (zh ? "关闭" : "Dismiss") : zh ? "恢复公告" : "Restore announcement" }}</Button
			><template v-if="open && details"
				><p class="w-full">
					{{ zh ? "重新联网后自动同步草稿。" : "Drafts sync when you reconnect." }}
				</p></template
			>
		</div>
	</section>
</template>
