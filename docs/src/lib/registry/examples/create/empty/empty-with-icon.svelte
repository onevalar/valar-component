<script lang="ts">
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Icon">
	<Empty.Root class="border">
		<Empty.Header>
			<Empty.Media variant="icon">
				<IconPlaceholder
					lucide="FolderIcon"
					tabler="IconFolder"
					hugeicons="Folder01Icon"
					phosphor="FolderIcon"
					remixicon="RiFolderLine"
				/>
			</Empty.Media>
			<Empty.Title>{previewCopy("Nothing to see here", "暂无内容")}</Empty.Title>
			<Empty.Description>
				{previewCopy("No posts have been created yet. Get started by", "暂时没有帖子。你可以")}
				<a href="#/">{previewCopy("creating your first post", "发布第一篇帖子")}</a>{previewCopy(
					".",
					"。"
				)}
			</Empty.Description>
		</Empty.Header>
		<Empty.Content>
			<Button variant="outline">
				<IconPlaceholder
					lucide="PlusIcon"
					tabler="IconPlus"
					hugeicons="PlusSignIcon"
					phosphor="PlusIcon"
					remixicon="RiAddLine"
					data-icon="inline-start"
				/>
				{previewCopy("New Post", "发布帖子")}
			</Button>
		</Empty.Content>
	</Empty.Root>
</Example>
