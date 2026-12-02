<script lang="ts">
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Group Chat">
	<div class="flex w-full max-w-md flex-col gap-10">
		<Message.Root align="end">
			<Message.Content>
				<Bubble.Root variant="tinted">
					<Bubble.Content
						>{previewCopy(
							"Why is the dashboard showing zero users",
							"为什么仪表盘显示用户数为零？"
						)}</Bubble.Content
					>
				</Bubble.Root>
			</Message.Content>
		</Message.Root>
		<Message.Group>
			<Message.Root>
				<Message.Avatar />
				<Message.Content>
					<Bubble.Root variant="muted">
						<Bubble.Content
							>{previewCopy('Define "zero."', "你说的「零」是指什么？")}</Bubble.Content
						>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
			<Message.Root>
				<Message.Avatar>
					<Avatar.Root>
						<Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
						<Avatar.Fallback>ER</Avatar.Fallback>
					</Avatar.Root>
				</Message.Avatar>
				<Message.Content>
					<Bubble.Root variant="muted">
						<Bubble.Content>{previewCopy("What do you mean?", "什么意思？")}</Bubble.Content>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
		</Message.Group>
		<Message.Root align="end">
			<Message.Content>
				<Bubble.Root variant="tinted">
					<Bubble.Content
						><span class="font-medium">@eve</span>
						{previewCopy("can you check?", "能帮忙看一下吗？")}</Bubble.Content
					>
				</Bubble.Root>
			</Message.Content>
		</Message.Root>
		<Message.Root>
			<Marker.Root role="status">
				<Marker.Icon>
					<Spinner />
				</Marker.Icon>
				<Marker.Content>{previewCopy("Checking the logs...", "正在检查日志…")}</Marker.Content>
			</Marker.Root>
		</Message.Root>
		<Message.Root>
			<Message.Content>
				<Message.Header>Eve</Message.Header>
				<Bubble.Root variant="ghost">
					<Bubble.Content>
						<span class="whitespace-pre-wrap">
							{`${previewCopy("I found the following error in the logs:", "我在日志里发现了这个错误：")}

- Error: No users found
- Stack trace:
  - at src/users/services/user-service.ts:123
  - at src/users/services/get-user.ts:230

${previewCopy("Can you check if the users are being created?", "能检查一下用户是否已创建吗？")}`}
						</span>
					</Bubble.Content>
				</Bubble.Root>
			</Message.Content>
		</Message.Root>
	</div>
</Example>
