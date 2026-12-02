<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { scrollParagraph } from "../overlay-copy.js";
</script>

<Example title="Scrollable Content" class="items-center justify-center">
	<Dialog.Root>
		<Dialog.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" {...props}
					>{previewCopy("Scrollable Content", "可滚动内容")}</Button
				>
			{/snippet}
		</Dialog.Trigger>
		<Dialog.Content closeLabel={previewCopy("Close", "关闭")}>
			<Dialog.Header>
				<Dialog.Title>{previewCopy("Scrollable Content", "可滚动内容")}</Dialog.Title>
				<Dialog.Description
					>{previewCopy(
						"This is a dialog with scrollable content.",
						"你可以滚动查看此对话框中的内容。"
					)}</Dialog.Description
				>
			</Dialog.Header>
			<div class="no-scrollbar max-h-[70vh] overflow-y-auto style-valar:-mx-4 style-valar:px-4">
				{#each Array(10) as _, i (i)}
					<p class="mb-4 leading-normal">
						{scrollParagraph()}
					</p>
				{/each}
			</div>
		</Dialog.Content>
	</Dialog.Root>
</Example>
