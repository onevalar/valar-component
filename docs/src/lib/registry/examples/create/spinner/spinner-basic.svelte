<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Basic">
	<div class="flex items-center gap-6">
		<Spinner aria-label={previewCopy("Loading", "加载中")} />
		<Spinner aria-label={previewCopy("Loading", "加载中")} class="size-6" />
	</div>
</Example>
