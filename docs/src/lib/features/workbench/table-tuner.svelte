<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import * as Table from "$lib/registry/ui/table/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { TABLE_SPEC } from "./table-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const invoices = [
		{
			id: "INV-103",
			project: wb("组件文档", "Component docs"),
			status: wb("已支付", "Paid"),
			amount: 1280,
		},
		{
			id: "INV-207",
			project: wb("图标资源", "Icon assets"),
			status: wb("待支付", "Unpaid"),
			amount: 83.2,
		},
		{
			id: "INV-312",
			project: wb("测试服务", "Testing services"),
			status: wb("已退款", "Refunded"),
			amount: 12.5,
		},
	];
	const money = new Intl.NumberFormat(wb("zh-CN", "en-US"), { style: "currency", currency: "CNY" });
	const total = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);
	let checked = $state({
		current: { header: false, first: true },
		before: { header: false, first: true },
	});
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-6 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"表头高度是下限，内容较高时行会自然长高；数据格留白同样作用于页脚。只调整几何，不改变列定义、排序、筛选或分页。",
				"Header height is a minimum; taller content expands the row. Cell padding also applies to the footer. Geometry changes do not affect columns, sorting, filtering, or pagination.",
			)}
		</p>
		<Table.Root class="min-w-[40rem]" data-table-invoices>
			<Table.Caption
				>{wb(
					"近期账单 · 金额使用人民币，窄画布在表格容器内横向滚动",
					"Recent invoices · Amounts in CNY. Narrow canvases scroll within the table.",
				)}</Table.Caption
			>
			<Table.Header>
				<Table.Row>
					<Table.Head scope="col">{wb("账单编号", "Invoice number")}</Table.Head>
					<Table.Head scope="col">{wb("项目名称", "Project name")}</Table.Head>
					<Table.Head scope="col">{wb("状态", "Status")}</Table.Head>
					<Table.Head scope="col" class="text-end">{wb("金额", "Amount")}</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#each invoices as invoice (invoice.id)}
					<Table.Row>
						<Table.Cell class="font-medium">{invoice.id}</Table.Cell>
						<Table.Cell>{invoice.project}</Table.Cell>
						<Table.Cell><Badge variant="secondary">{invoice.status}</Badge></Table.Cell>
						<Table.Cell class="text-end tabular-nums">{money.format(invoice.amount)}</Table.Cell>
					</Table.Row>
				{/each}
			</Table.Body>
			<Table.Footer>
				<Table.Row>
					<Table.Cell colspan={3}>{wb("合计", "Total")}</Table.Cell>
					<Table.Cell class="text-end tabular-nums">{money.format(total)}</Table.Cell>
				</Table.Row>
			</Table.Footer>
		</Table.Root>
		<Table.Root class="min-w-[30rem]" data-table-controls>
			<Table.Caption
				>{wb(
					"嵌入控件的留白示例 · 复选框独立，不执行行选择或全选",
					"Padding around controls · Checkboxes are independent and do not select rows or all items",
				)}</Table.Caption
			>
			<Table.Header>
				<Table.Row>
					<Table.Head scope="col">
						<Checkbox
							aria-label={wb("核对表头示例", "Header checkbox example")}
							bind:checked={checked[pane].header}
						/>
					</Table.Head>
					<Table.Head scope="col">{wb("样式示例", "Style example")}</Table.Head>
					<Table.Head scope="col">{wb("状态说明", "State notes")}</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				<Table.Row data-state="selected">
					<Table.Cell
						><Checkbox
							aria-label={wb("核对第一项", "Check first item")}
							bind:checked={checked[pane].first}
						/></Table.Cell
					>
					<Table.Cell>{wb("已选行背景", "Selected row background")}</Table.Cell>
					<Table.Cell
						>{wb(
							"固定展示 data-state，不与复选框绑定",
							"Fixed data-state, independent of the checkbox",
						)}</Table.Cell
					>
				</Table.Row>
				<Table.Row>
					<Table.Cell
						><Checkbox aria-label={wb("不可核对项", "Unavailable checkbox")} disabled /></Table.Cell
					>
					<Table.Cell>{wb("禁用控件", "Disabled control")}</Table.Cell>
					<Table.Cell
						>{wb(
							"保留控件自身键盘与焦点行为",
							"Preserves the control’s keyboard and focus behavior",
						)}</Table.Cell
					>
				</Table.Row>
			</Table.Body>
		</Table.Root>
		<Table.Root data-table-empty>
			<Table.Caption>{wb("空账单示例", "Empty invoice example")}</Table.Caption>
			<Table.Header>
				<Table.Row
					><Table.Head scope="col">{wb("账单", "Billing")}</Table.Head><Table.Head scope="col"
						>{wb("金额", "Amount")}</Table.Head
					></Table.Row
				>
			</Table.Header>
			<Table.Body>
				<Table.Row>
					<Table.Cell colspan={2} class="whitespace-normal">
						<Empty.Root class="border-0 p-4">
							<Empty.Header>
								<Empty.Title>{wb("暂无账单", "No invoices yet")}</Empty.Title>
								<Empty.Description
									>{wb(
										"新的账单会显示在这里。",
										"New invoices will appear here.",
									)}</Empty.Description
								>
							</Empty.Header>
						</Empty.Root>
					</Table.Cell>
				</Table.Row>
			</Table.Body>
		</Table.Root>
	</div>
{/snippet}

<ComponentTuner spec={TABLE_SPEC} {canvas}>{@render children()}</ComponentTuner>
