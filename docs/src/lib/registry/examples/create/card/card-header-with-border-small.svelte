<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Header with Border (Small)">
	<Card.Root size="sm" class="mx-auto w-full max-w-sm">
		<Card.Header class="border-b">
			<Card.Title>{previewCopy("Header with Border", "带边框的页头")}</Card.Title>
			<Card.Description>
				{previewCopy(
					"This is a small card with a header that has a bottom border.",
					"这是一张小号卡片，页头带有下边框。"
				)}
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<p>
				{previewCopy(
					"The header has a border-b class applied, creating a visual separation between the header and content sections.",
					"页头使用 border-b 绘制下边框，将页头和正文分隔开。"
				)}
			</p>
		</Card.Content>
	</Card.Root>
</Example>
