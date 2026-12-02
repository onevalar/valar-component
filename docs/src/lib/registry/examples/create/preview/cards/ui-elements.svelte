<script lang="ts">
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	let sliderValue = $state(500);
	let radioValue = $state("apple");
	let switchChecked = $state(true);
	let checkbox1Checked = $state(true);
	let checkbox2Checked = $state(false);
</script>

<Card.Root class="w-full">
	<Card.Content class="flex flex-col gap-6">
		<div class="flex flex-col gap-4">
			<div class="flex flex-wrap gap-2">
				<Button>{previewCopy("Button", "按钮")}</Button>
				<Button variant="secondary">{previewCopy("Secondary", "次要")}</Button>
				<Button variant="outline">{previewCopy("Outline", "描边")}</Button>
				<Button variant="destructive">{previewCopy("Delete", "删除")}</Button>
			</div>
			<Item.Root variant="outline">
				<Item.Content>
					<Item.Title>{previewCopy("Two-factor authentication", "双重身份验证")}</Item.Title>
					<Item.Description class="text-pretty xl:hidden 2xl:block">
						{previewCopy("Verify via email or phone number.", "通过邮箱或手机号验证。")}
					</Item.Description>
				</Item.Content>
				<Item.Actions class="hidden md:flex">
					<Button size="sm" variant="secondary">{previewCopy("Enable", "启用")}</Button>
				</Item.Actions>
			</Item.Root>
		</div>
		<Slider
			type="single"
			bind:value={sliderValue}
			max={1000}
			min={0}
			step={10}
			class="flex-1"
			aria-label={previewCopy("Slider", "滑块")}
		/>
		<Field.Group>
			<Field.Field>
				<InputGroup.Root>
					<InputGroup.Input placeholder={previewCopy("Name", "姓名")} />
					<InputGroup.Addon align="inline-end">
						<InputGroup.Text>
							<IconPlaceholder
								lucide="SearchIcon"
								tabler="IconSearch"
								hugeicons="Search01Icon"
								phosphor="MagnifyingGlassIcon"
								remixicon="RiSearchLine"
							/>
						</InputGroup.Text>
					</InputGroup.Addon>
				</InputGroup.Root>
			</Field.Field>
			<Field.Field class="flex-1">
				<Textarea placeholder={previewCopy("Message", "消息")} class="resize-none" />
			</Field.Field>
		</Field.Group>
		<div class="flex items-center gap-2">
			<div class="flex gap-2">
				<Badge>{previewCopy("Badge", "徽标")}</Badge>
				<Badge variant="secondary">{previewCopy("Secondary", "次要")}</Badge>
				<Badge variant="outline">{previewCopy("Outline", "描边")}</Badge>
			</div>
			<RadioGroup.Root bind:value={radioValue} class="ml-auto flex w-fit gap-3">
				<RadioGroup.Item value="apple" />
				<RadioGroup.Item value="banana" />
			</RadioGroup.Root>
			<div class="flex gap-3">
				<Checkbox bind:checked={checkbox1Checked} />
				<Checkbox bind:checked={checkbox2Checked} />
			</div>
		</div>
		<div class="flex items-center gap-4">
			<AlertDialog.Root>
				<AlertDialog.Trigger>
					{#snippet child({ props })}
						<Button variant="outline" {...props}>
							<span class="hidden md:block">{previewCopy("Alert Dialog", "警示对话框")}</span>
							<span class="block md:hidden">{previewCopy("Dialog", "对话框")}</span>
						</Button>
					{/snippet}
				</AlertDialog.Trigger>
				<AlertDialog.Content size="sm">
					<AlertDialog.Header>
						<AlertDialog.Title
							>{previewCopy("Allow accessory to connect?", "允许连接配件吗？")}</AlertDialog.Title
						>
						<AlertDialog.Description>
							{previewCopy(
								"Do you want to allow the USB accessory to connect to this device and your data?",
								"是否允许此 USB 配件连接到设备并访问数据？"
							)}
						</AlertDialog.Description>
					</AlertDialog.Header>
					<AlertDialog.Footer>
						<AlertDialog.Cancel>{previewCopy("Don't allow", "不允许")}</AlertDialog.Cancel>
						<AlertDialog.Action>{previewCopy("Allow", "允许")}</AlertDialog.Action>
					</AlertDialog.Footer>
				</AlertDialog.Content>
			</AlertDialog.Root>
			<ButtonGroup.Root>
				<Button variant="outline">{previewCopy("Button Group", "按钮组")}</Button>
				<DropdownMenu.Root>
					<DropdownMenu.Trigger>
						{#snippet child({ props })}
							<Button variant="outline" size="icon" {...props}>
								<IconPlaceholder
									lucide="ChevronUpIcon"
									tabler="IconChevronUp"
									hugeicons="ArrowUp01Icon"
									phosphor="CaretUpIcon"
									remixicon="RiArrowUpSLine"
								/>
							</Button>
						{/snippet}
					</DropdownMenu.Trigger>
					<DropdownMenu.Content align="end" side="top" class="w-40">
						<DropdownMenu.Group>
							<DropdownMenu.Label>{previewCopy("Quick Actions", "快捷操作")}</DropdownMenu.Label>
							<DropdownMenu.Item>{previewCopy("Mute Conversation", "静音会话")}</DropdownMenu.Item>
							<DropdownMenu.Item>{previewCopy("Mark as Read", "标记为已读")}</DropdownMenu.Item>
							<DropdownMenu.Item>{previewCopy("Block User", "屏蔽用户")}</DropdownMenu.Item>
						</DropdownMenu.Group>
						<DropdownMenu.Separator />
						<DropdownMenu.Group>
							<DropdownMenu.Label>{previewCopy("Conversation", "会话")}</DropdownMenu.Label>
							<DropdownMenu.Item>{previewCopy("Share Conversation", "分享会话")}</DropdownMenu.Item>
							<DropdownMenu.Item>{previewCopy("Copy Conversation", "复制会话")}</DropdownMenu.Item>
							<DropdownMenu.Item>{previewCopy("Report Conversation", "举报会话")}</DropdownMenu.Item
							>
						</DropdownMenu.Group>
						<DropdownMenu.Separator />
						<DropdownMenu.Group>
							<DropdownMenu.Item variant="destructive"
								>{previewCopy("Delete Conversation", "删除会话")}</DropdownMenu.Item
							>
						</DropdownMenu.Group>
					</DropdownMenu.Content>
				</DropdownMenu.Root>
			</ButtonGroup.Root>
			<Switch bind:checked={switchChecked} class="ml-auto" />
		</div>
	</Card.Content>
</Card.Root>
