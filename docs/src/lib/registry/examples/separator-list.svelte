<script lang="ts">
	import { Separator } from "$lib/registry/ui/separator/index.js";

	let {
		item1 = "Item 1",
		value1 = "Value 1",
		item2 = "Item 2",
		value2 = "Value 2",
		item3 = "Item 3",
		value3 = "Value 3",
	} = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-2 text-sm">
	<dl class="flex items-center justify-between">
		<dt>{item1}</dt>
		<dd class="text-muted-foreground">{value1}</dd>
	</dl>
	<Separator />
	<dl class="flex items-center justify-between">
		<dt>{item2}</dt>
		<dd class="text-muted-foreground">{value2}</dd>
	</dl>
	<Separator />
	<dl class="flex items-center justify-between">
		<dt>{item3}</dt>
		<dd class="text-muted-foreground">{value3}</dd>
	</dl>
</div>
