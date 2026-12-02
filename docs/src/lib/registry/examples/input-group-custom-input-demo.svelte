<script lang="ts">
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";

	let { submit = "Submit", autoresizeTextarea = "Autoresize textarea..." } = $props();
</script>

<div class="grid w-full max-w-sm gap-6">
	<InputGroup.Root>
		<textarea
			data-slot="input-group-control"
			class="flex field-sizing-content min-h-16 w-full resize-none rounded-md bg-transparent px-3 py-2.5 text-base transition-[color,box-shadow] outline-none md:text-sm"
			placeholder={autoresizeTextarea}></textarea>
		<InputGroup.Addon align="block-end">
			<InputGroup.Button class="ms-auto" size="sm" variant="default">{submit}</InputGroup.Button>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
