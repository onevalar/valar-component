<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Buttons">
	<Field.Group>
		<Field.Field>
			<Field.Label for="input-button-13">{previewCopy("Button", "按钮")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Input id="input-button-13" />
				<InputGroup.Addon>
					<InputGroup.Button>{previewCopy("Default", "默认")}</InputGroup.Button>
				</InputGroup.Addon>
			</InputGroup.Root>
			<InputGroup.Root>
				<InputGroup.Input id="input-button-14" />
				<InputGroup.Addon>
					<InputGroup.Button variant="outline">{previewCopy("Outline", "描边")}</InputGroup.Button>
				</InputGroup.Addon>
			</InputGroup.Root>
			<InputGroup.Root>
				<InputGroup.Input id="input-button-15" />
				<InputGroup.Addon>
					<InputGroup.Button variant="secondary"
						>{previewCopy("Secondary", "次要")}</InputGroup.Button
					>
				</InputGroup.Addon>
			</InputGroup.Root>
			<InputGroup.Root>
				<InputGroup.Input id="input-button-16" />
				<InputGroup.Addon align="inline-end">
					<InputGroup.Button variant="secondary">{previewCopy("Button", "按钮")}</InputGroup.Button>
				</InputGroup.Addon>
			</InputGroup.Root>
			<InputGroup.Root>
				<InputGroup.Input id="input-button-17" />
				<InputGroup.Addon align="inline-end">
					<InputGroup.Button aria-label={previewCopy("Copy", "复制")} size="icon-xs">
						<IconPlaceholder
							lucide="CopyIcon"
							tabler="IconCopy"
							hugeicons="CopyIcon"
							phosphor="CopyIcon"
							remixicon="RiFileCopyLine"
						/>
					</InputGroup.Button>
				</InputGroup.Addon>
			</InputGroup.Root>
			<InputGroup.Root>
				<InputGroup.Input id="input-button-18" />
				<InputGroup.Addon align="inline-end">
					<InputGroup.Button
						aria-label={previewCopy("Delete", "删除")}
						variant="secondary"
						size="icon-xs"
					>
						<IconPlaceholder
							lucide="TrashIcon"
							tabler="IconTrash"
							hugeicons="DeleteIcon"
							phosphor="TrashIcon"
							remixicon="RiDeleteBinLine"
						/>
					</InputGroup.Button>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
	</Field.Group>
</Example>
