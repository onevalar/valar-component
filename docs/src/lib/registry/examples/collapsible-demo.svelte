<script lang="ts">
	import ChevronsUpDownIcon from "@lucide/svelte/icons/chevrons-up-down";
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		order4189: "Order #4189",
		toggleDetails: "Toggle details",
		status: "Status",
		shipped: "Shipped",
		shippingAddress: "Shipping address",
		label100MarketStSanFrancisco: "100 Market St, San Francisco",
		items: "Items",
		label2xStudioHeadphones: "2x Studio Headphones",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let isOpen = $state(false);
</script>

<Collapsible.Root bind:open={isOpen} class="flex w-full max-w-[350px] flex-col gap-2">
	<div class="flex items-center justify-between gap-4 px-4">
		<h4 class="text-sm font-semibold">{copy.order4189}</h4>
		<Collapsible.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="ghost" size="icon-sm">
					<ChevronsUpDownIcon />
					<span class="sr-only">{copy.toggleDetails}</span>
				</Button>
			{/snippet}
		</Collapsible.Trigger>
	</div>
	<div class="flex items-center justify-between rounded-md border px-4 py-2 text-sm">
		<span class="text-muted-foreground">{copy.status}</span>
		<span class="font-medium">{copy.shipped}</span>
	</div>
	<Collapsible.Content class="flex flex-col gap-2">
		<div class="rounded-md border px-4 py-2 text-sm">
			<p class="font-medium">{copy.shippingAddress}</p>
			<p class="text-muted-foreground">{copy.label100MarketStSanFrancisco}</p>
		</div>
		<div class="rounded-md border px-4 py-2 text-sm">
			<p class="font-medium">{copy.items}</p>
			<p class="text-muted-foreground">{copy.label2xStudioHeadphones}</p>
		</div>
	</Collapsible.Content>
</Collapsible.Root>
