<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let showStatusBar = $state(true);
	let showActivityBar = $state(false);
	let showPanel = $state(false);
</script>

<Example title="With Checkboxes">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}
					>{previewCopy("Checkboxes", "复选框")}</Button
				>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content class="min-w-40">
			<DropdownMenu.Group>
				<DropdownMenu.Label>{previewCopy("Appearance", "外观")}</DropdownMenu.Label>
				<DropdownMenu.CheckboxItem bind:checked={showStatusBar}>
					<IconPlaceholder
						lucide="LayoutIcon"
						tabler="IconLayout"
						hugeicons="LayoutIcon"
						phosphor="LayoutIcon"
						remixicon="RiLayoutLine"
					/>
					{previewCopy("Status Bar", "状态栏")}
				</DropdownMenu.CheckboxItem>
				<DropdownMenu.CheckboxItem bind:checked={showActivityBar} disabled>
					<IconPlaceholder
						lucide="ActivityIcon"
						tabler="IconActivity"
						hugeicons="ActivityIcon"
						phosphor="PulseIcon"
						remixicon="RiPulseLine"
					/>
					{previewCopy("Activity Bar", "活动栏")}
				</DropdownMenu.CheckboxItem>
				<DropdownMenu.CheckboxItem bind:checked={showPanel}>
					<IconPlaceholder
						lucide="PanelLeftIcon"
						tabler="IconLayoutSidebar"
						hugeicons="LayoutLeftIcon"
						phosphor="SidebarIcon"
						remixicon="RiSideBarLine"
					/>
					{previewCopy("Panel", "面板")}
				</DropdownMenu.CheckboxItem>
			</DropdownMenu.Group>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</Example>
