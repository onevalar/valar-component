<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Toggle } from "$lib/registry/ui/toggle/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Button Text">
	<div class="flex flex-col gap-4">
		<div class="flex items-center gap-2">
			<Button size="sm" variant="outline">{previewCopy("Button", "按钮")}</Button>
			<Toggle variant="outline" aria-label={previewCopy("Toggle sm", "小号切换按钮")} size="sm"
				>{previewCopy("Toggle", "切换")}</Toggle
			>
		</div>
		<div class="flex items-center gap-2">
			<Button size="default" variant="outline">{previewCopy("Button", "按钮")}</Button>
			<Toggle
				variant="outline"
				aria-label={previewCopy("Toggle default", "默认切换按钮")}
				size="default">{previewCopy("Toggle", "切换")}</Toggle
			>
		</div>
		<div class="flex items-center gap-2">
			<Button size="lg" variant="outline">{previewCopy("Button", "按钮")}</Button>
			<Toggle variant="outline" aria-label={previewCopy("Toggle lg", "大号切换按钮")} size="lg"
				>{previewCopy("Toggle", "切换")}</Toggle
			>
		</div>
	</div>
</Example>
