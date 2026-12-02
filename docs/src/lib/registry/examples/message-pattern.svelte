<script lang="ts">
	import CheckIcon from "@lucide/svelte/icons/check";
	import CopyIcon from "@lucide/svelte/icons/copy";
	import PencilIcon from "@lucide/svelte/icons/pencil";
	import RefreshCcwIcon from "@lucide/svelte/icons/refresh-ccw";
	import ThumbsDownIcon from "@lucide/svelte/icons/thumbs-down";
	import ThumbsUpIcon from "@lucide/svelte/icons/thumbs-up";
	import { onDestroy, type Snippet } from "svelte";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import Markdown from "$lib/components/markdown/markdown.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		copyText = "Copy",
		edit = "Edit",
		retry = "Retry",
		copiedText = "Copied",
		badResponse = "Bad response",
		goodResponse = "Good response",
		howDoIAddASettings = "How do I add a settings dialog? It should open from the gear icon in the header.",
		installDialogThenOpenItFrom = "Install Dialog, then open it from the gear button in `site-header.tsx`.\n\n```bash\npnpm --filter @valar/svelte-cli start add dialog\n```\n\nWrap the button in a `DialogTrigger` and put the settings form in `DialogContent`. Focus moves into the dialog when it opens, and **Esc** closes it.",
	} = $props();

	const reply = $derived(installDialogThenOpenItFrom);

	let copied = $state(false);
	let feedback = $state<"like" | "dislike" | null>(null);
	let timeout: ReturnType<typeof setTimeout> | undefined;

	function copy() {
		void navigator.clipboard.writeText(reply);
		copied = true;
		clearTimeout(timeout);
		timeout = setTimeout(() => (copied = false), 2000);
	}

	onDestroy(() => clearTimeout(timeout));
</script>

{#snippet messageAction(label: string, icon: Snippet, onclick?: () => void, pressed?: boolean)}
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button
					{...props}
					variant="ghost"
					size="icon-sm"
					class="size-6 rounded-full text-muted-foreground hover:text-foreground [&_svg:not([class*='size-'])]:size-3.5"
					aria-label={label}
					aria-pressed={pressed}
					{onclick}
				>
					{@render icon()}
				</Button>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content>
			<p>{label}</p>
		</Tooltip.Content>
	</Tooltip.Root>
{/snippet}

{#snippet copyIcon()}
	<CopyIcon />
{/snippet}

{#snippet copyStateIcon()}
	{#if copied}
		<CheckIcon />
	{:else}
		<CopyIcon />
	{/if}
{/snippet}

{#snippet editIcon()}
	<PencilIcon />
{/snippet}

{#snippet likeIcon()}
	<ThumbsUpIcon class={feedback === "like" ? "fill-current" : undefined} />
{/snippet}

{#snippet dislikeIcon()}
	<ThumbsDownIcon class={feedback === "dislike" ? "fill-current" : undefined} />
{/snippet}

{#snippet retryIcon()}
	<RefreshCcwIcon />
{/snippet}

<div class="mx-auto flex w-full max-w-md flex-col gap-8 py-6 text-[15px]/6">
	<Message.Root align="end">
		<Message.Content class="gap-2">
			<Bubble.Root align="end" variant="muted">
				<Bubble.Content>
					{howDoIAddASettings}
				</Bubble.Content>
			</Bubble.Root>
			<Message.Footer>
				{@render messageAction(copyText, copyIcon)}
				{@render messageAction(edit, editIcon)}
			</Message.Footer>
		</Message.Content>
	</Message.Root>
	<Message.Root>
		<Message.Content class="gap-2">
			<Markdown content={reply} />
			<Message.Footer class="px-0">
				{@render messageAction(copied ? copiedText : copyText, copyStateIcon, copy)}
				{@render messageAction(
					goodResponse,
					likeIcon,
					() => (feedback = feedback === "like" ? null : "like"),
					feedback === "like"
				)}
				{@render messageAction(
					badResponse,
					dislikeIcon,
					() => (feedback = feedback === "dislike" ? null : "dislike"),
					feedback === "dislike"
				)}
				{@render messageAction(retry, retryIcon)}
			</Message.Footer>
		</Message.Content>
	</Message.Root>
</div>
