<script lang="ts">
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Input and Button" containerClass="col-span-full">
	<Tabs.Root value="overview" class="mx-auto w-full max-w-lg">
		<div class="flex items-center gap-4">
			<Tabs.List>
				<Tabs.Trigger value="overview">{previewCopy("Overview", "概览")}</Tabs.Trigger>
				<Tabs.Trigger value="analytics">{previewCopy("Analytics", "分析")}</Tabs.Trigger>
			</Tabs.List>
			<div class="ml-auto flex items-center gap-2">
				<Input placeholder={previewCopy("Search...", "搜索…")} class="w-44" />
				<Button>{previewCopy("Action", "操作")}</Button>
			</div>
		</div>
		<div class="border style-valar:rounded-lg style-valar:p-4">
			<Tabs.Content value="overview">
				{previewCopy(
					"View your dashboard metrics and key performance indicators.",
					"查看仪表盘指标和关键绩效指标。"
				)}
			</Tabs.Content>
			<Tabs.Content value="analytics">
				{previewCopy(
					"Detailed analytics and insights about your data.",
					"查看数据的详细分析与解读。"
				)}
			</Tabs.Content>
			<Tabs.Content value="reports"
				>{previewCopy("Generate and view custom reports.", "生成并查看自定义报告。")}</Tabs.Content
			>
		</div>
	</Tabs.Root>
</Example>
