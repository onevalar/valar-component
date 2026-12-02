<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Reaction Placement">
	<div class="flex w-full max-w-md flex-col gap-12">
		<Marker.Root variant="separator">
			<Marker.Content>side=bottom align=end</Marker.Content>
		</Marker.Root>
		<Bubble.Root>
			<Bubble.Content
				>{previewCopy("This is a one line message.", "这是一条单行消息。")}</Bubble.Content
			>
			<Bubble.Reactions
				side="bottom"
				align="end"
				role="img"
				aria-label={previewCopy("Reaction: thumbs up", "回应：赞")}
			>
				<span>👍</span>
			</Bubble.Reactions>
		</Bubble.Root>
		<Bubble.Root variant="secondary" align="end">
			<Bubble.Content>
				{previewCopy(
					"A longer message that wraps across lines so the reaction offset is easier to inspect.",
					"这条消息比较长，会跨行显示，方便观察表情回应的偏移位置。"
				)}
			</Bubble.Content>
			<Bubble.Reactions
				side="bottom"
				align="start"
				role="img"
				aria-label={previewCopy("Reactions: thumbs up, surprised", "回应：赞、惊讶")}
			>
				<span>👍</span>
				<span>😮</span>
			</Bubble.Reactions>
		</Bubble.Root>
		<Bubble.Root variant="tinted">
			<Bubble.Content>
				{previewCopy(
					"A longer message that wraps across lines so the reaction offset is easier to inspect.",
					"这条消息比较长，会跨行显示，方便观察表情回应的偏移位置。"
				)}
			</Bubble.Content>
			<Bubble.Reactions
				side="bottom"
				align="end"
				role="img"
				aria-label={previewCopy(
					"Reactions: thumbs up, surprised, fire, eyes, and 8 more",
					"回应：赞、惊讶、火焰、眼睛等，另有 8 种"
				)}
			>
				<span>👍</span>
				<span>😮</span>
				<span>🔥</span>
				<span>👀</span>
				<span>+8</span>
			</Bubble.Reactions>
		</Bubble.Root>
		<Marker.Root variant="separator">
			<Marker.Content>side=bottom align=start</Marker.Content>
		</Marker.Root>
		<Bubble.Root variant="secondary">
			<Bubble.Content
				>{previewCopy("This is a one line message.", "这是一条单行消息。")}</Bubble.Content
			>
			<Bubble.Reactions
				side="bottom"
				align="start"
				role="img"
				aria-label={previewCopy("Reaction: fire", "回应：火")}
			>
				<span>🔥</span>
			</Bubble.Reactions>
		</Bubble.Root>
		<Bubble.Root variant="secondary">
			<Bubble.Content>
				{previewCopy(
					"A longer message that wraps across lines so the reaction offset is easier to inspect.",
					"这条消息比较长，会跨行显示，方便观察表情回应的偏移位置。"
				)}
			</Bubble.Content>
			<Bubble.Reactions
				side="bottom"
				align="start"
				role="img"
				aria-label={previewCopy(
					"Reactions: thumbs up, surprised, fire, eyes",
					"回应：赞、惊讶、火焰、眼睛"
				)}
			>
				<span>👍</span>
				<span>😮</span>
				<span>🔥</span>
				<span>👀</span>
			</Bubble.Reactions>
		</Bubble.Root>
		<Marker.Root variant="separator">
			<Marker.Content>side=top align=start</Marker.Content>
		</Marker.Root>
		<Bubble.Root variant="secondary">
			<Bubble.Content
				>{previewCopy("This is a one line message.", "这是一条单行消息。")}</Bubble.Content
			>
			<Bubble.Reactions
				side="top"
				align="start"
				role="img"
				aria-label={previewCopy("Reaction: fire", "回应：火")}
			>
				<span>🔥</span>
			</Bubble.Reactions>
		</Bubble.Root>
		<Bubble.Root variant="secondary">
			<Bubble.Content>
				{previewCopy(
					"A longer message that wraps across lines so the reaction offset is easier to inspect.",
					"这条消息比较长，会跨行显示，方便观察表情回应的偏移位置。"
				)}
			</Bubble.Content>
			<Bubble.Reactions
				side="top"
				align="start"
				role="img"
				aria-label={previewCopy(
					"Reactions: thumbs up, surprised, fire, eyes",
					"回应：赞、惊讶、火焰、眼睛"
				)}
			>
				<span>👍</span>
				<span>😮</span>
				<span>🔥</span>
				<span>👀</span>
			</Bubble.Reactions>
		</Bubble.Root>
		<Marker.Root variant="separator">
			<Marker.Content>side=bottom align=end</Marker.Content>
		</Marker.Root>
		<Bubble.Root variant="muted">
			<Bubble.Content
				>{previewCopy("This is a one line message.", "这是一条单行消息。")}</Bubble.Content
			>
			<Bubble.Reactions
				side="top"
				align="end"
				role="img"
				aria-label={previewCopy("Reaction: thumbs up", "回应：赞")}
			>
				<span>👍</span>
			</Bubble.Reactions>
		</Bubble.Root>
		<Bubble.Root variant="muted">
			<Bubble.Content
				>{previewCopy(
					"A longer message that wraps across lines so the reaction offset.",
					"这条较长的消息会跨行显示，方便观察回应的位置。"
				)}</Bubble.Content
			>
			<Bubble.Reactions
				side="top"
				align="end"
				role="img"
				aria-label={previewCopy(
					"Reactions: thumbs up, surprised, fire, eyes",
					"回应：赞、惊讶、火焰、眼睛"
				)}
				class="px-1.5 py-0.5"
			>
				<span>👍</span>
				<span>😮</span>
				<span>🔥</span>
				<span>👀</span>
			</Bubble.Reactions>
		</Bubble.Root>
	</div>
</Example>
