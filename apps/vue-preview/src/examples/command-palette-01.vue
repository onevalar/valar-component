<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import {
	CommandDialog,
	CommandInput,
	CommandList,
	CommandEmpty,
	CommandItem,
} from "@valar/vue-ui/command";
import { ref } from "vue";
const { chinese: zh = false } = defineProps<{ chinese?: boolean }>();
const open = ref(false);
const last = ref("");
</script>
<template>
	<div class="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
		<CommandDialog
			:title="zh ? '搜索命令' : 'Search commands'"
			:description="zh ? '搜索命令' : 'Search commands'"
			v-model:open="open"
			><template #trigger
				><Button>{{ zh ? "搜索命令" : "Search commands" }}</Button></template
			><CommandInput
				:placeholder="zh ? '搜索命令' : 'Search commands'"
				:aria-label="zh ? '搜索命令' : 'Search commands'"
			/><CommandList
				><CommandEmpty>{{ zh ? "无匹配命令" : "No commands found" }}</CommandEmpty
				><CommandItem
					v-for="item in zh ? ['收件箱', '项目', '设置'] : ['Inbox', 'Projects', 'Settings']"
					:key="item"
					:value="item"
					@select="
						last = item;
						open = false;
					"
					>{{ item }}</CommandItem
				></CommandList
			></CommandDialog
		><output>{{ last }}</output>
	</div>
</template>
