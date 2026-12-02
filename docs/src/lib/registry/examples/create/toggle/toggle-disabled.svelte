<script lang="ts">
	import { Toggle } from "$lib/registry/ui/toggle/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Disabled">
	<div class="flex flex-wrap items-center gap-2">
		<Toggle aria-label={previewCopy("Toggle disabled", "已禁用的切换按钮")} disabled
			>{previewCopy("Disabled", "已禁用")}</Toggle
		>
		<Toggle
			variant="outline"
			aria-label={previewCopy("Toggle disabled outline", "已禁用的描边切换按钮")}
			disabled>{previewCopy("Disabled", "已禁用")}</Toggle
		>
	</div>
</Example>
