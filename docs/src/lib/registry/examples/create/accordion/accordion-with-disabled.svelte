<script lang="ts">
	import * as Accordion from "$lib/registry/ui/accordion/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const items = [
		{
			value: "item-1",
			get trigger() {
				return previewCopy("Can I access my account history?", "可以查看账户历史记录吗？");
			},
			get content() {
				return previewCopy(
					"Yes, you can view your complete account history including all transactions, plan changes, and support tickets in the Account History section of your dashboard.",
					"可以。在仪表盘的「账户历史」中可查看所有交易、套餐变更和支持工单。"
				);
			},
			disabled: false,
		},
		{
			value: "item-2",
			get trigger() {
				return previewCopy("Premium feature information", "高级功能说明");
			},
			get content() {
				return previewCopy(
					"This section contains information about premium features. Upgrade your plan to access this content.",
					"此处介绍高级功能。请升级套餐以查看内容。"
				);
			},
			disabled: true,
		},
		{
			value: "item-3",
			get trigger() {
				return previewCopy("How do I update my email address?", "如何修改邮箱？");
			},
			get content() {
				return previewCopy(
					"You can update your email address in your account settings. You'll receive a verification email at your new address to confirm the change.",
					"在账户设置中修改邮箱后，请查收新邮箱中的验证邮件，确认变更。"
				);
			},
			disabled: false,
		},
	];
</script>

<Example title="With Disabled">
	<Accordion.Root
		type="single"
		class="mx-auto max-w-lg overflow-hidden border style-valar:rounded-lg"
	>
		{#each items as item (item.value)}
			<Accordion.Item
				value={item.value}
				disabled={item.disabled}
				class="p-1 data-[state=open]:bg-muted/50"
			>
				<Accordion.Trigger class="style-valar:px-2.5">
					{item.trigger}
				</Accordion.Trigger>
				<Accordion.Content class="style-valar:px-2.5">
					{item.content}
				</Accordion.Content>
			</Accordion.Item>
		{/each}
	</Accordion.Root>
</Example>
