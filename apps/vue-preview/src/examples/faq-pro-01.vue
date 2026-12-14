<script setup lang="ts">
import {
	Accordion,
	AccordionItem,
	AccordionTrigger,
	AccordionContent,
} from "@valar/vue-ui/accordion";
import { Input } from "@valar/vue-ui/input";
import { ref, computed } from "vue";
const { chinese: zh = false } = defineProps<{ chinese?: boolean }>();
const query = ref("");
const items = zh
	? [
			["如何邀请成员？", "在团队设置中选择邀请，填写邮箱。"],
			["谁能导出数据？", "管理员可以在设置中导出 CSV。"],
			["如何静音？", "在通知中暂停提醒。"],
		]
	: [
			["How do I invite members?", "Choose Invite in team settings and enter an email."],
			["Who can export data?", "Admins can export CSV in settings."],
			["How do I mute alerts?", "Pause alerts in Notifications."],
		];
const matches = computed(() =>
	items.filter((row) =>
		query.value
			.trim()
			.toLowerCase()
			.split(/\s+/)
			.every((term) => row.join(" ").toLowerCase().includes(term))
	)
);
</script>
<template>
	<section class="mx-auto grid w-full max-w-md min-w-0 gap-3 p-3 text-sm">
		<label class="grid gap-2"
			>{{ zh ? "搜索问答" : "Search questions and answers" }}<Input v-model="query" /></label
		><template v-if="!matches.length"
			><p role="status">{{ zh ? "没有匹配结果" : "No matches" }}</p></template
		><Accordion type="single" collapsible
			><template v-for="item in matches" :key="item[0]"
				><AccordionItem :value="item[0]"
					><AccordionTrigger>{{ item[0] }}</AccordionTrigger
					><AccordionContent>{{ item[1] }}</AccordionContent></AccordionItem
				></template
			></Accordion
		>
	</section>
</template>
