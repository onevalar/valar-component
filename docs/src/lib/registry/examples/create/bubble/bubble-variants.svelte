<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Variants">
	<div class="flex w-full max-w-md flex-col gap-8">
		<Bubble.Root>
			<Bubble.Content>
				{previewCopy(
					"Default bubbles use the primary color for the active user side of a chat.",
					"默认气泡用主题色标识当前用户的消息。"
				)}
			</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root variant="secondary">
			<Bubble.Content>
				{previewCopy(
					"Secondary bubbles are the standard neutral surface for assistant and conversation content.",
					"次要气泡使用中性底色，适合展示助手回复和一般对话。"
				)}
			</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root variant="muted">
			<Bubble.Content>
				{previewCopy(
					"Muted bubbles lower the emphasis for quiet system notes or for displaying supporting content.",
					"弱化气泡可用于不打扰阅读的系统提示或补充内容。"
				)}
			</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root variant="tinted" align="end">
			<Bubble.Content>
				{previewCopy(
					"Tinted bubbles use a softer primary tint when primary fill is too strong.",
					"主题色填充过于醒目时，可以改用浅色气泡。"
				)}
			</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root variant="outline">
			<Bubble.Content>
				{previewCopy(
					"Outline bubbles can be used to frame message content and give it a border.",
					"描边气泡用边框围住消息内容。"
				)}
			</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root variant="destructive">
			<Bubble.Content>
				{previewCopy(
					"Destructive bubbles flag errors or failed actions in a conversation.",
					"危险样式的气泡用于标记对话中的错误或失败操作。"
				)}
			</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root variant="ghost">
			<Bubble.Content>
				<span class="whitespace-pre-wrap">
					{previewCopy(
						`Ghost bubbles work for assistant text and other content that should not be framed.

This is perfect for assistant messages that should not have a frame and can take the full width of the container.

Ghost bubbles are full width and can take the full width of the container.
`,
						`无边框气泡适合助手回复，以及其他不需要边框的内容。

不需要外框的助手回复可以利用容器的全部宽度。

这种气泡会延伸至容器的两侧。`
					)}
				</span>
			</Bubble.Content>
		</Bubble.Root>
	</div>
</Example>
