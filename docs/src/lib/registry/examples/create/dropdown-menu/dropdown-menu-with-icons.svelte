<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Icons">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}>{previewCopy("Open", "打开")}</Button>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content>
			<DropdownMenu.Item>
				<IconPlaceholder
					lucide="UserIcon"
					tabler="IconUser"
					hugeicons="UserIcon"
					phosphor="UserIcon"
					remixicon="RiUserLine"
				/>
				{previewCopy("Profile", "个人资料")}
			</DropdownMenu.Item>
			<DropdownMenu.Item>
				<IconPlaceholder
					lucide="CreditCardIcon"
					tabler="IconCreditCard"
					hugeicons="CreditCardIcon"
					phosphor="CreditCardIcon"
					remixicon="RiBankCardLine"
				/>
				{previewCopy("Billing", "账单")}
			</DropdownMenu.Item>
			<DropdownMenu.Item>
				<IconPlaceholder
					lucide="SettingsIcon"
					tabler="IconSettings"
					hugeicons="SettingsIcon"
					phosphor="GearIcon"
					remixicon="RiSettingsLine"
				/>
				{previewCopy("Settings", "设置")}
			</DropdownMenu.Item>
			<DropdownMenu.Separator />
			<DropdownMenu.Item variant="destructive">
				<IconPlaceholder
					lucide="LogOutIcon"
					tabler="IconLogout"
					hugeicons="LogoutIcon"
					phosphor="SignOutIcon"
					remixicon="RiLogoutBoxLine"
				/>
				{previewCopy("Log out", "退出登录")}
			</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</Example>
