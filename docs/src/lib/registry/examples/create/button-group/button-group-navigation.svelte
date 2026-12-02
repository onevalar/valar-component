<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup } from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Navigation">
	<ButtonGroup>
		<ButtonGroup>
			<Button aria-label={previewCopy("Back", "后退")} variant="outline">
				<IconPlaceholder
					lucide="ArrowLeftIcon"
					tabler="IconArrowLeft"
					hugeicons="ArrowLeft01Icon"
					phosphor="ArrowLeftIcon"
					remixicon="RiArrowLeftLine"
				/>
			</Button>
			<Button aria-label={previewCopy("Forward", "前进")} variant="outline">
				<IconPlaceholder
					lucide="ArrowRightIcon"
					tabler="IconArrowRight"
					hugeicons="ArrowRight01Icon"
					phosphor="ArrowRightIcon"
					remixicon="RiArrowRightLine"
				/>
			</Button>
		</ButtonGroup>
		<ButtonGroup aria-label={previewCopy("Single navigation button", "单个导航按钮")}>
			<Button aria-label={previewCopy("Go back", "返回")} variant="outline" size="icon">
				<IconPlaceholder
					lucide="ArrowLeftIcon"
					tabler="IconArrowLeft"
					hugeicons="ArrowLeft01Icon"
					phosphor="ArrowLeftIcon"
					remixicon="RiArrowLeftLine"
				/>
			</Button>
		</ButtonGroup>
	</ButtonGroup>
</Example>
