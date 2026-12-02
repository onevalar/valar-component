<script lang="ts">
	import { Toggle } from "$lib/registry/ui/toggle/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Sizes">
	<div class="flex flex-wrap items-center gap-2">
		<Toggle variant="outline" aria-label={previewCopy("Toggle small", "小号切换按钮")} size="sm"
			>{previewCopy("Small", "小号")}</Toggle
		>
		<Toggle
			variant="outline"
			aria-label={previewCopy("Toggle default", "默认切换按钮")}
			size="default">{previewCopy("Default", "默认")}</Toggle
		>
		<Toggle variant="outline" aria-label={previewCopy("Toggle large", "大号切换按钮")} size="lg"
			>{previewCopy("Large", "大号")}</Toggle
		>
	</div>
</Example>
