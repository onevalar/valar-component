<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const quickReplies = [
		{
			label: previewCopy("I need help with my account.", "我的账号遇到了问题。"),
			message: "I need help with my account.",
		},
		{
			label: previewCopy("I forgot my password.", "我忘记了密码。"),
			message: "I forgot my password.",
		},
		{
			label: previewCopy(
				"I have another question. I'd like to talk to a human. Can you help me?",
				"我还有一个问题，想和人工客服聊聊。能帮我转接吗？"
			),
			message: "I have another question.",
		},
	];
</script>

<Example title="Button & Links">
	<div class="flex w-full max-w-md flex-col gap-8">
		<Bubble.Root>
			<Bubble.Content>
				{#snippet child({ props })}
					<a href="#/" {...props}>{previewCopy("This bubble is a link.", "这条气泡是一个链接。")}</a
					>
				{/snippet}
			</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root variant="secondary">
			<Bubble.Content>
				{#snippet child({ props })}
					<button type="button" {...props}
						>{previewCopy(
							"This one is a button you can click.",
							"这条气泡是一个可以点击的按钮。"
						)}</button
					>
				{/snippet}
			</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root variant="muted">
			<Bubble.Content>
				{#snippet child({ props })}
					<button type="button" {...props}>
						{previewCopy(
							"You can also do tinted buttons. Even ones that are multilines.",
							"按钮也可以使用浅色底纹，文字换行后仍然适用。"
						)}
					</button>
				{/snippet}
			</Bubble.Content>
		</Bubble.Root>
		<Marker.Root variant="separator">
			<Marker.Content>{previewCopy("Chat Suggestions", "对话建议")}</Marker.Content>
		</Marker.Root>
		<Bubble.Root>
			<Bubble.Content
				>{previewCopy("How can I help you today?", "今天有什么可以帮你的？")}</Bubble.Content
			>
		</Bubble.Root>
		<Bubble.Group>
			{#each quickReplies as reply (reply.label)}
				<Bubble.Root variant="outline" align="end">
					<Bubble.Content class="border-dashed border-primary">
						{#snippet child({ props })}
							<button type="button" {...props} onclick={() => toast(reply.message)}>
								{reply.label}
							</button>
						{/snippet}
					</Bubble.Content>
				</Bubble.Root>
			{/each}
		</Bubble.Group>
	</div>
</Example>
