<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Progress } from "$lib/registry/ui/progress/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const files = $derived([
		{
			id: "1",
			name: "document.pdf",
			progress: 45,
			timeRemaining: previewCopy("2m 30s", "2分30秒"),
		},
		{
			id: "2",
			name: "presentation.pptx",
			progress: 78,
			timeRemaining: previewCopy("45s", "45秒"),
		},
		{
			id: "3",
			name: "spreadsheet.xlsx",
			progress: 12,
			timeRemaining: previewCopy("5m 12s", "5分12秒"),
		},
		{
			id: "4",
			name: "image.jpg",
			progress: 100,
			timeRemaining: previewCopy("Complete", "已完成"),
		},
	]);
</script>

<Example title="File Upload List">
	<Item.Group>
		{#each files as file (file.id)}
			<Item.Root size="xs" class="px-0">
				<Item.Media variant="icon">
					<IconPlaceholder
						lucide="FileIcon"
						tabler="IconFile"
						hugeicons="FileIcon"
						phosphor="FileIcon"
						remixicon="RiFileLine"
						class="size-5"
					/>
				</Item.Media>
				<Item.Content class="inline-block truncate">
					<Item.Title class="inline">{file.name}</Item.Title>
				</Item.Content>
				<Item.Content>
					<Progress aria-label={file.name} value={file.progress} class="w-32" />
				</Item.Content>
				<Item.Actions class="w-16 justify-end">
					<span class="text-sm text-muted-foreground">{file.timeRemaining}</span>
				</Item.Actions>
			</Item.Root>
		{/each}
	</Item.Group>
</Example>
