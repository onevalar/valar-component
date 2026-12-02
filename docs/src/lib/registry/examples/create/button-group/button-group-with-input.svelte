<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup } from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Input">
	<div class="flex flex-col gap-4">
		<ButtonGroup>
			<Button variant="outline">{previewCopy("Button", "按钮")}</Button>
			<Input placeholder={previewCopy("Type something here...", "在此输入内容…")} />
		</ButtonGroup>
		<ButtonGroup>
			<Input placeholder={previewCopy("Type something here...", "在此输入内容…")} />
			<Button variant="outline">{previewCopy("Button", "按钮")}</Button>
		</ButtonGroup>
	</div>
</Example>
