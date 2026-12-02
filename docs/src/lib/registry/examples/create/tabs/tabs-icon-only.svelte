<script lang="ts">
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Icon Only">
	<Tabs.Root value="home">
		<Tabs.List>
			<Tabs.Trigger aria-label={previewCopy("Home", "首页")} value="home">
				<IconPlaceholder
					lucide="HomeIcon"
					tabler="IconHome"
					hugeicons="HomeIcon"
					phosphor="HouseIcon"
					remixicon="RiHomeLine"
				/>
			</Tabs.Trigger>
			<Tabs.Trigger aria-label={previewCopy("Search", "搜索")} value="search">
				<IconPlaceholder
					lucide="SearchIcon"
					tabler="IconSearch"
					hugeicons="SearchIcon"
					phosphor="MagnifyingGlassIcon"
					remixicon="RiSearchLine"
				/>
			</Tabs.Trigger>
			<Tabs.Trigger aria-label={previewCopy("Settings", "设置")} value="settings">
				<IconPlaceholder
					lucide="SettingsIcon"
					tabler="IconSettings"
					hugeicons="SettingsIcon"
					phosphor="GearIcon"
					remixicon="RiSettingsLine"
				/>
			</Tabs.Trigger>
		</Tabs.List>
	</Tabs.Root>
</Example>
