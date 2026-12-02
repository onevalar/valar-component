<script lang="ts">
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Vertical Outline With Icons">
	<ToggleGroup.Root variant="outline" type="multiple" orientation="vertical" size="sm">
		<ToggleGroup.Item value="bold" aria-label={previewCopy("Toggle bold", "切换粗体")}>
			<IconPlaceholder
				lucide="BoldIcon"
				tabler="IconBold"
				hugeicons="TextBoldIcon"
				phosphor="TextBIcon"
				remixicon="RiBold"
			/>
		</ToggleGroup.Item>
		<ToggleGroup.Item value="italic" aria-label={previewCopy("Toggle italic", "切换斜体")}>
			<IconPlaceholder
				lucide="ItalicIcon"
				tabler="IconItalic"
				hugeicons="TextItalicIcon"
				phosphor="TextItalicIcon"
				remixicon="RiItalic"
			/>
		</ToggleGroup.Item>
		<ToggleGroup.Item value="underline" aria-label={previewCopy("Toggle underline", "切换下划线")}>
			<IconPlaceholder
				lucide="UnderlineIcon"
				tabler="IconUnderline"
				hugeicons="TextUnderlineIcon"
				phosphor="TextUnderlineIcon"
				remixicon="RiUnderline"
			/>
		</ToggleGroup.Item>
	</ToggleGroup.Root>
</Example>
