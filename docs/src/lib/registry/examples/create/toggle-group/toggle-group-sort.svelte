<script lang="ts">
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	let value = $state("newest");
</script>

<Example title="Sort">
	<ToggleGroup.Root type="single" bind:value variant="outline" size="sm">
		<ToggleGroup.Item value="newest" aria-label={previewCopy("Newest", "最新")}>
			<IconPlaceholder
				lucide="ArrowDownIcon"
				tabler="IconArrowDown"
				hugeicons="ArrowDownIcon"
				phosphor="ArrowDownIcon"
				remixicon="RiArrowDownLine"
			/>
			{previewCopy("Newest", "最新")}
		</ToggleGroup.Item>
		<ToggleGroup.Item value="oldest" aria-label={previewCopy("Oldest", "最早")}>
			<IconPlaceholder
				lucide="ArrowUpIcon"
				tabler="IconArrowUp"
				hugeicons="ArrowUpIcon"
				phosphor="ArrowUpIcon"
				remixicon="RiArrowUpLine"
			/>
			{previewCopy("Oldest", "最早")}
		</ToggleGroup.Item>
		<ToggleGroup.Item value="popular" aria-label={previewCopy("Popular", "热门")}>
			<IconPlaceholder
				lucide="TrendingUpIcon"
				tabler="IconTrendingUp"
				hugeicons="TradeUpIcon"
				phosphor="TrendUpIcon"
				remixicon="RiLineChartLine"
			/>
			{previewCopy("Popular", "热门")}
		</ToggleGroup.Item>
	</ToggleGroup.Root>
</Example>
