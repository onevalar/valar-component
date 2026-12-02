<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup } from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Fields">
	<Field.Group class="grid grid-cols-3 gap-4">
		<Field.Field class="col-span-2">
			<Label for="width">{previewCopy("Width", "宽度")}</Label>
			<ButtonGroup>
				<InputGroup.Root>
					<InputGroup.Input id="width" />
					<InputGroup.Addon class="text-muted-foreground">W</InputGroup.Addon>
					<InputGroup.Addon align="inline-end" class="text-muted-foreground">px</InputGroup.Addon>
				</InputGroup.Root>
				<Button aria-label={previewCopy("Decrease", "减少")} variant="outline" size="icon">
					<IconPlaceholder
						lucide="MinusIcon"
						tabler="IconMinus"
						hugeicons="MinusSignIcon"
						phosphor="MinusIcon"
						remixicon="RiSubtractLine"
					/>
				</Button>
				<Button aria-label={previewCopy("Increase", "增加")} variant="outline" size="icon">
					<IconPlaceholder
						lucide="PlusIcon"
						tabler="IconPlus"
						hugeicons="PlusSignIcon"
						phosphor="PlusIcon"
						remixicon="RiAddLine"
					/>
				</Button>
			</ButtonGroup>
		</Field.Field>
	</Field.Group>
</Example>
