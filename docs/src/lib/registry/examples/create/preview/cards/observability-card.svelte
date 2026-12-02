<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
</script>

<Card.Root class="relative w-full max-w-md overflow-hidden pt-0">
	<div class="absolute inset-0 z-30 aspect-video bg-primary opacity-50 mix-blend-color"></div>
	<img
		src="https://images.unsplash.com/photo-1604076850742-4c7221f3101b?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
		alt=""
		title={previewCopy("Photo by mymind on Unsplash", "图片：mymind / Unsplash")}
		class="relative z-20 aspect-video w-full object-cover brightness-60 grayscale"
	/>
	<Card.Header>
		<Card.Title
			>{previewCopy(
				"Observability Plus is replacing Monitoring",
				"Observability Plus 将取代 Monitoring"
			)}</Card.Title
		>
		<Card.Description>
			{previewCopy(
				"Switch to the improved way to explore your data, with natural language. Monitoring will no longer be available on the Pro plan in November, 2025",
				"使用自然语言探索数据。Pro 套餐将于 2025 年 11 月停止提供 Monitoring。"
			)}
		</Card.Description>
	</Card.Header>
	<Card.Footer>
		<Button>
			{previewCopy("Create Query", "创建查询")}
			<IconPlaceholder
				lucide="PlusIcon"
				tabler="IconPlus"
				hugeicons="PlusSignIcon"
				phosphor="PlusIcon"
				remixicon="RiAddLine"
				data-icon="inline-end"
			/>
		</Button>
		<Badge variant="secondary" class="ml-auto">{previewCopy("Warning", "警告")}</Badge>
	</Card.Footer>
</Card.Root>
