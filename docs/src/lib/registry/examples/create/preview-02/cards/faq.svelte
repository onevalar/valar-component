<script lang="ts">
	import * as Accordion from "$lib/registry/ui/accordion/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const GENERAL_QUESTIONS = [
		{
			get q() {
				return previewCopy(
					"How secure is my financial data with Ledger?",
					"Ledger 如何保障我的财务数据安全？"
				);
			},
			get a() {
				return previewCopy(
					"We use bank-level AES-256 encryption, SOC 2 Type II certified infrastructure, and never store your credentials. All connections use read-only access tokens. We are a SEC registered investment advisor.",
					"我们使用银行级 AES-256 加密和通过 SOC 2 Type II 认证的基础设施，不存储你的登录凭据。所有连接均使用只读令牌。我们是 SEC 注册投资顾问。"
				);
			},
		},
		{
			get q() {
				return previewCopy(
					"How do I connect my bank or investment accounts?",
					"如何关联银行或投资账户？"
				);
			},
			get a() {
				return previewCopy(
					"Go to Settings > Linked Accounts and search for your institution. We support over 12,000 banks and brokerages via Plaid and MX.",
					"在「设置 → 已关联账户」中搜索你的金融机构。通过 Plaid 和 MX，我们支持超过 12,000 家银行和券商。"
				);
			},
		},
		{
			get q() {
				return previewCopy("Can I export my data for tax purposes?", "可以导出数据用于报税吗？");
			},
			get a() {
				return previewCopy(
					"Yes. Navigate to Reports > Tax Export to download a CSV or PDF summary of your transactions, dividends, and capital gains for any tax year.",
					"可以。前往「报告 → 税务导出」，即可下载任一纳税年度的交易、股息和资本收益摘要，支持 CSV 或 PDF。"
				);
			},
		},
	];

	const BILLING_QUESTIONS = [
		{
			get q() {
				return previewCopy(
					"What is the difference between Basic and Pro pricing tiers?",
					"Basic 和 Pro 套餐有什么区别？"
				);
			},
			get a() {
				return previewCopy(
					"Basic includes budgeting, goal tracking, and up to 3 linked accounts. Pro adds unlimited accounts, dividend tracking, portfolio analysis, and priority support.",
					"Basic 支持预算管理、目标跟踪和最多 3 个关联账户。Pro 不限账户数量，另提供股息跟踪、投资组合分析和优先支持。"
				);
			},
		},
		{
			get q() {
				return previewCopy("How do I cancel my subscription?", "如何取消订阅？");
			},
			get a() {
				return previewCopy(
					"Go to Settings > Billing > Manage Plan and click Cancel. Your access continues until the end of your current billing period.",
					"前往「设置 → 账单 → 管理套餐」，点击「取消」。当前账单周期结束前仍可使用。"
				);
			},
		},
		{
			get q() {
				return previewCopy("Do you offer a free trial?", "可以免费试用吗？");
			},
			get a() {
				return previewCopy(
					"Yes. All new accounts start with a 14-day Pro trial. No credit card required.",
					"可以。所有新账户均可免费试用 Pro 14 天，无需信用卡。"
				);
			},
		},
	];

	const GOALS_QUESTIONS = [
		{
			get q() {
				return previewCopy("How do I set up a custom financial goal?", "如何设置自己的理财目标？");
			},
			get a() {
				return previewCopy(
					"Click New Goal from the Savings Targets card. Choose a category, set a target amount and date, and we'll calculate the monthly contribution needed.",
					"在「储蓄目标」卡片上点击「新建目标」。选择类别，设置目标金额和日期，即可算出每月需存入的金额。"
				);
			},
		},
		{
			get q() {
				return previewCopy("Can I track multiple goals at once?", "可以同时跟踪多个目标吗？");
			},
			get a() {
				return previewCopy(
					"Yes. Pro accounts can track unlimited goals. Basic accounts support up to 3 active goals.",
					"可以。Pro 不限目标数量，Basic 最多支持 3 个进行中的目标。"
				);
			},
		},
		{
			get q() {
				return previewCopy(
					"How are monthly contributions calculated?",
					"每月需存入的金额是如何计算的？"
				);
			},
			get a() {
				return previewCopy(
					"We divide the remaining amount by the number of months until your target date, adjusted for your current savings rate and any auto-transfer schedules.",
					"我们将剩余金额除以目标日期前的剩余月数，再根据当前储蓄速度和自动转账计划进行调整。"
				);
			},
		},
	];
</script>

<Card.Root>
	<Card.Content>
		<Tabs.Root value="general">
			<Tabs.List class="w-full">
				<Tabs.Trigger value="general" class="flex-1">{previewCopy("General", "常规")}</Tabs.Trigger>
				<Tabs.Trigger value="billing" class="flex-1">{previewCopy("Billing", "账单")}</Tabs.Trigger>
				<Tabs.Trigger value="goals" class="flex-1">{previewCopy("Goals", "目标")}</Tabs.Trigger>
			</Tabs.List>
			<Tabs.Content value="general">
				<Accordion.Root type="single" value="0" class="w-full">
					{#each GENERAL_QUESTIONS as item, index (index)}
						<Accordion.Item value={String(index)}>
							<Accordion.Trigger>{item.q}</Accordion.Trigger>
							<Accordion.Content>{item.a}</Accordion.Content>
						</Accordion.Item>
					{/each}
				</Accordion.Root>
			</Tabs.Content>
			<Tabs.Content value="billing">
				<Accordion.Root type="single" value="0" class="w-full">
					{#each BILLING_QUESTIONS as item, index (index)}
						<Accordion.Item value={String(index)}>
							<Accordion.Trigger>{item.q}</Accordion.Trigger>
							<Accordion.Content>{item.a}</Accordion.Content>
						</Accordion.Item>
					{/each}
				</Accordion.Root>
			</Tabs.Content>
			<Tabs.Content value="goals">
				<Accordion.Root type="single" value="0" class="w-full">
					{#each GOALS_QUESTIONS as item, index (index)}
						<Accordion.Item value={String(index)}>
							<Accordion.Trigger>{item.q}</Accordion.Trigger>
							<Accordion.Content>{item.a}</Accordion.Content>
						</Accordion.Item>
					{/each}
				</Accordion.Root>
			</Tabs.Content>
		</Tabs.Root>
	</Card.Content>
	<Card.Footer>
		<Button variant="outline" class="w-full">{previewCopy("Contact Support", "联系支持")}</Button>
		<Button variant="link" class="w-full">{previewCopy("Learn More", "了解更多")}</Button>
	</Card.Footer>
</Card.Root>
