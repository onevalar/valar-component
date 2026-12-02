<script lang="ts">
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Basic">
	<Textarea placeholder={previewCopy("Type your message here.", "在此输入消息。")} />
</Example>
