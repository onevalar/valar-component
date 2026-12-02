<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Dropdown">
	<Tabs.Root value="overview">
		<div class="flex items-center justify-between">
			<Tabs.List>
				<Tabs.Trigger value="overview">{previewCopy("Overview", "概览")}</Tabs.Trigger>
				<Tabs.Trigger value="analytics">{previewCopy("Analytics", "分析")}</Tabs.Trigger>
				<Tabs.Trigger value="reports">{previewCopy("Reports", "报告")}</Tabs.Trigger>
			</Tabs.List>
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet child({ props })}
						<Button variant="ghost" size="icon-sm" {...props}>
							<IconPlaceholder
								lucide="MoreHorizontalIcon"
								tabler="IconDots"
								hugeicons="MoreHorizontalCircle01Icon"
								phosphor="DotsThreeOutlineIcon"
								remixicon="RiMoreLine"
							/>
							<span class="sr-only">{previewCopy("More options", "更多选项")}</span>
						</Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end">
					<DropdownMenu.Item>{previewCopy("Settings", "设置")}</DropdownMenu.Item>
					<DropdownMenu.Item>{previewCopy("Export", "导出")}</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Item>{previewCopy("Archive", "归档")}</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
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
