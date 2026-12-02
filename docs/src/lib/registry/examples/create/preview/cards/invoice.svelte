<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Table from "$lib/registry/ui/table/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const INVOICE_ITEMS = [
		{
			get item() {
				return previewCopy("Design System License", "设计系统许可");
			},
			qty: 1,
			unitPrice: 499,
		},
		{
			get item() {
				return previewCopy("Priority Support", "优先支持");
			},
			qty: 12,
			unitPrice: 99,
		},
		{
			get item() {
				return previewCopy("Custom Components", "自定义组件");
			},
			qty: 3,
			unitPrice: 250,
		},
	];

	const subtotal = INVOICE_ITEMS.reduce((sum, row) => sum + row.qty * row.unitPrice, 0);
	const tax = 0;
	const totalDue = subtotal + tax;

	function formatCurrency(value: number) {
		return new Intl.NumberFormat(previewCopy("en-US", "zh-CN"), {
			style: "currency",
			currency: "USD",
			maximumFractionDigits: 2,
		}).format(value);
	}
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Invoice #INV-2847", "发票 #INV-2847")}</Card.Title>
		<Card.Description
			>{previewCopy("Due March 30, 2026", "截止日期：2026 年 3 月 30 日")}</Card.Description
		>
		<Card.Action>
			<Badge variant="secondary">{previewCopy("Pending", "待处理")}</Badge>
		</Card.Action>
	</Card.Header>
	<Card.Content>
		<Table.Root>
			<Table.Header>
				<Table.Row>
					<Table.Head>{previewCopy("Item", "项目")}</Table.Head>
					<Table.Head class="text-right">{previewCopy("Qty", "数量")}</Table.Head>
					<Table.Head class="text-right">{previewCopy("Rate", "单价")}</Table.Head>
					<Table.Head class="text-right">{previewCopy("Amount", "金额")}</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#each INVOICE_ITEMS as row, index (index)}
					<Table.Row>
						<Table.Cell class="text-sm">{row.item}</Table.Cell>
						<Table.Cell class="text-right tabular-nums">{row.qty}</Table.Cell>
						<Table.Cell class="text-right tabular-nums">
							{formatCurrency(row.unitPrice)}
						</Table.Cell>
						<Table.Cell class="text-right tabular-nums">
							{formatCurrency(row.qty * row.unitPrice)}
						</Table.Cell>
					</Table.Row>
				{/each}
				<Table.Row>
					<Table.Cell colspan={3} class="text-right">{previewCopy("Subtotal", "小计")}</Table.Cell>
					<Table.Cell class="text-right tabular-nums">
						{formatCurrency(subtotal)}
					</Table.Cell>
				</Table.Row>
				<Table.Row>
					<Table.Cell colspan={3} class="text-right">{previewCopy("Tax", "税额")}</Table.Cell>
					<Table.Cell class="text-right tabular-nums">$0.00</Table.Cell>
				</Table.Row>
				<Table.Row>
					<Table.Cell colspan={3} class="text-right"
						>{previewCopy("Total Due", "应付总额")}</Table.Cell
					>
					<Table.Cell class="text-right tabular-nums">
						{formatCurrency(totalDue)}
					</Table.Cell>
				</Table.Row>
			</Table.Body>
		</Table.Root>
	</Card.Content>
	<Card.Footer>
		<Button variant="outline" size="sm">{previewCopy("Download PDF", "下载 PDF")}</Button>
		<Button size="sm" class="ml-auto">{previewCopy("Pay Now", "立即付款")}</Button>
	</Card.Footer>
</Card.Root>
