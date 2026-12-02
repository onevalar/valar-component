<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="ItemGroup">
	<Item.Group>
		<Item.Root>
			<Item.Content>
				<Item.Title>{previewCopy("Item 1", "项目 1")}</Item.Title>
				<Item.Description
					>{previewCopy("First item in the group.", "组内第一项。")}</Item.Description
				>
			</Item.Content>
		</Item.Root>
		<Item.Root>
			<Item.Content>
				<Item.Title>{previewCopy("Item 2", "项目 2")}</Item.Title>
				<Item.Description
					>{previewCopy("Second item in the group.", "组内第二项。")}</Item.Description
				>
			</Item.Content>
		</Item.Root>
		<Item.Root>
			<Item.Content>
				<Item.Title>{previewCopy("Item 3", "项目 3")}</Item.Title>
				<Item.Description
					>{previewCopy("Third item in the group.", "组内第三项。")}</Item.Description
				>
			</Item.Content>
		</Item.Root>
	</Item.Group>
</Example>
