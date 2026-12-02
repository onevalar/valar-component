<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		open: "Open",
		myAccount: "My Account",
		profile: "Profile",
		billing: "Billing",
		settings: "Settings",
		support: "Support",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class={buttonVariants({ variant: "outline" })}
		>{copy.open}</DropdownMenu.Trigger
	>
	<DropdownMenu.Content>
		<DropdownMenu.Group>
			<DropdownMenu.Label>{copy.myAccount}</DropdownMenu.Label>
			<DropdownMenu.Item>{copy.profile}</DropdownMenu.Item>
			<DropdownMenu.Item>{copy.billing}</DropdownMenu.Item>
			<DropdownMenu.Item>{copy.settings}</DropdownMenu.Item>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Item>GitHub</DropdownMenu.Item>
		<DropdownMenu.Item>{copy.support}</DropdownMenu.Item>
		<DropdownMenu.Item disabled>API</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
