<script lang="ts">
	import * as Input from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Invalid">
	<Input.Root type="text" placeholder={previewCopy("Error", "错误")} aria-invalid="true" />
</Example>
