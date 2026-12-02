<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Kbd from "$lib/registry/ui/kbd/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Kbd">
	<Field.Group>
		<Field.Field>
			<Field.Label for="input-kbd-22"
				>{previewCopy("Input Group with Kbd", "带快捷键的输入组")}</Field.Label
			>
			<InputGroup.Root>
				<InputGroup.Input id="input-kbd-22" />
				<InputGroup.Addon>
					<Kbd.Root>⌘K</Kbd.Root>
				</InputGroup.Addon>
			</InputGroup.Root>
			<InputGroup.Root>
				<InputGroup.Input id="input-kbd-23" />
				<InputGroup.Addon align="inline-end">
					<Kbd.Root>⌘K</Kbd.Root>
				</InputGroup.Addon>
			</InputGroup.Root>
			<InputGroup.Root>
				<InputGroup.Input
					id="input-search-apps-24"
					placeholder={previewCopy("Search for Apps...", "搜索应用…")}
				/>
				<InputGroup.Addon align="inline-end">{previewCopy("Ask AI", "询问 AI")}</InputGroup.Addon>
				<InputGroup.Addon align="inline-end">
					<Kbd.Root>Tab</Kbd.Root>
				</InputGroup.Addon>
			</InputGroup.Root>
			<InputGroup.Root>
				<InputGroup.Input
					id="input-search-type-25"
					placeholder={previewCopy("Type to search...", "输入关键词搜索…")}
				/>
				<InputGroup.Addon align="inline-start">
					<IconPlaceholder
						lucide="SparklesIcon"
						tabler="IconServerSpark"
						hugeicons="SparklesIcon"
						phosphor="SparkleIcon"
						remixicon="RiSparklingLine"
					/>
				</InputGroup.Addon>
				<InputGroup.Addon align="inline-end">
					<Kbd.Group>
						<Kbd.Root>Ctrl</Kbd.Root>
						<Kbd.Root>C</Kbd.Root>
					</Kbd.Group>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-username-26">{previewCopy("Username", "用户名")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Input id="input-username-26" value="Valar" />
				<InputGroup.Addon align="inline-end">
					<div class="flex size-4 items-center justify-center rounded-full bg-chart-2">
						<IconPlaceholder
							lucide="CheckIcon"
							tabler="IconCheck"
							hugeicons="Tick02Icon"
							phosphor="CheckIcon"
							remixicon="RiCheckLine"
							class="size-3 text-primary-foreground dark:text-foreground"
						/>
					</div>
				</InputGroup.Addon>
			</InputGroup.Root>
			<Field.Description class="text-chart-2"
				>{previewCopy("This username is available.", "此用户名可用。")}</Field.Description
			>
		</Field.Field>
		<InputGroup.Root>
			<InputGroup.Input
				id="input-search-docs-27"
				placeholder={previewCopy("Search documentation...", "搜索文档…")}
			/>
			<InputGroup.Addon>
				<IconPlaceholder
					lucide="SearchIcon"
					tabler="IconSearch"
					hugeicons="SearchIcon"
					phosphor="MagnifyingGlassIcon"
					remixicon="RiSearchLine"
				/>
			</InputGroup.Addon>
			<InputGroup.Addon align="inline-end"
				>{previewCopy("12 results", "12 条结果")}</InputGroup.Addon
			>
		</InputGroup.Root>
		<InputGroup.Root data-disabled="true">
			<InputGroup.Input
				id="input-search-disabled-28"
				placeholder={previewCopy("Search documentation...", "搜索文档…")}
				disabled
			/>
			<InputGroup.Addon>
				<IconPlaceholder
					lucide="SearchIcon"
					tabler="IconSearch"
					hugeicons="SearchIcon"
					phosphor="MagnifyingGlassIcon"
					remixicon="RiSearchLine"
				/>
			</InputGroup.Addon>
			<InputGroup.Addon align="inline-end">{previewCopy("Disabled", "已禁用")}</InputGroup.Addon>
		</InputGroup.Root>
		<Field.Group class="grid grid-cols-2 gap-4">
			<Field.Field>
				<Field.Label for="input-group-11">{previewCopy("First Name", "名字")}</Field.Label>
				<InputGroup.Root>
					<InputGroup.Input id="input-group-11" placeholder={previewCopy("First Name", "名字")} />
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
			</Field.Field>
			<Field.Field>
				<Field.Label for="input-group-12">{previewCopy("Last Name", "姓氏")}</Field.Label>
				<InputGroup.Root>
					<InputGroup.Input id="input-group-12" placeholder={previewCopy("Last Name", "姓氏")} />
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
			</Field.Field>
		</Field.Group>
		<Field.Field data-disabled="true">
			<Field.Label for="input-group-29"
				>{previewCopy(
					'Loading ("data-disabled="true")',
					'加载中（data-disabled="true"）'
				)}</Field.Label
			>
			<InputGroup.Root>
				<InputGroup.Input id="input-group-29" disabled value="Valar" />
				<InputGroup.Addon align="inline-end">
					<Spinner />
				</InputGroup.Addon>
			</InputGroup.Root>
			<Field.Description
				>{previewCopy(
					"This is a description of the input group.",
					"这是输入组的说明。"
				)}</Field.Description
			>
		</Field.Field>
	</Field.Group>
</Example>
