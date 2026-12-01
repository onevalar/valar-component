<script lang="ts">
	import CircleIcon from "@lucide/svelte/icons/circle";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		create = "Create team",
		exportCsv = "Export CSV",
		customize = "Customize sidebar",
		unread = "Show unread only",
	} = $props();
	let unreadOnly = $state(false);
</script>

<div class="flex flex-wrap items-center gap-2">
	<Button>{create}</Button>
	<Button variant="outline">{exportCsv}</Button>
	<Button variant="ghost">{customize}</Button>
	<Button
		variant="ghost"
		size="icon-sm"
		aria-label={unread}
		aria-pressed={unreadOnly}
		onclick={() => (unreadOnly = !unreadOnly)}
	>
		<CircleIcon aria-hidden="true" />
	</Button>
</div>
