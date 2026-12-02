<script lang="ts">
	import * as Table from "$lib/registry/ui/table/index.js";

	let {
		aListOfYourRecent = "A list of your recent invoices.",
		invoiceLabel = "Invoice",
		status = "Status",
		method = "Method",
		amount = "Amount",
		total = "Total",
		paid = "Paid",
		creditCard = "Credit Card",
		pending = "Pending",
		unpaid = "Unpaid",
		bankTransfer = "Bank Transfer",
		locale = "en-US",
	} = $props();

	const invoices = $derived([
		{
			invoice: "INV001",
			paymentStatus: paid,
			totalAmount: 250,
			paymentMethod: creditCard,
		},
		{
			invoice: "INV002",
			paymentStatus: pending,
			totalAmount: 150,
			paymentMethod: "PayPal",
		},
		{
			invoice: "INV003",
			paymentStatus: unpaid,
			totalAmount: 350,
			paymentMethod: bankTransfer,
		},
	]);
	const currency = $derived(new Intl.NumberFormat(locale, { style: "currency", currency: "USD" }));
</script>

<Table.Root>
	<Table.Caption>{aListOfYourRecent}</Table.Caption>
	<Table.Header>
		<Table.Row>
			<Table.Head class="w-[100px]">{invoiceLabel}</Table.Head>
			<Table.Head>{status}</Table.Head>
			<Table.Head>{method}</Table.Head>
			<Table.Head class="text-right">{amount}</Table.Head>
		</Table.Row>
	</Table.Header>
	<Table.Body>
		{#each invoices as invoice (invoice.invoice)}
			<Table.Row>
				<Table.Cell class="font-medium">{invoice.invoice}</Table.Cell>
				<Table.Cell>{invoice.paymentStatus}</Table.Cell>
				<Table.Cell>{invoice.paymentMethod}</Table.Cell>
				<Table.Cell class="text-right">{currency.format(invoice.totalAmount)}</Table.Cell>
			</Table.Row>
		{/each}
	</Table.Body>
	<Table.Footer>
		<Table.Row>
			<Table.Cell colspan={3}>{total}</Table.Cell>
			<Table.Cell class="text-right">{currency.format(2500)}</Table.Cell>
		</Table.Row>
	</Table.Footer>
</Table.Root>
