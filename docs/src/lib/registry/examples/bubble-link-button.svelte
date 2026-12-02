<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";

	const defaultCopy = {
		howCanIHelpYouToday: "How can I help you today?",
		youClickedForgotPassword: "You clicked forgot password",
		iForgotMyPassword: "I forgot my password",
		youClickedHelpWithSubscription: "You clicked help with subscription",
		iNeedHelpWithMySubscription: "I need help with my subscription",
		youClickedSomethingElseTalkTo: "You clicked something else. Talk to a human.",
		somethingElseTalkToAHuman: "Something else. Talk to a human.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-8 py-12">
	<Bubble.Root variant="muted">
		<Bubble.Content>{copy.howCanIHelpYouToday}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Group>
		<Bubble.Root variant="tinted" align="end">
			<Bubble.Content>
				{#snippet child({ props })}
					<button {...props} onclick={() => toast(copy.youClickedForgotPassword)}>
						{copy.iForgotMyPassword}
					</button>
				{/snippet}
			</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root variant="tinted" align="end">
			<Bubble.Content>
				{#snippet child({ props })}
					<button {...props} onclick={() => toast(copy.youClickedHelpWithSubscription)}>
						{copy.iNeedHelpWithMySubscription}
					</button>
				{/snippet}
			</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root variant="tinted" align="end">
			<Bubble.Content>
				{#snippet child({ props })}
					<button {...props} onclick={() => toast(copy.youClickedSomethingElseTalkTo)}>
						{copy.somethingElseTalkToAHuman}
					</button>
				{/snippet}
			</Bubble.Content>
		</Bubble.Root>
	</Bubble.Group>
</div>
