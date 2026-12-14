<script lang="ts">
	import { Input } from "$lib/registry/ui/input/index.js";
	import {
		Accordion,
		AccordionItem,
		AccordionTrigger,
		AccordionContent,
	} from "$lib/registry/ui/accordion/index.js";
	let { chinese: zh = false }: { chinese?: boolean } = $props();
	let query = $state("");
	const items = $derived(
		zh
			? [
					["如何邀请成员？", "在团队设置中选择邀请，填写邮箱。"],
					["谁能导出数据？", "管理员可以在设置中导出 CSV。"],
					["如何静音？", "在通知中暂停提醒。"],
				]
			: [
					["How do I invite members?", "Choose Invite in team settings and enter an email."],
					["Who can export data?", "Admins can export CSV in settings."],
					["How do I mute alerts?", "Pause alerts in Notifications."],
				],
	);
	const matches = $derived(
		items.filter((row) =>
			query
				.trim()
				.toLowerCase()
				.split(/\s+/)
				.every((term) => row.join(" ").toLowerCase().includes(term)),
		),
	);
</script>

<section class="mx-auto grid w-full min-w-0 max-w-md gap-3 p-3 text-sm">
	<label class="grid gap-2">
		{zh ? "搜索问答" : "Search questions and answers"}<Input bind:value={query} />
	</label>
	{#if !matches.length}<p role="status">
			{zh ? "没有匹配结果" : "No matches"}
		</p>{/if}<Accordion type="single">
		{#each matches as item (item[0])}<AccordionItem value={item[0]}>
				<AccordionTrigger>{item[0]}</AccordionTrigger><AccordionContent>{item[1]}</AccordionContent>
			</AccordionItem>{/each}
	</Accordion>
</section>
