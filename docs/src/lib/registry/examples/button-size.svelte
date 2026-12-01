<script lang="ts">
	import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		extraSmall = "Extra Small",
		small = "Small",
		regular = "Default",
		large = "Large",
		submit = "Submit",
	} = $props();
</script>

<div class="flex flex-wrap items-start gap-x-8 gap-y-4">
	<div class="flex items-start gap-2">
		<Button size="xs" variant="outline">{extraSmall}</Button>
		<Button size="icon-xs" aria-label={submit} variant="outline">
			<ArrowUpRightIcon />
		</Button>
	</div>
	<div class="flex items-start gap-2">
		<Button size="sm" variant="outline">{small}</Button>
		<Button size="icon-sm" aria-label={submit} variant="outline">
			<ArrowUpRightIcon />
		</Button>
	</div>
	<div class="flex items-start gap-2">
		<Button variant="outline">{regular}</Button>
		<Button size="icon" aria-label={submit} variant="outline">
			<ArrowUpRightIcon />
		</Button>
	</div>
	<div class="flex items-start gap-2">
		<Button variant="outline" size="lg">{large}</Button>
		<Button size="icon-lg" aria-label={submit} variant="outline">
			<ArrowUpRightIcon />
		</Button>
	</div>
</div>
