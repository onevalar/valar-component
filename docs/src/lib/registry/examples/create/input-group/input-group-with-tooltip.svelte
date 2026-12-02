<script lang="ts">
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	let country = $state("+1");
</script>

<Example title="With Tooltip, Dropdown, Popover">
	<Field.Group>
		<Field.Field>
			<Field.Label for="input-tooltip-20">{previewCopy("Tooltip", "工具提示")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Input id="input-tooltip-20" />
				<InputGroup.Addon align="inline-end">
					<Tooltip.Root>
						<Tooltip.Trigger>
							{#snippet child({ props })}
								<InputGroup.Button {...props} size="icon-xs">
									<IconPlaceholder
										lucide="InfoIcon"
										tabler="IconInfoCircle"
										hugeicons="AlertCircleIcon"
										phosphor="InfoIcon"
										remixicon="RiInformationLine"
									/>
								</InputGroup.Button>
							{/snippet}
						</Tooltip.Trigger>
						<Tooltip.Content
							>{previewCopy(
								"This is content in a tooltip.",
								"这是工具提示的内容。"
							)}</Tooltip.Content
						>
					</Tooltip.Root>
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
			<Field.Label for="input-dropdown-21">{previewCopy("Dropdown", "下拉菜单")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Input id="input-dropdown-21" />
				<InputGroup.Addon>
					<DropdownMenu.Root>
						<DropdownMenu.Trigger>
							{#snippet child({ props })}
								<InputGroup.Button {...props} class="text-muted-foreground tabular-nums">
									{country}
									<IconPlaceholder
										lucide="ChevronDownIcon"
										tabler="IconChevronDown"
										hugeicons="ArrowDownIcon"
										phosphor="CaretDownIcon"
										remixicon="RiArrowDownSLine"
									/>
								</InputGroup.Button>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content align="start" class="min-w-16" sideOffset={10} alignOffset={-8}>
							<DropdownMenu.Item onclick={() => (country = "+1")}>+1</DropdownMenu.Item>
							<DropdownMenu.Item onclick={() => (country = "+44")}>+44</DropdownMenu.Item>
							<DropdownMenu.Item onclick={() => (country = "+46")}>+46</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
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
			<Field.Label for="input-secure-19">{previewCopy("Popover", "弹出面板")}</Field.Label>
			<InputGroup.Root>
				<Popover.Root>
					<Popover.Trigger>
						{#snippet child({ props })}
							<InputGroup.Addon {...props}>
								<InputGroup.Button
									aria-label={previewCopy("Info", "信息")}
									variant="secondary"
									size="icon-xs"
								>
									<IconPlaceholder
										lucide="InfoIcon"
										tabler="IconInfoCircle"
										hugeicons="AlertCircleIcon"
										phosphor="InfoIcon"
										remixicon="RiInformationLine"
									/>
								</InputGroup.Button>
							</InputGroup.Addon>
						{/snippet}
					</Popover.Trigger>
					<Popover.Content align="start">
						<div class="space-y-2">
							<h4 class="leading-none font-medium">
								{previewCopy("Your connection is not secure.", "你的连接不安全。")}
							</h4>
							<p class="text-sm text-muted-foreground">
								{previewCopy(
									"You should not enter any sensitive information on this site.",
									"请勿在此网站输入敏感信息。"
								)}
							</p>
						</div>
					</Popover.Content>
				</Popover.Root>
				<InputGroup.Addon class="pl-1 text-muted-foreground">https://</InputGroup.Addon>
				<InputGroup.Input id="input-secure-19" />
				<InputGroup.Addon align="inline-end">
					<InputGroup.Button
						aria-label={previewCopy("Favorite", "收藏")}
						size="icon-xs"
						onclick={() => {}}
					>
						<IconPlaceholder
							lucide="StarIcon"
							tabler="IconStar"
							hugeicons="StarIcon"
							phosphor="StarIcon"
							remixicon="RiStarLine"
						/>
					</InputGroup.Button>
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
			<Field.Label for="url">{previewCopy("Button Group", "按钮组")}</Field.Label>
			<ButtonGroup.Root>
				<ButtonGroup.Text>https://</ButtonGroup.Text>
				<InputGroup.Root>
					<InputGroup.Input id="url" />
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
				<ButtonGroup.Text>.com</ButtonGroup.Text>
			</ButtonGroup.Root>
			<Field.Description
				>{previewCopy(
					"This is a description of the input group.",
					"这是输入组的说明。"
				)}</Field.Description
			>
		</Field.Field>
	</Field.Group>
</Example>
