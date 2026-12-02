<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup } from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Dropdown">
	<div class="flex flex-col gap-4">
		<ButtonGroup>
			<Button variant="outline">{previewCopy("Update", "更新")}</Button>
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet child({ props })}
						<Button
							aria-label={previewCopy("More options", "更多选项")}
							variant="outline"
							size="icon"
							{...props}
						>
							<IconPlaceholder
								lucide="ChevronDownIcon"
								tabler="IconChevronDown"
								hugeicons="ArrowDown01Icon"
								phosphor="CaretDownIcon"
								remixicon="RiArrowDownSLine"
							/>
						</Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end">
					<DropdownMenu.Item>{previewCopy("Disable", "停用")}</DropdownMenu.Item>
					<DropdownMenu.Item variant="destructive"
						>{previewCopy("Uninstall", "卸载")}</DropdownMenu.Item
					>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</ButtonGroup>
		<ButtonGroup>
			<Button variant="outline">{previewCopy("Follow", "关注")}</Button>
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet child({ props })}
						<Button
							aria-label={previewCopy("More options", "更多选项")}
							variant="outline"
							size="icon"
							{...props}
						>
							<IconPlaceholder
								lucide="ChevronDownIcon"
								tabler="IconChevronDown"
								hugeicons="ArrowDown01Icon"
								phosphor="CaretDownIcon"
								remixicon="RiArrowDownSLine"
							/>
						</Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end" class="w-50">
					<DropdownMenu.Group>
						<DropdownMenu.Item>
							<IconPlaceholder
								lucide="VolumeX"
								tabler="IconVolume"
								hugeicons="VolumeOffIcon"
								phosphor="SpeakerSlashIcon"
								remixicon="RiVolumeMuteLine"
							/>
							{previewCopy("Mute Conversation", "将对话静音")}
						</DropdownMenu.Item>
						<DropdownMenu.Item>
							<IconPlaceholder
								lucide="CheckIcon"
								tabler="IconCheck"
								hugeicons="Tick02Icon"
								phosphor="CheckIcon"
								remixicon="RiCheckLine"
							/>
							{previewCopy("Mark as Read", "标为已读")}
						</DropdownMenu.Item>
						<DropdownMenu.Item>
							<IconPlaceholder
								lucide="AlertTriangleIcon"
								tabler="IconAlertTriangle"
								hugeicons="AlertCircleIcon"
								phosphor="WarningIcon"
								remixicon="RiErrorWarningLine"
							/>
							{previewCopy("Report Conversation", "举报对话")}
						</DropdownMenu.Item>
						<DropdownMenu.Item>
							<IconPlaceholder
								lucide="UserRoundXIcon"
								tabler="IconUserX"
								hugeicons="UserRemove01Icon"
								phosphor="UserMinusIcon"
								remixicon="RiUserUnfollowLine"
							/>
							{previewCopy("Block User", "屏蔽用户")}
						</DropdownMenu.Item>
						<DropdownMenu.Item>
							<IconPlaceholder
								lucide="ShareIcon"
								tabler="IconShare"
								hugeicons="Share03Icon"
								phosphor="ShareIcon"
								remixicon="RiShareLine"
							/>
							{previewCopy("Share Conversation", "分享对话")}
						</DropdownMenu.Item>
						<DropdownMenu.Item>
							<IconPlaceholder
								lucide="CopyIcon"
								tabler="IconCopy"
								hugeicons="Copy01Icon"
								phosphor="CopyIcon"
								remixicon="RiFileCopyLine"
							/>
							{previewCopy("Copy Conversation", "复制对话")}
						</DropdownMenu.Item>
					</DropdownMenu.Group>
					<DropdownMenu.Separator />
					<DropdownMenu.Group>
						<DropdownMenu.Item variant="destructive">
							<IconPlaceholder
								lucide="TrashIcon"
								tabler="IconTrash"
								hugeicons="Delete02Icon"
								phosphor="TrashIcon"
								remixicon="RiDeleteBinLine"
							/>
							{previewCopy("Delete Conversation", "删除对话")}
						</DropdownMenu.Item>
					</DropdownMenu.Group>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</ButtonGroup>
	</div>
</Example>
