<script lang="ts">
	import * as Input from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Basic">
	<Input.Root type="email" placeholder={previewCopy("Email", "邮箱")} />
</Example>
