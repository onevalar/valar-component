<script lang="ts">
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Long Content">
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}
					>{previewCopy("Show Tooltip", "显示提示")}</Button
				>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content>
			{previewCopy(
				"To learn more about how this works, check out the docs. If you have any questions, please reach out to us.",
				"请查阅文档以了解工作原理。如有疑问，请联系我们。"
			)}
		</Tooltip.Content>
	</Tooltip.Root>
</Example>
