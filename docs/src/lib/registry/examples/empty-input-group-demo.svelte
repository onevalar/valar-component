<script lang="ts">
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Kbd from "$lib/registry/ui/kbd/index.js";

	const defaultCopy = {
		label404NotFound: "404 - Not Found",
		thePageYouReLookingFor:
			"The page you're looking for doesn't exist. Try searching for what you need below.",
		trySearchingForPages: "Try searching for pages...",
		needHelp: "Need help?",
		contactSupport: "Contact support",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Empty.Root>
	<Empty.Header>
		<Empty.Title>{copy.label404NotFound}</Empty.Title>
		<Empty.Description>
			{copy.thePageYouReLookingFor}
		</Empty.Description>
	</Empty.Header>
	<Empty.Content>
		<InputGroup.Root class="sm:w-3/4">
			<InputGroup.Input aria-label={copy.trySearchingForPages} placeholder={copy.trySearchingForPages} />
			<InputGroup.Addon>
				<SearchIcon />
			</InputGroup.Addon>
			<InputGroup.Addon align="inline-end">
				<Kbd.Root>/</Kbd.Root>
			</InputGroup.Addon>
		</InputGroup.Root>
		<Empty.Description>
			{copy.needHelp} <a href="#/">{copy.contactSupport}</a>
		</Empty.Description>
	</Empty.Content>
</Empty.Root>
