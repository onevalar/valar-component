<script lang="ts">
	import * as Sheet from "$lib/registry/ui/sheet/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="No Close Button">
	<Sheet.Root>
		<Sheet.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" {...props}>{previewCopy("No Close Button", "无关闭按钮")}</Button>
			{/snippet}
		</Sheet.Trigger>
		<Sheet.Content showCloseButton={false}>
			<Sheet.Header>
				<Sheet.Title>{previewCopy("No Close Button", "无关闭按钮")}</Sheet.Title>
				<Sheet.Description>
					{previewCopy(
						"This sheet doesn't have a close button in the top-right corner. Press Escape to close it.",
						"此侧滑面板的右上角没有关闭按钮。按 Esc 键即可关闭。"
					)}
				</Sheet.Description>
			</Sheet.Header>
		</Sheet.Content>
	</Sheet.Root>
</Example>
