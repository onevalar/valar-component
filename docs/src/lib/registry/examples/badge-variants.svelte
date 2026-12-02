<script lang="ts">
	import { Badge } from "$lib/registry/ui/badge/index.js";

	const defaultCopy = {
		default: "Default",
		secondary: "Secondary",
		destructive: "Destructive",
		outline: "Outline",
		ghost: "Ghost",
		bug: "Bug",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex flex-wrap gap-2">
	<Badge>{copy.default}</Badge>
	<Badge variant="secondary">{copy.secondary}</Badge>
	<Badge variant="destructive">{copy.destructive}</Badge>
	<Badge variant="outline">{copy.outline}</Badge>
	<Badge variant="ghost">{copy.ghost}</Badge>
	<Badge variant="label" labelColor="#EB5757">{copy.bug}</Badge>
</div>
