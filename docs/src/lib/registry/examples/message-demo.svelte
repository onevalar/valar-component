<script lang="ts">
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";

	let {
		delivered = "Delivered",
		isTyping = "is typing...",
		reactionsThumbsUp = "Reactions: thumbs up",
		itSAOneLineChange = "It's a one-line change.",
		itS455PMOn = "It's 4:55 PM. On a Friday.",
		alrightLetMeTakeALook = "Alright, let me take a look.",
		deployingToProdRealQuick = "Deploying to prod real quick.",
		itSAlwaysAOneLine = "It's always a one-line change 😭.",
	} = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-6 py-12">
	<Message.Root align="end">
		<Message.Avatar>
			<Avatar.Root>
				<Avatar.Image src="/avatars/10.png" alt="@me" />
				<Avatar.Fallback>ME</Avatar.Fallback>
			</Avatar.Root>
		</Message.Avatar>
		<Message.Content>
			<Bubble.Root>
				<Bubble.Content>{deployingToProdRealQuick}</Bubble.Content>
			</Bubble.Root>
		</Message.Content>
	</Message.Root>
	<Message.Root>
		<Message.Avatar>
			<Avatar.Root>
				<Avatar.Image src="/avatars/02.png" alt="@rabbit" />
				<Avatar.Fallback>R</Avatar.Fallback>
			</Avatar.Root>
		</Message.Avatar>
		<Message.Content>
			<Bubble.Root variant="muted">
				<Bubble.Content>{itS455PMOn}</Bubble.Content>
			</Bubble.Root>
		</Message.Content>
	</Message.Root>
	<Message.Root align="end">
		<Message.Avatar>
			<Avatar.Root>
				<Avatar.Image src="/avatars/10.png" alt="@me" />
				<Avatar.Fallback>ME</Avatar.Fallback>
			</Avatar.Root>
		</Message.Avatar>
		<Message.Content>
			<Bubble.Root>
				<Bubble.Content>{itSAOneLineChange}</Bubble.Content>
			</Bubble.Root>
			<Message.Footer>{delivered}</Message.Footer>
		</Message.Content>
	</Message.Root>
	<Message.Root>
		<Message.Avatar>
			<Avatar.Root>
				<Avatar.Image src="/avatars/02.png" alt="@rabbit" />
				<Avatar.Fallback>R</Avatar.Fallback>
			</Avatar.Root>
		</Message.Avatar>
		<Message.Content>
			<Bubble.Group>
				<Bubble.Root variant="muted">
					<Bubble.Content>{itSAlwaysAOneLine}</Bubble.Content>
				</Bubble.Root>
				<Bubble.Root variant="muted">
					<Bubble.Content>{alrightLetMeTakeALook}</Bubble.Content>
					<Bubble.Reactions aria-label={reactionsThumbsUp}>
						<span>👍</span>
					</Bubble.Reactions>
				</Bubble.Root>
			</Bubble.Group>
		</Message.Content>
	</Message.Root>
	<Marker.Root role="status">
		<Marker.Content class="shimmer">
			<span class="font-medium">Oliver</span>
			{isTyping}
		</Marker.Content>
	</Marker.Root>
</div>
