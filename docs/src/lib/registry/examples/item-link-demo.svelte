<script lang="ts">
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import ExternalLinkIcon from "@lucide/svelte/icons/external-link";
	import * as Item from "$lib/registry/ui/item/index.js";

	let {
		externalResource = "External resource",
		visitOurDocumentation = "Visit our documentation",
		opensInANewTabWith = "Opens in a new tab with security attributes.",
		learnHowToGetStartedWith = "Learn how to get started with our components.",
	} = $props();
</script>

<div class="flex w-full max-w-md flex-col gap-4">
	<Item.Root>
		{#snippet child({ props })}
			<a href="##" {...props}>
				<Item.Content>
					<Item.Title>{visitOurDocumentation}</Item.Title>
					<Item.Description>{learnHowToGetStartedWith}</Item.Description>
				</Item.Content>
				<Item.Actions>
					<ChevronRightIcon class="size-4" />
				</Item.Actions>
			</a>
		{/snippet}
	</Item.Root>
	<Item.Root variant="outline">
		{#snippet child({ props })}
			<a href="##" target="_blank" rel="noopener noreferrer" {...props}>
				<Item.Content>
					<Item.Title>{externalResource}</Item.Title>
					<Item.Description>{opensInANewTabWith}</Item.Description>
				</Item.Content>
				<Item.Actions>
					<ExternalLinkIcon class="size-4" />
				</Item.Actions>
			</a>
		{/snippet}
	</Item.Root>
</div>
