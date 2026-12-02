<script lang="ts">
	import { Calendar } from "$lib/registry/ui/calendar/index.js";

	const defaultCopy = {
		locale: "en-US",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Calendar locale={copy.locale} type="single" captionLayout="dropdown" class="rounded-lg border" />
