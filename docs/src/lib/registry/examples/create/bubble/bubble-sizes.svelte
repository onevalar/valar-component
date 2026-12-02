<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Sizes">
	<div class="flex w-full max-w-md flex-col gap-8">
		<Bubble.Root>
			<Bubble.Content
				>{previewCopy("This is a one line bubble.", "这是一条单行气泡。")}</Bubble.Content
			>
		</Bubble.Root>
		<Bubble.Root>
			<Bubble.Content>
				{previewCopy(
					"This bubble has multiple lines. It should wrap to the next line and you should see a different radius on the corners.",
					"这是一条多行气泡。文字应当自动换行，你可以看到各个角的圆角半径不同。"
				)}
			</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root>
			<Bubble.Content>
				<p>{previewCopy("This bubble has multiple lines.", "这是一条多行气泡。")}</p>
				<p>
					{previewCopy(
						"It should wrap to the next line and you should see a different radius on the corners.",
						"文字应当自动换行，你可以看到各个角的圆角半径不同。"
					)}
				</p>
				<p>
					{previewCopy(
						"Here is some more text to see how it wraps.",
						"这里再加一些文字，方便观察换行效果。"
					)}
				</p>
			</Bubble.Content>
		</Bubble.Root>
	</div>
</Example>
