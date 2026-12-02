<script lang="ts">
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Basic">
	<Popover.Root>
		<Popover.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}
					>{previewCopy("Open Popover", "打开弹出层")}</Button
				>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content align="start">
			<Popover.Header>
				<Popover.Title>{previewCopy("Dimensions", "尺寸")}</Popover.Title>
				<Popover.Description
					>{previewCopy(
						"Set the dimensions for the layer.",
						"设置图层的宽度和高度。"
					)}</Popover.Description
				>
			</Popover.Header>
		</Popover.Content>
	</Popover.Root>
</Example>
