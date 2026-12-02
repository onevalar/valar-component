<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Toggle } from "$lib/registry/ui/toggle/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Outline">
	<div class="flex flex-wrap items-center gap-2">
		<Toggle variant="outline" aria-label={previewCopy("Toggle italic", "切换斜体")}>
			<IconPlaceholder
				lucide="ItalicIcon"
				tabler="IconItalic"
				hugeicons="TextItalicIcon"
				phosphor="TextItalicIcon"
				remixicon="RiItalic"
			/>
			{previewCopy("Italic", "斜体")}
		</Toggle>
		<Toggle variant="outline" aria-label={previewCopy("Toggle bold", "切换粗体")}>
			<IconPlaceholder
				lucide="BoldIcon"
				tabler="IconBold"
				hugeicons="TextBoldIcon"
				phosphor="TextBIcon"
				remixicon="RiBold"
			/>
			{previewCopy("Bold", "粗体")}
		</Toggle>
	</div>
</Example>
