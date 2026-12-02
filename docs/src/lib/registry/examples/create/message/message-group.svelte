<script lang="ts">
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Group">
	<div class="flex w-full max-w-md flex-col gap-10">
		<Message.Group>
			<Message.Root>
				<Message.Content>
					<Bubble.Root variant="muted">
						<Bubble.Content
							>{previewCopy(
								"I checked the registry addresses.",
								"我检查过注册表地址了。"
							)}</Bubble.Content
						>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
			<Message.Root>
				<Message.Content>
					<Bubble.Root variant="muted">
						<Bubble.Content>
							{previewCopy(
								"The component and example JSON now live under the UI registry.",
								"组件和示例 JSON 现在都在 UI 注册表下。"
							)}
						</Bubble.Content>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
		</Message.Group>
		<Message.Group>
			<Message.Root align="end">
				<Message.Content>
					<Bubble.Root variant="muted">
						<Bubble.Content
							>{previewCopy(
								"I checked the registry addresses.",
								"我检查过注册表地址了。"
							)}</Bubble.Content
						>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
			<Message.Root align="end">
				<Message.Content>
					<Bubble.Root variant="muted">
						<Bubble.Content>
							{previewCopy(
								"The component and example JSON now live under the UI registry.",
								"组件和示例 JSON 现在都在 UI 注册表下。"
							)}
						</Bubble.Content>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
		</Message.Group>
		<Message.Group>
			<Message.Root align="end">
				<Message.Avatar />
				<Message.Content>
					<Bubble.Root variant="muted">
						<Bubble.Content
							>{previewCopy(
								"I checked the registry addresses.",
								"我检查过注册表地址了。"
							)}</Bubble.Content
						>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
			<Message.Root align="end">
				<Message.Avatar>
					<Avatar.Root>
						<Avatar.Image src="/favicon.svg" alt="Valar" />
						<Avatar.Fallback>CN</Avatar.Fallback>
					</Avatar.Root>
				</Message.Avatar>
				<Message.Content>
					<Bubble.Root variant="muted">
						<Bubble.Content>
							{previewCopy(
								"The component and example JSON now live under the UI registry.",
								"组件和示例 JSON 现在都在 UI 注册表下。"
							)}
						</Bubble.Content>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
		</Message.Group>
		<Message.Group>
			<Message.Root>
				<Message.Avatar />
				<Message.Content>
					<Bubble.Root variant="muted">
						<Bubble.Content
							>{previewCopy(
								"I checked the registry addresses.",
								"我检查过注册表地址了。"
							)}</Bubble.Content
						>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
			<Message.Root>
				<Message.Avatar>
					<Avatar.Root>
						<Avatar.Image src="/favicon.svg" alt="Valar" />
						<Avatar.Fallback>CN</Avatar.Fallback>
					</Avatar.Root>
				</Message.Avatar>
				<Message.Content>
					<Bubble.Root variant="muted">
						<Bubble.Content>
							{previewCopy(
								"The component and example JSON now live under the UI registry.",
								"组件和示例 JSON 现在都在 UI 注册表下。"
							)}
						</Bubble.Content>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
		</Message.Group>
	</div>
</Example>
