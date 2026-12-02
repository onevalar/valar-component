<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Alignment">
	<div class="flex w-full max-w-md flex-col gap-8">
		<Bubble.Root variant="muted">
			<Bubble.Content
				>{previewCopy(
					"This bubble is aligned to the start.",
					"这条气泡与起始侧对齐。"
				)}</Bubble.Content
			>
		</Bubble.Root>
		<Bubble.Root align="end">
			<Bubble.Content
				>{previewCopy(
					"This bubble is aligned to the end.",
					"这条气泡与结束侧对齐。"
				)}</Bubble.Content
			>
		</Bubble.Root>
		<Bubble.Root variant="muted">
			<Bubble.Content>
				{previewCopy(
					"This multiline bubble is aligned to the start. The corners should adjust when the text wraps to show the grouped side of the conversation.",
					"这是一条靠起始侧对齐的多行气泡。文字换行后，观察圆角如何标示这组消息所在的一侧。"
				)}
			</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root align="end">
			<Bubble.Content>
				{previewCopy(
					"This multiline bubble is aligned to the end. It should sit on the opposite side with the matching corner radius for wrapped text.",
					"这是一条靠结束侧对齐的多行气泡。文字换行时，它应显示在对侧，并使用与该侧匹配的圆角。"
				)}
			</Bubble.Content>
		</Bubble.Root>
	</div>
</Example>
