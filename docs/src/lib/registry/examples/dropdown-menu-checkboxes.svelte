<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		displaySettings: "Display settings",
		appearance: "Appearance",
		showAllPanels: "Show all panels",
		statusBar: "Status Bar",
		activityBar: "Activity Bar",
		panel: "Panel",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let showStatusBar = $state<boolean>(true);
	let showActivityBar = $state(false);
	let showPanel = $state<boolean>(false);
	let showAll = $derived(showStatusBar && showPanel);
	let showSome = $derived(showStatusBar !== showPanel);
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button {...props} variant="outline">{copy.displaySettings}</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content class="w-48">
		<DropdownMenu.Group>
			<DropdownMenu.Label>{copy.appearance}</DropdownMenu.Label>
			<DropdownMenu.CheckboxItem
				checked={showAll}
				indeterminate={showSome}
				onCheckedChange={(checked) => {
					showStatusBar = checked;
					showPanel = checked;
				}}
			>
				{copy.showAllPanels}
			</DropdownMenu.CheckboxItem>
			<DropdownMenu.Separator />
			<DropdownMenu.CheckboxItem bind:checked={showStatusBar}
				>{copy.statusBar}</DropdownMenu.CheckboxItem
			>
			<DropdownMenu.CheckboxItem bind:checked={showActivityBar} disabled>
				{copy.activityBar}
			</DropdownMenu.CheckboxItem>
			<DropdownMenu.CheckboxItem bind:checked={showPanel}>{copy.panel}</DropdownMenu.CheckboxItem>
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>
