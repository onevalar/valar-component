<script lang="ts">
	import { Badge } from "$lib/registry/ui/badge/index.js";

	const defaultCopy = {
		badge: "Badge",
		secondary: "Secondary",
		destructive: "Destructive",
		outline: "Outline",
		bug: "Bug",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex w-full flex-wrap justify-center gap-2">
	<Badge>{copy.badge}</Badge>
	<Badge variant="secondary">{copy.secondary}</Badge>
	<Badge variant="destructive">{copy.destructive}</Badge>
	<Badge variant="outline">{copy.outline}</Badge>
	<Badge variant="label" labelColor="#EB5757">{copy.bug}</Badge>
</div>
