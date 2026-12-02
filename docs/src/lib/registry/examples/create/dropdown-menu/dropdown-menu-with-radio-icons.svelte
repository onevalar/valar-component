<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let paymentMethod = $state("card");
</script>

<Example title="Radio with Icons">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}
					>{previewCopy("Payment Method", "付款方式")}</Button
				>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content class="min-w-56">
			<DropdownMenu.Group>
				<DropdownMenu.Label
					>{previewCopy("Select Payment Method", "选择付款方式")}</DropdownMenu.Label
				>
				<DropdownMenu.RadioGroup bind:value={paymentMethod}>
					<DropdownMenu.RadioItem value="card">
						<IconPlaceholder
							lucide="CreditCardIcon"
							tabler="IconCreditCard"
							hugeicons="CreditCardIcon"
							phosphor="CreditCardIcon"
							remixicon="RiBankCardLine"
						/>
						{previewCopy("Credit Card", "信用卡")}
					</DropdownMenu.RadioItem>
					<DropdownMenu.RadioItem value="paypal">
						<IconPlaceholder
							lucide="WalletIcon"
							tabler="IconWallet"
							hugeicons="WalletIcon"
							phosphor="WalletIcon"
							remixicon="RiWalletLine"
						/>
						PayPal
					</DropdownMenu.RadioItem>
					<DropdownMenu.RadioItem value="bank">
						<IconPlaceholder
							lucide="Building2Icon"
							tabler="IconBuildingBank"
							hugeicons="BankIcon"
							phosphor="BankIcon"
							remixicon="RiBankLine"
						/>
						{previewCopy("Bank Transfer", "银行转账")}
					</DropdownMenu.RadioItem>
				</DropdownMenu.RadioGroup>
			</DropdownMenu.Group>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</Example>
