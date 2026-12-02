<script lang="ts">
	import Building2Icon from "@lucide/svelte/icons/building-2";
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";
	import WalletIcon from "@lucide/svelte/icons/wallet";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		paymentMethod: "Payment Method",
		selectPaymentMethod: "Select Payment Method",
		creditCard: "Credit Card",
		bankTransfer: "Bank Transfer",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let paymentMethod = $state("card");
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class={buttonVariants({ variant: "outline" })}>
		{copy.paymentMethod}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content class="min-w-56">
		<DropdownMenu.Group>
			<DropdownMenu.Label>{copy.selectPaymentMethod}</DropdownMenu.Label>
			<DropdownMenu.RadioGroup bind:value={paymentMethod}>
				<DropdownMenu.RadioItem value="card">
					<CreditCardIcon />
					{copy.creditCard}
				</DropdownMenu.RadioItem>
				<DropdownMenu.RadioItem value="paypal">
					<WalletIcon />
					PayPal
				</DropdownMenu.RadioItem>
				<DropdownMenu.RadioItem value="bank">
					<Building2Icon />
					{copy.bankTransfer}
				</DropdownMenu.RadioItem>
			</DropdownMenu.RadioGroup>
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>
