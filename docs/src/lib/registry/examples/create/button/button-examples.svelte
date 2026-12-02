<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Examples">
	<div class="flex flex-wrap items-center gap-4">
		<div class="flex items-center gap-2">
			<Button variant="outline">{previewCopy("Cancel", "取消")}</Button>
			<Button>
				{previewCopy("Submit", "提交")}
				<IconPlaceholder
					lucide="ArrowRightIcon"
					tabler="IconArrowRight"
					hugeicons="ArrowRight02Icon"
					phosphor="ArrowRightIcon"
					remixicon="RiArrowRightLine"
					data-icon="inline-end"
				/>
			</Button>
		</div>
		<div class="flex items-center gap-2">
			<Button variant="destructive">{previewCopy("Delete", "删除")}</Button>
			<Button aria-label={previewCopy("Next", "下一步")} size="icon">
				<IconPlaceholder
					lucide="ArrowRightIcon"
					tabler="IconArrowRight"
					hugeicons="ArrowRight02Icon"
					phosphor="ArrowRightIcon"
					remixicon="RiArrowRightLine"
					data-icon="inline-end"
				/>
			</Button>
		</div>
	</div>
</Example>
