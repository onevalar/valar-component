<script lang="ts">
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Kbd from "$lib/registry/ui/kbd/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="InputGroup">
	<InputGroup.Root>
		<InputGroup.Input />
		<InputGroup.Addon>
			<Kbd.Root>{previewCopy("Space", "空格")}</Kbd.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
</Example>
