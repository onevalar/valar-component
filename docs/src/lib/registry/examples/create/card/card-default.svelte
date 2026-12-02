<script lang="ts">
	import * as Button from "$lib/registry/ui/button/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Default Size">
	<Card.Root size="default" class="mx-auto w-full max-w-sm">
		<Card.Header>
			<Card.Title>{previewCopy("Default Card", "默认卡片")}</Card.Title>
			<Card.Description
				>{previewCopy(
					"This card uses the default size variant.",
					"这张卡片使用默认尺寸。"
				)}</Card.Description
			>
		</Card.Header>
		<Card.Content>
			<p>
				{previewCopy(
					'The card component supports a size prop that defaults to "default" for standard spacing and sizing.',
					"卡片的 size 属性默认为「default」，使用标准间距和尺寸。"
				)}
			</p>
		</Card.Content>
		<Card.Footer>
			<Button.Root variant="outline" class="w-full">{previewCopy("Action", "操作")}</Button.Root>
		</Card.Footer>
	</Card.Root>
</Example>
