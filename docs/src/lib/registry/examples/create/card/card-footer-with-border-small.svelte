<script lang="ts">
	import * as Button from "$lib/registry/ui/button/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Footer with Border (Small)">
	<Card.Root size="sm" class="mx-auto w-full max-w-sm">
		<Card.Content>
			<p>
				{previewCopy(
					"The footer has a border-t class applied, creating a visual separation between the content and footer sections.",
					"页脚使用 border-t 绘制上边框，将正文和页脚分隔开。"
				)}
			</p>
		</Card.Content>
		<Card.Footer class="border-t">
			<Button.Root variant="outline" size="sm" class="w-full"
				>{previewCopy("Footer with Border", "带边框的页脚")}</Button.Root
			>
		</Card.Footer>
	</Card.Root>
</Example>
