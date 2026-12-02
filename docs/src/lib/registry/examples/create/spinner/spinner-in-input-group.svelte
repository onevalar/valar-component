<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="In Input Group">
	<Field.Field>
		<Field.Label for="input-group-spinner">{previewCopy("Input Group", "输入框组")}</Field.Label>
		<InputGroup.Root>
			<InputGroup.Input id="input-group-spinner" />
			<InputGroup.Addon>
				<Spinner aria-label={previewCopy("Loading", "加载中")} />
			</InputGroup.Addon>
		</InputGroup.Root>
	</Field.Field>
</Example>
