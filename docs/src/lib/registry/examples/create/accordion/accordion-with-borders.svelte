<script lang="ts">
	import * as Accordion from "$lib/registry/ui/accordion/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const items = [
		{
			value: "billing",
			get trigger() {
				return previewCopy("How does billing work?", "如何计费？");
			},
			get content() {
				return previewCopy(
					"We offer monthly and annual subscription plans. Billing is charged at the beginning of each cycle, and you can cancel anytime. All plans include automatic backups, 24/7 support, and unlimited team members. There are no hidden fees or setup costs.",
					"支持月付和年付，每个周期开始时扣费，可随时取消。所有套餐都包含自动备份、全天候支持和不限人数的团队，无隐藏费用或设置费。"
				);
			},
		},
		{
			value: "security",
			get trigger() {
				return previewCopy("Is my data secure?", "我的数据安全吗？");
			},
			get content() {
				return previewCopy(
					"Yes. We use end-to-end encryption, SOC 2 Type II compliance, and regular third-party security audits. All data is encrypted at rest and in transit using industry-standard protocols. We also offer optional two-factor authentication and single sign-on for enterprise customers.",
					"我们使用端到端加密，符合 SOC 2 Type II 要求，并定期接受第三方安全审计。数据存储与传输均采用行业标准加密协议，企业客户还可启用双重身份验证和单点登录。"
				);
			},
		},
		{
			value: "integration",
			get trigger() {
				return previewCopy("What integrations do you support?", "支持哪些集成？");
			},
			get content() {
				return [
					previewCopy(
						"We integrate with 500+ popular tools including Slack, Zapier, Salesforce, HubSpot, and more. You can also build custom integrations using our REST API and webhooks. ",
						"支持 Slack、Zapier、Salesforce、HubSpot 等 500 多款工具。也可以使用 REST API 和 webhook 开发自定义集成。"
					),
					previewCopy(
						"Our API documentation includes code examples in 10+ programming languages.",
						"API 文档包含 10 多种编程语言的代码示例。"
					),
				];
			},
		},
	];
</script>

<Example title="With Borders">
	<Accordion.Root type="single" class="mx-auto flex max-w-lg flex-col style-valar:gap-2">
		{#each items as item (item.value)}
			<Accordion.Item value={item.value} class="style-valar:rounded-lg style-valar:border">
				<Accordion.Trigger class="font-medium style-valar:px-2.5 style-valar:text-sm">
					{item.trigger}
				</Accordion.Trigger>
				<Accordion.Content class="text-muted-foreground style-valar:px-2.5 style-valar:text-sm">
					{#if Array.isArray(item.content)}
						{#each item.content as paragraph, i (i)}
							<p>{paragraph}</p>
						{/each}
					{:else}
						{item.content}
					{/if}
				</Accordion.Content>
			</Accordion.Item>
		{/each}
	</Accordion.Root>
</Example>
