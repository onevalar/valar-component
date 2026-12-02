<script lang="ts">
	import * as Kbd from "$lib/registry/ui/kbd/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Icons and Text">
	<Kbd.Group>
		<Kbd.Root>
			<IconPlaceholder
				lucide="ArrowLeftIcon"
				tabler="IconArrowLeft"
				hugeicons="ArrowLeft01Icon"
				phosphor="ArrowLeftIcon"
				remixicon="RiArrowLeftLine"
			/>
			{previewCopy("Left", "左侧")}
		</Kbd.Root>
		<Kbd.Root>
			<IconPlaceholder
				lucide="CircleDashedIcon"
				tabler="IconCircleDashed"
				hugeicons="DashedLineCircleIcon"
				phosphor="CircleDashedIcon"
				remixicon="RiLoaderLine"
			/>
			{previewCopy("Voice Enabled", "已启用语音")}
		</Kbd.Root>
	</Kbd.Group>
</Example>
