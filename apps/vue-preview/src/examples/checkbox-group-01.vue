<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { Checkbox } from "@valar/vue-ui/checkbox";
import { ref } from "vue";
const { chinese: zh = false } = defineProps<{ chinese?: boolean }>();
const more = ref(false);
const selected = ref([true, false, false, false]);
</script>
<template>
	<div class="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
		<strong>{{ zh ? "通知" : "Notifications" }} · {{ selected.filter(Boolean).length }}/4</strong
		><label
			class="flex items-center gap-2"
			v-for="(item, j) in (zh
				? ['提及', '回复', '项目更新', '每周摘要']
				: ['Mentions', 'Replies', 'Project updates', 'Weekly digest']
			).slice(0, more ? 4 : 2)"
			:key="j"
			><Checkbox v-model="selected[j]" />{{ item }}</label
		><Button :aria-expanded="more" variant="ghost" @click="more = !more">{{
			more ? (zh ? "收起" : "Show less") : zh ? "展开全部" : "Show all"
		}}</Button>
	</div>
</template>
