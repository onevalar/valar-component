<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Outline - ItemMedia image - Extra Small">
	<Item.Root variant="outline" size="xs">
		<Item.Media variant="image">
			<img
				src="https://avatar.vercel.sh/Project"
				alt={previewCopy("Project", "项目")}
				width={40}
				height={40}
				class="object-cover grayscale"
			/>
		</Item.Media>
		<Item.Content>
			<Item.Title>{previewCopy("Project Dashboard", "项目仪表盘")}</Item.Title>
		</Item.Content>
	</Item.Root>
	<Item.Root variant="outline" size="xs">
		<Item.Media variant="image">
			<img
				src="https://avatar.vercel.sh/Document"
				alt={previewCopy("Document", "文档")}
				width={40}
				height={40}
				class="object-cover grayscale"
			/>
		</Item.Media>
		<Item.Content>
			<Item.Title>{previewCopy("Document", "文档")}</Item.Title>
		</Item.Content>
		<Item.Actions>
			<Button variant="outline" size="sm">{previewCopy("View", "视图")}</Button>
		</Item.Actions>
	</Item.Root>
	<Item.Root variant="outline" size="xs">
		<Item.Media variant="image">
			<img
				src="https://avatar.vercel.sh/File"
				alt={previewCopy("File", "文件")}
				width={40}
				height={40}
				class="object-cover grayscale"
			/>
		</Item.Media>
		<Item.Content>
			<Item.Title>{previewCopy("File Attachment", "文件附件")}</Item.Title>
		</Item.Content>
		<Item.Actions>
			<Button size="sm">{previewCopy("Download", "下载")}</Button>
		</Item.Actions>
	</Item.Root>
</Example>
