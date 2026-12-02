<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup } from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Pagination">
	<ButtonGroup>
		<Button variant="outline" size="sm">
			<IconPlaceholder
				lucide="ArrowLeftIcon"
				tabler="IconArrowLeft"
				hugeicons="ArrowLeft02Icon"
				phosphor="ArrowLeftIcon"
				remixicon="RiArrowLeftLine"
				data-icon="inline-start"
			/>
			{previewCopy("Previous", "上一页")}
		</Button>
		<Button variant="outline" size="sm">1</Button>
		<Button variant="outline" size="sm">2</Button>
		<Button variant="outline" size="sm">3</Button>
		<Button variant="outline" size="sm">4</Button>
		<Button variant="outline" size="sm">5</Button>
		<Button variant="outline" size="sm">
			{previewCopy("Next", "下一页")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
	</ButtonGroup>
</Example>
