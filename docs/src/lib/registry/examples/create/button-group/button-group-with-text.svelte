<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup, ButtonGroupText } from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Text">
	<div class="flex flex-col gap-4">
		<ButtonGroup>
			<ButtonGroupText>{previewCopy("Text", "文本")}</ButtonGroupText>
			<Button variant="outline">{previewCopy("Another Button", "另一个按钮")}</Button>
		</ButtonGroup>
		<ButtonGroup>
			<ButtonGroupText>
				{#snippet child({ props })}
					<Label for="input-text" {...props}>{previewCopy("GPU Size", "GPU 规格")}</Label>
				{/snippet}
			</ButtonGroupText>
			<Input id="input-text" placeholder={previewCopy("Type something here...", "在此输入内容…")} />
		</ButtonGroup>
	</div>
</Example>
