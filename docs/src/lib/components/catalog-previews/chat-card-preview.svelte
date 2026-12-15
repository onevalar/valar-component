<script lang="ts">
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";

	const defaultCopy = {
		userPrompt: "Add dark mode tokens to the settings card.",
		stepTitle: "Checked 2 files · Updated theme tokens",
		assistantReply: "Added surface and 0.5 px border tokens for both themes.",
		placeholder: "Ask the agent…",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="mx-auto flex w-full max-w-sm flex-col gap-2.5 rounded-lg border-[0.5px] border-border bg-card p-3">
	<Message.Root align="end">
		<Message.Content>
			<Bubble.Root align="end">
				<Bubble.Content class="text-xs leading-snug">{copy.userPrompt}</Bubble.Content>
			</Bubble.Root>
		</Message.Content>
	</Message.Root>
	<Message.Root>
		<Message.Content class="gap-1.5">
			<Trace.Root>
				<Trace.Line>
					<Trace.Icon>
						<CircleCheckIcon />
					</Trace.Icon>
					<Trace.Title class="text-xs">{copy.stepTitle}</Trace.Title>
				</Trace.Line>
			</Trace.Root>
			<p class="text-xs leading-relaxed text-foreground">{copy.assistantReply}</p>
		</Message.Content>
	</Message.Root>
	<div
		class="mt-0.5 flex items-center justify-between rounded-lg border-[0.5px] border-border bg-background px-2.5 py-1.5 text-xs text-muted-foreground"
	>
		<span>{copy.placeholder}</span>
		<div class="flex items-center gap-1.5">
			<span class="flex size-5 items-center justify-center rounded-full text-muted-foreground">
				<PlusIcon class="size-3" />
			</span>
			<span class="flex size-5 items-center justify-center rounded-full bg-foreground text-background">
				<ArrowUpIcon class="size-3" />
			</span>
		</div>
	</div>
</div>
