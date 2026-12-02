<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		panelPosition: "Panel position",
		panelPosition2: "Panel Position",
		top: "Top",
		bottom: "Bottom",
		right: "Right",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let position = $state("bottom");
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button {...props} variant="outline">{copy.panelPosition}</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content class="w-32">
		<DropdownMenu.Group>
			<DropdownMenu.Label>{copy.panelPosition2}</DropdownMenu.Label>
			<DropdownMenu.RadioGroup bind:value={position}>
				<DropdownMenu.RadioItem value="top">{copy.top}</DropdownMenu.RadioItem>
				<DropdownMenu.RadioItem value="bottom">{copy.bottom}</DropdownMenu.RadioItem>
				<DropdownMenu.RadioItem value="right">{copy.right}</DropdownMenu.RadioItem>
			</DropdownMenu.RadioGroup>
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>
