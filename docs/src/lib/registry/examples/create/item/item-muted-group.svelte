<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Muted - ItemGroup">
	<Item.Group>
		<Item.Root variant="muted">
			<Item.Content>
				<Item.Title>{previewCopy("Item 1", "项目 1")}</Item.Title>
				<Item.Description
					>{previewCopy("First item in muted group.", "弱化样式组内的第一项。")}</Item.Description
				>
			</Item.Content>
			<Item.Actions>
				<Button variant="outline" size="sm">{previewCopy("Action", "操作")}</Button>
			</Item.Actions>
		</Item.Root>
		<Item.Root variant="muted">
			<Item.Content>
				<Item.Title>{previewCopy("Item 2", "项目 2")}</Item.Title>
				<Item.Description
					>{previewCopy("Second item in muted group.", "弱化样式组内的第二项。")}</Item.Description
				>
			</Item.Content>
			<Item.Actions>
				<Button variant="outline" size="sm">{previewCopy("Action", "操作")}</Button>
			</Item.Actions>
		</Item.Root>
		<Item.Root variant="muted">
			<Item.Content>
				<Item.Title>{previewCopy("Item 3", "项目 3")}</Item.Title>
				<Item.Description
					>{previewCopy("Third item in muted group.", "弱化样式组内的第三项。")}</Item.Description
				>
			</Item.Content>
			<Item.Actions>
				<Button variant="outline" size="sm">{previewCopy("Action", "操作")}</Button>
			</Item.Actions>
		</Item.Root>
	</Item.Group>
</Example>
