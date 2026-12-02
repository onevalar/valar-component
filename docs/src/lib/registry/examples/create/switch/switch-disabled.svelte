<script lang="ts">
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Disabled">
	<div class="flex flex-col gap-12">
		<div class="flex items-center gap-2">
			<Switch id="switch-disabled-unchecked" disabled />
			<Label for="switch-disabled-unchecked"
				>{previewCopy("Disabled (Unchecked)", "已禁用（未选中）")}</Label
			>
		</div>
		<div class="flex items-center gap-2">
			<Switch id="switch-disabled-checked" checked disabled />
			<Label for="switch-disabled-checked"
				>{previewCopy("Disabled (Checked)", "已禁用（已选中）")}</Label
			>
		</div>
	</div>
</Example>
