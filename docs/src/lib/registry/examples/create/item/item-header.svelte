<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="ItemHeader">
	<Item.Root>
		<Item.Header>
			<span class="text-sm font-medium">{previewCopy("Design System", "设计系统")}</span>
		</Item.Header>
		<Item.Content>
			<Item.Title>{previewCopy("Component Library", "组件库")}</Item.Title>
			<Item.Description>
				{previewCopy(
					"A comprehensive collection of reusable UI components for building consistent interfaces.",
					"一套可复用的界面组件，用于构建风格一致的界面。"
				)}
			</Item.Description>
		</Item.Content>
	</Item.Root>
	<Item.Root variant="outline">
		<Item.Header>
			<span class="text-sm font-medium">{previewCopy("Marketing", "市场营销")}</span>
		</Item.Header>
		<Item.Content>
			<Item.Title>{previewCopy("Campaign Analytics", "营销活动分析")}</Item.Title>
			<Item.Description>
				{previewCopy(
					"Track performance metrics and engagement rates across all marketing channels.",
					"追踪各营销渠道的业绩指标和互动率。"
				)}
			</Item.Description>
		</Item.Content>
	</Item.Root>
	<Item.Root variant="muted">
		<Item.Header>
			<span class="text-sm font-medium">{previewCopy("Engineering", "工程")}</span>
		</Item.Header>
		<Item.Content>
			<Item.Title>{previewCopy("API Documentation", "API 文档")}</Item.Title>
			<Item.Description>
				{previewCopy(
					"Complete reference guide for all available endpoints and authentication methods.",
					"所有可用端点和身份验证方法的完整参考指南。"
				)}
			</Item.Description>
		</Item.Content>
	</Item.Root>
</Example>
