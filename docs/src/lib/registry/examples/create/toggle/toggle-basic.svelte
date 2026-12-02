<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Toggle } from "$lib/registry/ui/toggle/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Basic">
	<div class="flex flex-wrap items-center gap-2">
		<Toggle aria-label={previewCopy("Toggle bold", "切换粗体")} pressed>
			<IconPlaceholder
				lucide="BoldIcon"
				tabler="IconBold"
				hugeicons="TextBoldIcon"
				phosphor="TextBIcon"
				remixicon="RiBold"
			/>
		</Toggle>
		<Toggle aria-label={previewCopy("Toggle italic", "切换斜体")}>
			<IconPlaceholder
				lucide="ItalicIcon"
				tabler="IconItalic"
				hugeicons="TextItalicIcon"
				phosphor="TextItalicIcon"
				remixicon="RiItalic"
			/>
		</Toggle>
		<Toggle aria-label={previewCopy("Toggle underline", "切换下划线")}>
			<IconPlaceholder
				lucide="UnderlineIcon"
				tabler="IconUnderline"
				hugeicons="TextUnderlineIcon"
				phosphor="TextUnderlineIcon"
				remixicon="RiUnderline"
			/>
		</Toggle>
	</div>
</Example>
