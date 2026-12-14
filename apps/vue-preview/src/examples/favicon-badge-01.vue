<script setup lang="ts">
import { Badge } from "@valar/vue-ui/badge";
import { Input } from "@valar/vue-ui/input";
import { ref, computed } from "vue";
const { chinese: zh = false } = defineProps<{ chinese?: boolean }>();
const site = ref("https://valar.example/docs");
function domain(value: string) {
	try {
		const url = new URL(value.includes("://") ? value : "https://" + value);
		return /^https?:$/.test(url.protocol) ? url.hostname : "";
	} catch {
		return "";
	}
}
const host = computed(() => domain(site.value.trim()));
</script>
<template>
	<section class="mx-auto grid w-full max-w-md min-w-0 gap-3 p-3 text-sm">
		<label class="grid gap-2">{{ zh ? "站点地址" : "Site address" }}<Input v-model="site" /></label>
		<div role="status" class="min-w-0">
			<Badge variant="outline" class="max-w-full gap-2"
				><template v-if="host === 'valar.example'"
					><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16">
						<path fill="currentColor" d="M0 2h5l3 7 3-7h5L8 16Z" /></svg></template
				><template v-if="host !== 'valar.example'"
					><span aria-hidden="true">{{ host.charAt(0).toUpperCase() || "?" }}</span></template
				><span class="truncate">{{ host || (zh ? "地址无效" : "Invalid address") }}</span></Badge
			>
		</div>
	</section>
</template>
