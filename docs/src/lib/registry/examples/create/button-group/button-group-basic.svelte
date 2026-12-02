<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup } from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Basic">
	<div class="flex flex-col gap-4">
		<ButtonGroup>
			<Button variant="outline">{previewCopy("Button", "按钮")}</Button>
			<Button variant="outline">{previewCopy("Another Button", "另一个按钮")}</Button>
		</ButtonGroup>
	</div>
</Example>
