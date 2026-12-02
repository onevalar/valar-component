<script lang="ts">
	import BadgeCheckIcon from "@lucide/svelte/icons/badge-check";
	import BellIcon from "@lucide/svelte/icons/bell";
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";
	import LogOutIcon from "@lucide/svelte/icons/log-out";
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		openMenu: "Open account menu",
		account: "Account",
		billing: "Billing",
		notifications: "Notifications",
		signOut: "Sign Out",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button {...props} variant="ghost" size="icon" aria-label={copy.openMenu}>
				<Avatar.Root>
					<Avatar.Image src="/favicon.svg" alt="Valar" />
					<Avatar.Fallback>LR</Avatar.Fallback>
				</Avatar.Root>
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content align="end">
		<DropdownMenu.Group>
			<DropdownMenu.Item>
				<BadgeCheckIcon />
				{copy.account}
			</DropdownMenu.Item>
			<DropdownMenu.Item>
				<CreditCardIcon />
				{copy.billing}
			</DropdownMenu.Item>
			<DropdownMenu.Item>
				<BellIcon />
				{copy.notifications}
			</DropdownMenu.Item>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Item>
			<LogOutIcon />
			{copy.signOut}
		</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
