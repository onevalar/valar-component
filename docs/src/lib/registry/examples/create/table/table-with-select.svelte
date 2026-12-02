<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";
	import * as Table from "$lib/registry/ui/table/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const people = [
		{ value: "sarah", label: "Sarah Chen" },
		{ value: "marcus", label: "Marc Rodriguez" },
		{ value: "emily", label: "Emily Watson" },
		{ value: "david", label: "David Kim" },
	];

	const tasks = [
		{
			get task() {
				return previewCopy("Design homepage", "设计首页");
			},
			assignee: "sarah",
			get status() {
				return previewCopy("In Progress", "进行中");
			},
		},
		{
			get task() {
				return previewCopy("Implement API", "实现 API");
			},
			assignee: "marcus",
			get status() {
				return previewCopy("Pending", "待处理");
			},
		},
		{
			get task() {
				return previewCopy("Write tests", "编写测试");
			},
			assignee: "emily",
			get status() {
				return previewCopy("Not Started", "未开始");
			},
		},
	];
</script>

<Example title="With Select">
	<Table.Root>
		<Table.Header>
			<Table.Row>
				<Table.Head>{previewCopy("Task", "任务")}</Table.Head>
				<Table.Head>{previewCopy("Assignee", "负责人")}</Table.Head>
				<Table.Head>{previewCopy("Status", "状态")}</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each tasks as item (item)}
				{@const assigneePerson = people.find((person) => person.value === item.assignee)}
				{@const assigneeLabel = assigneePerson?.label ?? ""}
				<Table.Row>
					<Table.Cell class="font-medium">{item.task}</Table.Cell>
					<Table.Cell>
						<Select.Root type="single" value={item.assignee}>
							<Select.Trigger class="w-40" size="sm">
								{assigneeLabel}
							</Select.Trigger>
							<Select.Content>
								<Select.Group>
									{#each people as person (person.value)}
										<Select.Item value={person.value}>{person.label}</Select.Item>
									{/each}
								</Select.Group>
							</Select.Content>
						</Select.Root>
					</Table.Cell>
					<Table.Cell>{item.status}</Table.Cell>
				</Table.Row>
			{/each}
		</Table.Body>
	</Table.Root>
</Example>
