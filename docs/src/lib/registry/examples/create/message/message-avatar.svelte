<script lang="ts">
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Avatar">
	<div class="flex w-full max-w-md flex-col gap-10">
		<Message.Root>
			<Message.Avatar>
				<Avatar.Root>
					<Avatar.Image src="/favicon.svg" alt="Valar" class="grayscale" />
					<Avatar.Fallback>CN</Avatar.Fallback>
				</Avatar.Root>
			</Message.Avatar>
			<Message.Content>
				<Bubble.Root variant="muted">
					<Bubble.Content
						>{previewCopy(
							"Something went wrong. Any idea?",
							"出错了。知道是什么原因吗？"
						)}</Bubble.Content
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
					<Bubble.Content>
						{previewCopy(
							"I checked the latest deployment and found the build failed during dependency installation.",
							"我看了最近一次部署，发现构建在安装依赖时失败了。"
						)}
					</Bubble.Content>
				</Bubble.Root>
			</Message.Content>
		</Message.Root>
		<Message.Root align="end">
			<Message.Avatar>
				<Avatar.Root>
					<Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
					<Avatar.Fallback>ER</Avatar.Fallback>
				</Avatar.Root>
			</Message.Avatar>
			<Message.Content>
				<Bubble.Root variant="muted">
					<Bubble.Content
						>{previewCopy(
							"Something went wrong. Any idea?",
							"出错了。知道是什么原因吗？"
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
					<Bubble.Content class="space-y-2">
						<div>
							{previewCopy(
								"I checked the latest deployment and found the build failed during dependency installation.",
								"我看了最近一次部署，发现构建在安装依赖时失败了。"
							)}
						</div>
						<div>
							{previewCopy(
								"Can you share the exact error message from the logs?",
								"能把日志里的具体错误信息发给我吗？"
							)}
						</div>
					</Bubble.Content>
				</Bubble.Root>
			</Message.Content>
		</Message.Root>
		<Message.Root>
			<Message.Avatar>
				<Avatar.Root>
					<Avatar.Fallback>CN</Avatar.Fallback>
				</Avatar.Root>
			</Message.Avatar>
			<Message.Content>
				<Bubble.Root variant="destructive">
					<Bubble.Content
						>{previewCopy(
							"Something went wrong. Any idea?",
							"出错了。知道是什么原因吗？"
						)}</Bubble.Content
					>
				</Bubble.Root>
			</Message.Content>
		</Message.Root>
	</div>
</Example>
