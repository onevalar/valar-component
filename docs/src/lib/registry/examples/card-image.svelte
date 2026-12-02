<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		eventCover: "Event cover",
		featured: "Featured",
		designSystemsMeetup: "Design systems meetup",
		aPracticalTalkOnComponentApis:
			"A practical talk on component APIs, accessibility, and shipping faster.",
		viewEvent: "View Event",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Card.Root class="relative mx-auto w-full max-w-sm pt-0">
	<img
		src="/favicon.svg"
		alt={copy.eventCover}
		class="relative z-20 aspect-video w-full object-cover brightness-40 grayscale dark:brightness-25"
	/>
	<Card.Header>
		<Card.Action>
			<Badge variant="secondary">{copy.featured}</Badge>
		</Card.Action>
		<Card.Title>{copy.designSystemsMeetup}</Card.Title>
		<Card.Description>
			{copy.aPracticalTalkOnComponentApis}
		</Card.Description>
	</Card.Header>
	<Card.Footer>
		<Button class="w-full">{copy.viewEvent}</Button>
	</Card.Footer>
</Card.Root>
