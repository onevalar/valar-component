<script lang="ts">
	import * as Table from "$lib/registry/ui/table/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Badges">
	<Table.Root>
		<Table.Header>
			<Table.Row>
				<Table.Head>{previewCopy("Task", "任务")}</Table.Head>
				<Table.Head>{previewCopy("Status", "状态")}</Table.Head>
				<Table.Head class="text-right">{previewCopy("Priority", "优先级")}</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			<Table.Row>
				<Table.Cell class="font-medium">{previewCopy("Design homepage", "设计首页")}</Table.Cell>
				<Table.Cell>
					<span
						class="inline-flex items-center rounded-full bg-chart-2/10 px-2 py-1 text-xs font-medium text-chart-2"
					>
						{previewCopy("Completed", "已完成")}
					</span>
				</Table.Cell>
				<Table.Cell class="text-right">
					<span
						class="inline-flex items-center rounded-full bg-primary px-2 py-1 text-xs font-medium text-primary-foreground"
					>
						{previewCopy("High", "高")}
					</span>
				</Table.Cell>
			</Table.Row>
			<Table.Row>
				<Table.Cell class="font-medium">{previewCopy("Implement API", "实现 API")}</Table.Cell>
				<Table.Cell>
					<span
						class="inline-flex items-center rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
					>
						{previewCopy("In Progress", "进行中")}
					</span>
				</Table.Cell>
				<Table.Cell class="text-right">
					<span
						class="inline-flex items-center rounded-full bg-muted px-2 py-1 text-xs font-medium text-muted-foreground"
					>
						{previewCopy("Medium", "中")}
					</span>
				</Table.Cell>
			</Table.Row>
			<Table.Row>
				<Table.Cell class="font-medium">{previewCopy("Write tests", "编写测试")}</Table.Cell>
				<Table.Cell>
					<span
						class="inline-flex items-center rounded-full bg-muted px-2 py-1 text-xs font-medium text-muted-foreground"
					>
						{previewCopy("Pending", "待处理")}
					</span>
				</Table.Cell>
				<Table.Cell class="text-right">
					<span
						class="inline-flex items-center rounded-full bg-muted px-2 py-1 text-xs font-medium text-muted-foreground"
					>
						{previewCopy("Low", "低")}
					</span>
				</Table.Cell>
			</Table.Row>
		</Table.Body>
	</Table.Root>
</Example>
