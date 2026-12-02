<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="ItemHeader + ItemFooter">
	<Item.Root>
		<Item.Header>
			<span class="text-sm font-medium">{previewCopy("Team Project", "团队项目")}</span>
		</Item.Header>
		<Item.Content>
			<Item.Title>{previewCopy("Website Redesign", "网站改版")}</Item.Title>
			<Item.Description>
				{previewCopy(
					"Complete overhaul of the company website with modern design principles and improved user experience.",
					"运用现代设计原则全面改版公司网站，改善用户体验。"
				)}
			</Item.Description>
		</Item.Content>
		<Item.Footer>
			<span class="text-sm text-muted-foreground"
				>{previewCopy("Updated 5 minutes ago", "更新于 5 分钟前")}</span
			>
		</Item.Footer>
	</Item.Root>
	<Item.Root variant="outline">
		<Item.Header>
			<span class="text-sm font-medium">{previewCopy("Client Work", "客户项目")}</span>
		</Item.Header>
		<Item.Content>
			<Item.Title>{previewCopy("Mobile App Development", "移动应用开发")}</Item.Title>
			<Item.Description>
				{previewCopy(
					"Building a cross-platform mobile application for iOS and Android with React Native.",
					"使用 React Native 构建适用于 iOS 和 Android 的跨平台移动应用。"
				)}
			</Item.Description>
		</Item.Content>
		<Item.Footer>
			<span class="text-sm text-muted-foreground"
				>{previewCopy("Status: In Progress", "状态：进行中")}</span
			>
		</Item.Footer>
	</Item.Root>
	<Item.Root variant="muted">
		<Item.Header>
			<span class="text-sm font-medium">{previewCopy("Documentation", "文档")}</span>
		</Item.Header>
		<Item.Content>
			<Item.Title>{previewCopy("API Integration Guide", "API 集成指南")}</Item.Title>
			<Item.Description>
				{previewCopy(
					"Step-by-step instructions for integrating third-party APIs with authentication and error handling.",
					"分步介绍如何集成第三方 API，并处理身份验证和错误。"
				)}
			</Item.Description>
		</Item.Content>
		<Item.Footer>
			<span class="text-sm text-muted-foreground"
				>{previewCopy("Category: Technical • 3 attachments", "类别：技术 · 3 个附件")}</span
			>
		</Item.Footer>
	</Item.Root>
</Example>
