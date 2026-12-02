<script lang="ts">
	import * as Table from "$lib/registry/ui/table/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const invoices = [
		{
			invoice: "INV001",
			get paymentStatus() {
				return previewCopy("Paid", "已付款");
			},
			totalAmount: "$250.00",
			get paymentMethod() {
				return previewCopy("Credit Card", "信用卡");
			},
		},
		{
			invoice: "INV002",
			get paymentStatus() {
				return previewCopy("Pending", "待处理");
			},
			totalAmount: "$150.00",
			paymentMethod: "PayPal",
		},
		{
			invoice: "INV003",
			get paymentStatus() {
				return previewCopy("Unpaid", "未付款");
			},
			totalAmount: "$350.00",
			get paymentMethod() {
				return previewCopy("Bank Transfer", "银行转账");
			},
		},
	];
</script>

<Example title="With Footer">
	<Table.Root>
		<Table.Caption>{previewCopy("A list of your recent invoices.", "近期发票列表。")}</Table.Caption
		>
		<Table.Header>
			<Table.Row>
				<Table.Head class="w-[100px]">{previewCopy("Invoice", "发票")}</Table.Head>
				<Table.Head>{previewCopy("Status", "状态")}</Table.Head>
				<Table.Head>{previewCopy("Method", "付款方式")}</Table.Head>
				<Table.Head class="text-right">{previewCopy("Amount", "金额")}</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each invoices as invoice (invoice.invoice)}
				<Table.Row>
					<Table.Cell class="font-medium">{invoice.invoice}</Table.Cell>
					<Table.Cell>{invoice.paymentStatus}</Table.Cell>
					<Table.Cell>{invoice.paymentMethod}</Table.Cell>
					<Table.Cell class="text-right">{invoice.totalAmount}</Table.Cell>
				</Table.Row>
			{/each}
		</Table.Body>
		<Table.Footer>
			<Table.Row>
				<Table.Cell colspan={3}>{previewCopy("Total", "合计")}</Table.Cell>
				<Table.Cell class="text-right">$2,500.00</Table.Cell>
			</Table.Row>
		</Table.Footer>
	</Table.Root>
</Example>
