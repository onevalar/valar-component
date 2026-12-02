<script lang="ts">
	import EllipsisIcon from "@lucide/svelte/icons/ellipsis";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Table from "$lib/registry/ui/table/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		productLabel = "Product",
		priceLabel = "Price",
		actions = "Actions",
		openMenu = "Open menu",
		edit = "Edit",
		duplicate = "Duplicate",
		deleteLabel = "Delete",
		wirelessMouse = "Wireless Mouse",
		mechanicalKeyboard = "Mechanical Keyboard",
		usbCHub = "USB-C Hub",
		locale = "en-US",
	} = $props();

	const products = $derived([
		{ name: wirelessMouse, price: 29.99 },
		{ name: mechanicalKeyboard, price: 129.99 },
		{ name: usbCHub, price: 49.99 },
	]);
	const currency = $derived(new Intl.NumberFormat(locale, { style: "currency", currency: "USD" }));
</script>

<Table.Root>
	<Table.Header>
		<Table.Row>
			<Table.Head>{productLabel}</Table.Head>
			<Table.Head>{priceLabel}</Table.Head>
			<Table.Head class="text-right">{actions}</Table.Head>
		</Table.Row>
	</Table.Header>
	<Table.Body>
		{#each products as product (product.name)}
			<Table.Row>
				<Table.Cell class="font-medium">{product.name}</Table.Cell>
				<Table.Cell>{currency.format(product.price)}</Table.Cell>
				<Table.Cell class="text-right">
					<DropdownMenu.Root>
						<DropdownMenu.Trigger>
							{#snippet child({ props })}
								<Button {...props} variant="ghost" size="icon-sm">
									<EllipsisIcon />
									<span class="sr-only">{openMenu}</span>
								</Button>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content align="end">
							<DropdownMenu.Item>{edit}</DropdownMenu.Item>
							<DropdownMenu.Item>{duplicate}</DropdownMenu.Item>
							<DropdownMenu.Separator />
							<DropdownMenu.Item variant="destructive">{deleteLabel}</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</Table.Cell>
			</Table.Row>
		{/each}
	</Table.Body>
</Table.Root>
