<script lang="ts">
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		openMenu: "Open account menu",
		profile: "Profile",
		billing: "Billing",
		settings: "Settings",
		logOut: "Log out",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button {...props} variant="ghost" size="icon" aria-label={copy.openMenu}>
				<Avatar.Root>
					<Avatar.Image src="/favicon.svg" alt="Valar" />
					<Avatar.Fallback>CN</Avatar.Fallback>
				</Avatar.Root>
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content class="w-32">
		<DropdownMenu.Group>
			<DropdownMenu.Item>{copy.profile}</DropdownMenu.Item>
			<DropdownMenu.Item>{copy.billing}</DropdownMenu.Item>
			<DropdownMenu.Item>{copy.settings}</DropdownMenu.Item>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Group>
			<DropdownMenu.Item variant="destructive">{copy.logOut}</DropdownMenu.Item>
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>
