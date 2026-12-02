<script lang="ts">
	import * as Kbd from "$lib/registry/ui/kbd/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With samp">
	<Kbd.Root>
		<samp>{previewCopy("File", "文件")}</samp>
	</Kbd.Root>
</Example>
