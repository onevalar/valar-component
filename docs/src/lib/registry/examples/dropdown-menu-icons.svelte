<script lang="ts">
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";
	import LogOutIcon from "@lucide/svelte/icons/log-out";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import UserIcon from "@lucide/svelte/icons/user";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		open: "Open",
		profile: "Profile",
		billing: "Billing",
		settings: "Settings",
		logOut: "Log out",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class={buttonVariants({ variant: "outline" })}
		>{copy.open}</DropdownMenu.Trigger
	>
	<DropdownMenu.Content>
		<DropdownMenu.Item>
			<UserIcon />
			{copy.profile}
		</DropdownMenu.Item>
		<DropdownMenu.Item>
			<CreditCardIcon />
			{copy.billing}
		</DropdownMenu.Item>
		<DropdownMenu.Item>
			<SettingsIcon />
			{copy.settings}
		</DropdownMenu.Item>
		<DropdownMenu.Separator />
		<DropdownMenu.Item variant="destructive">
			<LogOutIcon />
			{copy.logOut}
		</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
