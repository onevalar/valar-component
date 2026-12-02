<script lang="ts">
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Muted Background">
	<Empty.Root class="bg-muted">
		<Empty.Header>
			<Empty.Title>{previewCopy("No results found", "未找到结果")}</Empty.Title>
			<Empty.Description>
				{previewCopy(
					"No results found for your search. Try adjusting your search terms.",
					"没有找到匹配的结果，请试试其他搜索词。"
				)}
			</Empty.Description>
		</Empty.Header>
		<Empty.Content>
			<Button>{previewCopy("Try again", "重试")}</Button>
			<Button variant="link" href="#/" class="text-muted-foreground">
				{previewCopy("Learn more", "了解更多")}
				<IconPlaceholder
					lucide="ArrowUpRightIcon"
					tabler="IconArrowUpRight"
					hugeicons="ArrowUpRight01Icon"
					phosphor="ArrowUpRightIcon"
					remixicon="RiArrowRightUpLine"
				/>
			</Button>
		</Empty.Content>
	</Empty.Root>
</Example>
