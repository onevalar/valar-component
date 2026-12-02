<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Toggle } from "$lib/registry/ui/toggle/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Button Icon + Text">
	<div class="flex flex-col gap-4">
		<div class="flex items-center gap-2">
			<Button size="sm" variant="outline">
				<IconPlaceholder
					lucide="BoldIcon"
					tabler="IconBold"
					hugeicons="TextBoldIcon"
					phosphor="TextBIcon"
					remixicon="RiBold"
					data-icon="inline-start"
				/>
				{previewCopy("Button", "按钮")}
			</Button>
			<Toggle
				variant="outline"
				aria-label={previewCopy("Toggle sm icon text", "小号图文切换按钮")}
				size="sm"
			>
				<IconPlaceholder
					lucide="BoldIcon"
					tabler="IconBold"
					hugeicons="TextBoldIcon"
					phosphor="TextBIcon"
					remixicon="RiBold"
				/>
				{previewCopy("Toggle", "切换")}
			</Toggle>
		</div>
		<div class="flex items-center gap-2">
			<Button size="default" variant="outline">
				<IconPlaceholder
					lucide="ItalicIcon"
					tabler="IconItalic"
					hugeicons="TextItalicIcon"
					phosphor="TextItalicIcon"
					remixicon="RiItalic"
					data-icon="inline-start"
				/>
				{previewCopy("Button", "按钮")}
			</Button>
			<Toggle
				variant="outline"
				aria-label={previewCopy("Toggle default icon text", "默认图文切换按钮")}
				size="default"
			>
				<IconPlaceholder
					lucide="ItalicIcon"
					tabler="IconItalic"
					hugeicons="TextItalicIcon"
					phosphor="TextItalicIcon"
					remixicon="RiItalic"
				/>
				{previewCopy("Toggle", "切换")}
			</Toggle>
		</div>
		<div class="flex items-center gap-2">
			<Button size="lg" variant="outline">
				<IconPlaceholder
					lucide="UnderlineIcon"
					tabler="IconUnderline"
					hugeicons="TextUnderlineIcon"
					phosphor="TextUnderlineIcon"
					remixicon="RiUnderline"
					data-icon="inline-start"
				/>
				{previewCopy("Button", "按钮")}
			</Button>
			<Toggle
				variant="outline"
				aria-label={previewCopy("Toggle lg icon text", "大号图文切换按钮")}
				size="lg"
			>
				<IconPlaceholder
					lucide="UnderlineIcon"
					tabler="IconUnderline"
					hugeicons="TextUnderlineIcon"
					phosphor="TextUnderlineIcon"
					remixicon="RiUnderline"
				/>
				{previewCopy("Toggle", "切换")}
			</Toggle>
		</div>
	</div>
</Example>
