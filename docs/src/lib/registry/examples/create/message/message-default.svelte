<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Message">
	<div class="flex w-full max-w-md min-w-0 flex-col gap-10">
		<Message.Root align="end">
			<Message.Content>
				<Bubble.Root>
					<Bubble.Content
						>{previewCopy(
							"Deploying to prod real quick.",
							"我去快速部署到生产环境。"
						)}</Bubble.Content
					>
				</Bubble.Root>
			</Message.Content>
		</Message.Root>
		<Message.Root>
			<Message.Content>
				<Bubble.Root variant="muted">
					<Bubble.Content
						>{previewCopy(
							"It's 4:55 PM. On a Friday.",
							"今天可是周五，已经下午 4:55 了。"
						)}</Bubble.Content
					>
				</Bubble.Root>
			</Message.Content>
		</Message.Root>
		<Message.Root align="end">
			<Message.Content>
				<Bubble.Root>
					<Bubble.Content>{previewCopy("It's a one-line change.", "就改一行。")}</Bubble.Content>
				</Bubble.Root>
			</Message.Content>
		</Message.Root>
		<Message.Root>
			<Message.Content>
				<Bubble.Group>
					<Bubble.Root variant="muted">
						<Bubble.Content>
							{previewCopy(
								"It's always a one-line change 😭. Make sure to run the tests this time.",
								"每次都说只改一行 😭。这次记得运行测试。"
							)}
						</Bubble.Content>
					</Bubble.Root>
					<Bubble.Root variant="muted">
						<Bubble.Content>{previewCopy("Alright, go for it.", "好，开始吧。")}</Bubble.Content>
					</Bubble.Root>
				</Bubble.Group>
			</Message.Content>
		</Message.Root>
	</div>
</Example>
