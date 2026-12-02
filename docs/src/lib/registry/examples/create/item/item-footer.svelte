<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="ItemFooter">
	<Item.Root>
		<Item.Content>
			<Item.Title>{previewCopy("Quarterly Report Q4 2024", "2024 年第四季度报告")}</Item.Title>
			<Item.Description>
				{previewCopy(
					"Financial overview including revenue, expenses, and growth metrics for the fourth quarter.",
					"第四季度财务概览，涵盖收入、支出及增长指标。"
				)}
			</Item.Description>
		</Item.Content>
		<Item.Footer>
			<span class="text-sm text-muted-foreground"
				>{previewCopy("Last updated 2 hours ago", "上次更新于 2 小时前")}</span
			>
		</Item.Footer>
	</Item.Root>
	<Item.Root variant="outline">
		<Item.Content>
			<Item.Title>{previewCopy("User Research Findings", "用户研究结果")}</Item.Title>
			<Item.Description>
				{previewCopy(
					"Insights from interviews and surveys conducted with 50+ users across different demographics.",
					"通过对不同群体的 50 多名用户进行访谈和调查得出的发现。"
				)}
			</Item.Description>
		</Item.Content>
		<Item.Footer>
			<span class="text-sm text-muted-foreground"
				>{previewCopy("Created by Sarah Chen", "由 Sarah Chen 创建")}</span
			>
		</Item.Footer>
	</Item.Root>
	<Item.Root variant="muted">
		<Item.Content>
			<Item.Title>{previewCopy("Product Roadmap", "产品路线图")}</Item.Title>
			<Item.Description>
				{previewCopy(
					"Planned features and improvements scheduled for the next three months.",
					"未来三个月计划推出的功能和改进。"
				)}
			</Item.Description>
		</Item.Content>
		<Item.Footer>
			<span class="text-sm text-muted-foreground">{previewCopy("12 comments", "12 条评论")}</span>
		</Item.Footer>
	</Item.Root>
</Example>
