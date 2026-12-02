<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Form">
	<Popover.Root>
		<Popover.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" {...props}>{previewCopy("Open Popover", "打开弹出层")}</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content class="w-64" align="start">
			<Popover.Header>
				<Popover.Title>{previewCopy("Dimensions", "尺寸")}</Popover.Title>
				<Popover.Description
					>{previewCopy(
						"Set the dimensions for the layer.",
						"设置图层的宽度和高度。"
					)}</Popover.Description
				>
			</Popover.Header>
			<Field.Group class="gap-4">
				<Field.Field orientation="horizontal">
					<Field.Label for="width" class="w-1/2">{previewCopy("Width", "宽度")}</Field.Label>
					<Input id="width" value="100%" />
				</Field.Field>
				<Field.Field orientation="horizontal">
					<Field.Label for="height" class="w-1/2">{previewCopy("Height", "高度")}</Field.Label>
					<Input id="height" value="25px" />
				</Field.Field>
			</Field.Group>
		</Popover.Content>
	</Popover.Root>
</Example>
