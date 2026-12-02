<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	const severities = [
		{
			value: "critical",
			get label() {
				return previewCopy("Critical", "严重");
			},
		},
		{
			value: "high",
			get label() {
				return previewCopy("High", "高");
			},
		},
		{
			value: "medium",
			get label() {
				return previewCopy("Medium", "中");
			},
		},
		{
			value: "low",
			get label() {
				return previewCopy("Low", "低");
			},
		},
	];

	const components = [
		{
			value: "dashboard",
			get label() {
				return previewCopy("Dashboard", "仪表盘");
			},
		},
		{
			value: "auth",
			get label() {
				return previewCopy("Auth", "身份验证");
			},
		},
		{ value: "api", label: "API" },
		{
			value: "billing",
			get label() {
				return previewCopy("Billing", "账单");
			},
		},
	];

	let severity = $state(severities[2].value);
	let component = $state(components[0].value);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Report Bug", "报告问题")}</Card.Title>
		<Card.Description
			>{previewCopy("Help us fix issues faster.", "帮助我们更快修复问题。")}</Card.Description
		>
	</Card.Header>
	<Card.Content>
		<Field.Group>
			<Field.Field>
				<Field.Label for="bug-title">{previewCopy("Title", "标题")}</Field.Label>
				<Input
					id="bug-title"
					placeholder={previewCopy("Brief description of the issue", "简述问题")}
				/>
			</Field.Field>
			<div class="grid grid-cols-2 gap-3">
				<Field.Field>
					<Field.Label for="bug-severity">{previewCopy("Severity", "严重程度")}</Field.Label>
					<Select.Root type="single" bind:value={severity}>
						<Select.Trigger id="bug-severity" class="w-full">
							{severities.find((s) => s.value === severity)?.label ??
								previewCopy("Select Severity", "选择严重程度")}
						</Select.Trigger>
						<Select.Content>
							{#each severities as severity (severity.value)}
								<Select.Item value={severity.value}>{severity.label}</Select.Item>
							{/each}
						</Select.Content>
					</Select.Root>
				</Field.Field>
				<Field.Field>
					<Field.Label for="bug-component">{previewCopy("Component", "组件")}</Field.Label>
					<Select.Root type="single" bind:value={component}>
						<Select.Trigger id="bug-component" class="w-full">
							{components.find((c) => c.value === component)?.label ??
								previewCopy("Select Component", "选择组件")}
						</Select.Trigger>
						<Select.Content>
							{#each components as component (component.value)}
								<Select.Item value={component.value}>{component.label}</Select.Item>
							{/each}
						</Select.Content>
					</Select.Root>
				</Field.Field>
			</div>
			<Field.Field>
				<Field.Label for="bug-steps">{previewCopy("Steps to reproduce", "复现步骤")}</Field.Label>
				<Textarea
					id="bug-steps"
					placeholder={previewCopy(
						"1. Go to 2. Click on 3. Observe...",
						"1. 前往… 2. 点击… 3. 观察…"
					)}
					class="min-h-24 resize-none"
				/>
			</Field.Field>
		</Field.Group>
	</Card.Content>
	<Card.Footer>
		<Field.Field orientation="horizontal" class="justify-end">
			<Button variant="outline">{previewCopy("Attach File", "添加附件")}</Button>
			<Button>{previewCopy("Submit Bug", "提交问题")}</Button>
		</Field.Field>
	</Card.Footer>
</Card.Root>
