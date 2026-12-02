<script lang="ts">
	import * as Button from "$lib/registry/ui/button/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Input from "$lib/registry/ui/input/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let isOpen = $state(false);
</script>

<Example title="Settings" class="items-center">
	<Card.Root class="mx-auto w-full max-w-xs" size="sm">
		<Card.Header>
			<Card.Title>{previewCopy("Radius", "圆角")}</Card.Title>
			<Card.Description
				>{previewCopy(
					"Set the corner radius of the element.",
					"设置元素的圆角半径。"
				)}</Card.Description
			>
		</Card.Header>
		<Card.Content>
			<Collapsible.Root bind:open={isOpen} class="flex items-start gap-2">
				<Field.Group class="grid w-full grid-cols-2 gap-2">
					<Field.Field>
						<Field.Label for="radius-x" class="sr-only"
							>{previewCopy("Radius X", "水平半径")}</Field.Label
						>
						<Input.Root id="radius" placeholder="0" />
					</Field.Field>
					<Field.Field>
						<Field.Label for="radius-y" class="sr-only"
							>{previewCopy("Radius Y", "垂直半径")}</Field.Label
						>
						<Input.Root id="radius" placeholder="0" />
					</Field.Field>
					<Collapsible.Content class="col-span-full grid grid-cols-subgrid gap-2">
						<Field.Field>
							<Field.Label for="radius-x" class="sr-only"
								>{previewCopy("Radius X", "水平半径")}</Field.Label
							>
							<Input.Root id="radius" placeholder="0" />
						</Field.Field>
						<Field.Field>
							<Field.Label for="radius-y" class="sr-only"
								>{previewCopy("Radius Y", "垂直半径")}</Field.Label
							>
							<Input.Root id="radius" placeholder="0" />
						</Field.Field>
					</Collapsible.Content>
				</Field.Group>
				<Collapsible.Trigger class="rounded-md">
					{#snippet child({ props })}
						<Button.Root variant="outline" size="icon" {...props}>
							{#if isOpen}
								<IconPlaceholder
									lucide="MinimizeIcon"
									tabler="IconMinimize"
									hugeicons="ArrowShrinkIcon"
									phosphor="CornersInIcon"
									remixicon="RiContractUpDownLine"
								/>
							{:else}
								<IconPlaceholder
									lucide="MaximizeIcon"
									tabler="IconBorderCorners"
									hugeicons="ArrowExpandIcon"
									phosphor="CornersOutIcon"
									remixicon="RiExpandUpDownLine"
								/>
							{/if}
						</Button.Root>
					{/snippet}
				</Collapsible.Trigger>
			</Collapsible.Root>
		</Card.Content>
	</Card.Root>
</Example>
