<script lang="ts">
	import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
	import { Badge } from "$lib/registry/ui/badge/index.js";

	const defaultCopy = {
		openLink: "Open Link",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Badge href="#link">
	{copy.openLink}
	<ArrowUpRightIcon data-icon="inline-end" />
</Badge>
