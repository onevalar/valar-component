<script lang="ts">
	import * as Button from "$lib/registry/ui/button/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Small Size">
	<Card.Root size="sm" class="mx-auto w-full max-w-sm">
		<Card.Header>
			<Card.Title>{previewCopy("Small Card", "小号卡片")}</Card.Title>
			<Card.Description
				>{previewCopy(
					"This card uses the small size variant.",
					"这张卡片使用小号尺寸。"
				)}</Card.Description
			>
		</Card.Header>
		<Card.Content>
			<p>
				{previewCopy(
					'The card component supports a size prop that can be set to "sm" for a more compact appearance.',
					"将卡片的 size 属性设为「sm」，可以让布局更紧凑。"
				)}
			</p>
		</Card.Content>
		<Card.Footer>
			<Button.Root variant="outline" size="sm" class="w-full"
				>{previewCopy("Action", "操作")}</Button.Root
			>
		</Card.Footer>
	</Card.Root>
</Example>
