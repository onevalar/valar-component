<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup } from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Text Alignment">
	<Field.Field>
		<Label id="alignment-label">{previewCopy("Text Alignment", "文本对齐")}</Label>
		<ButtonGroup aria-labelledby="alignment-label">
			<Button variant="outline" size="sm">{previewCopy("Left", "左对齐")}</Button>
			<Button variant="outline" size="sm">{previewCopy("Center", "居中")}</Button>
			<Button variant="outline" size="sm">{previewCopy("Right", "右对齐")}</Button>
			<Button variant="outline" size="sm">{previewCopy("Justify", "两端对齐")}</Button>
		</ButtonGroup>
	</Field.Field>
</Example>
