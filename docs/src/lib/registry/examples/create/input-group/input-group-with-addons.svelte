<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Addons">
	<Field.Group>
		<Field.Field>
			<Field.Label for="input-icon-left-05"
				>{previewCopy("Addon (inline-start)", "附加项（inline-start）")}</Field.Label
			>
			<InputGroup.Root>
				<InputGroup.Input id="input-icon-left-05" />
				<InputGroup.Addon>
					<IconPlaceholder
						lucide="SearchIcon"
						tabler="IconSearch"
						hugeicons="SearchIcon"
						phosphor="MagnifyingGlassIcon"
						remixicon="RiSearchLine"
						class="text-muted-foreground"
					/>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-icon-right-07"
				>{previewCopy("Addon (inline-end)", "附加项（inline-end）")}</Field.Label
			>
			<InputGroup.Root>
				<InputGroup.Input id="input-icon-right-07" />
				<InputGroup.Addon align="inline-end">
					<IconPlaceholder
						lucide="EyeOffIcon"
						tabler="IconEyeClosed"
						hugeicons="ViewOffIcon"
						phosphor="EyeSlashIcon"
						remixicon="RiEyeOffLine"
					/>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-icon-both-09"
				>{previewCopy(
					"Addon (inline-start and inline-end)",
					"附加项（inline-start 和 inline-end）"
				)}</Field.Label
			>
			<InputGroup.Root>
				<InputGroup.Input id="input-icon-both-09" />
				<InputGroup.Addon>
					<IconPlaceholder
						lucide="MicIcon"
						tabler="IconMicrophone"
						hugeicons="VoiceIcon"
						phosphor="MicrophoneIcon"
						remixicon="RiMicLine"
						class="text-muted-foreground"
					/>
				</InputGroup.Addon>
				<InputGroup.Addon align="inline-end">
					<IconPlaceholder
						lucide="RadioIcon"
						tabler="IconPlayerRecordFilled"
						hugeicons="RecordIcon"
						phosphor="RecordIcon"
						remixicon="RiRecordCircleLine"
						class="animate-pulse text-destructive"
					/>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-addon-20"
				>{previewCopy("Addon (block-start)", "附加项（block-start）")}</Field.Label
			>
			<InputGroup.Root class="h-auto">
				<InputGroup.Input id="input-addon-20" />
				<InputGroup.Addon align="block-start">
					<InputGroup.Text>{previewCopy("First Name", "名字")}</InputGroup.Text>
					<IconPlaceholder
						lucide="InfoIcon"
						tabler="IconInfoCircle"
						hugeicons="AlertCircleIcon"
						phosphor="InfoIcon"
						remixicon="RiInformationLine"
						class="ml-auto text-muted-foreground"
					/>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-addon-21"
				>{previewCopy("Addon (block-end)", "附加项（block-end）")}</Field.Label
			>
			<InputGroup.Root class="h-auto">
				<InputGroup.Input id="input-addon-21" />
				<InputGroup.Addon align="block-end">
					<InputGroup.Text>{previewCopy("20/240 characters", "20/240 字符")}</InputGroup.Text>
					<IconPlaceholder
						lucide="InfoIcon"
						tabler="IconInfoCircle"
						hugeicons="AlertCircleIcon"
						phosphor="InfoIcon"
						remixicon="RiInformationLine"
						class="ml-auto text-muted-foreground"
					/>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-icon-both-10">{previewCopy("Multiple Icons", "多个图标")}</Field.Label
			>
			<InputGroup.Root>
				<InputGroup.Input id="input-icon-both-10" />
				<InputGroup.Addon align="inline-end">
					<IconPlaceholder
						lucide="StarIcon"
						tabler="IconStar"
						hugeicons="StarIcon"
						phosphor="StarIcon"
						remixicon="RiStarLine"
					/>
					<InputGroup.Button
						aria-label={previewCopy("Copy", "复制")}
						size="icon-xs"
						onclick={() => {}}
					>
						<IconPlaceholder
							lucide="CopyIcon"
							tabler="IconCopy"
							hugeicons="CopyIcon"
							phosphor="CopyIcon"
							remixicon="RiFileCopyLine"
						/>
					</InputGroup.Button>
				</InputGroup.Addon>
				<InputGroup.Addon>
					<IconPlaceholder
						lucide="RadioIcon"
						tabler="IconPlayerRecordFilled"
						hugeicons="RecordIcon"
						phosphor="RecordIcon"
						remixicon="RiRecordCircleLine"
						class="animate-pulse text-destructive"
					/>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-description-10">{previewCopy("Description", "说明")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Input id="input-description-10" />
				<InputGroup.Addon align="inline-end">
					<IconPlaceholder
						lucide="InfoIcon"
						tabler="IconInfoCircle"
						hugeicons="AlertCircleIcon"
						phosphor="InfoIcon"
						remixicon="RiInformationLine"
					/>
				</InputGroup.Addon>
			</InputGroup.Root>
			<Field.Description
				>{previewCopy(
					"This is a description of the input group.",
					"这是输入组的说明。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-label-10">{previewCopy("Label", "标签")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Addon>
					<Field.Label for="input-label-10">{previewCopy("Label", "标签")}</Field.Label>
				</InputGroup.Addon>
				<InputGroup.Input id="input-label-10" />
			</InputGroup.Root>
			<InputGroup.Root>
				<InputGroup.Input id="input-optional-12" aria-label={previewCopy("Optional", "可选")} />
				<InputGroup.Addon align="inline-end">
					<InputGroup.Text>{previewCopy("(optional)", "（可选）")}</InputGroup.Text>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
	</Field.Group>
</Example>
