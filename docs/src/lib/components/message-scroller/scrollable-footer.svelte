<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import { useMessageScrollerScrollable } from "$lib/registry/ui/message-scroller/index.js";

	let {
		bothWays,
		atTop,
		atBottom,
		allFit,
	}: {
		bothWays: string;
		atTop: string;
		atBottom: string;
		allFit: string;
	} = $props();

	const scrollable = useMessageScrollerScrollable();
	const status = $derived(getScrollStatus({ start: scrollable.start, end: scrollable.end }));

	function getScrollStatus({ start, end }: { start: boolean; end: boolean }) {
		if (start && end) {
			return bothWays;
		}

		if (end) {
			return atTop;
		}

		if (start) {
			return atBottom;
		}

		return allFit;
	}
</script>

<Card.Footer class="justify-center border-t text-center text-sm text-muted-foreground">
	{status}
</Card.Footer>
