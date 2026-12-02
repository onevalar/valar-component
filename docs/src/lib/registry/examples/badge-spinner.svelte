<script lang="ts">
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	const defaultCopy = {
		deleting: "Deleting",
		generating: "Generating",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex flex-wrap gap-2">
	<Badge variant="destructive">
		<Spinner data-icon="inline-start" aria-hidden="true" aria-label={null} />
		{copy.deleting}
	</Badge>
	<Badge variant="secondary">
		{copy.generating}
		<Spinner data-icon="inline-end" aria-hidden="true" aria-label={null} />
	</Badge>
</div>
