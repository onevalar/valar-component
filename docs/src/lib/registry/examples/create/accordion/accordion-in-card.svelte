<script lang="ts">
	import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
	import * as Accordion from "$lib/registry/ui/accordion/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const items = [
		{
			value: "plans",
			get trigger() {
				return previewCopy("What subscription plans do you offer?", "有哪些订阅套餐？");
			},
			get content() {
				return [
					previewCopy(
						"We offer three subscription tiers: Starter ($9/month), Professional ($29/month), and Enterprise ($99/month). Each plan includes increasing storage limits, API access, priority support, and team collaboration features.",
						"提供 Starter（每月 $9）、Professional（每月 $29）和 Enterprise（每月 $99）三档套餐。套餐逐级提高存储上限，并提供 API 访问、优先支持和团队协作功能。"
					),
				];
			},
			hasButton: true,
		},
		{
			value: "billing",
			get trigger() {
				return previewCopy("How does billing work?", "如何计费？");
			},
			get content() {
				return [
					previewCopy(
						"Billing occurs automatically at the start of each billing cycle. We accept all major credit cards, PayPal, and ACH transfers for enterprise customers.",
						"每个账单周期开始时自动扣费。支持主流信用卡和 PayPal，企业客户还可以使用 ACH 转账。"
					),
					previewCopy(
						"You'll receive an invoice via email after each payment. You can update your payment method or billing information anytime in your account settings. Failed payments will trigger automated retry attempts and email notifications.",
						"每次付款后，你会通过邮件收到发票。随时可在账户设置中更改付款方式和账单信息。付款失败时，系统会自动重试并发送邮件提醒。"
					),
				];
			},
		},
		{
			value: "upgrade",
			get trigger() {
				return previewCopy("Can I upgrade or downgrade my plan?", "可以升级或降级套餐吗？");
			},
			get content() {
				return [
					previewCopy(
						"Yes, you can change your plan at any time. When upgrading, you'll be charged a prorated amount for the remainder of your billing cycle and immediately gain access to new features.",
						"可以随时更换套餐。升级时，按当前周期剩余时间补缴差额，新功能立即生效。"
					),
					previewCopy(
						"When downgrading, the change takes effect at the end of your current billing period, and you'll retain access to premium features until then. No refunds are provided for downgrades.",
						"降级在当前账单周期结束时生效，此前仍可使用高级功能。降级不予退款。"
					),
				];
			},
		},
		{
			value: "cancel",
			get trigger() {
				return previewCopy("How do I cancel my subscription?", "如何取消订阅？");
			},
			get content() {
				return [
					previewCopy(
						"You can cancel your subscription anytime from your account settings. There are no cancellation fees or penalties. Your access will continue until the end of your current billing period.",
						"可以随时在账户设置中取消订阅，不收取手续费或违约金。当前账单周期结束前仍可使用。"
					),
					previewCopy(
						"After cancellation, your data is retained for 30 days in case you want to reactivate. You can export all your data before or after canceling. We'd love to hear your feedback about why you're leaving.",
						"取消后会保留数据 30 天，方便重新激活。取消前后均可导出全部数据。我们也欢迎你反馈取消订阅的原因。"
					),
				];
			},
		},
		{
			value: "refund",
			get trigger() {
				return previewCopy("What is your refund policy?", "退款政策是什么？");
			},
			get content() {
				return [
					previewCopy(
						"We offer a 30-day money-back guarantee for new subscriptions. If you're not satisfied within the first 30 days, contact our support team for a full refund.",
						"新订阅享有 30 天退款保证。若在前 30 天内不满意，可联系支持团队申请全额退款。"
					),
					previewCopy(
						"After 30 days, we don't provide refunds for partial billing periods, but you can cancel anytime to avoid future charges. Enterprise customers have custom refund terms outlined in their contracts.",
						"30 天后不退还未满周期的费用，但可随时取消以免产生后续费用。企业客户以合同中的专属退款条款为准。"
					),
				];
			},
		},
	];
</script>

<Example title="In Card">
	<Card.Root class="mx-auto w-full max-w-lg gap-4">
		<Card.Header>
			<Card.Title>{previewCopy("Subscription & Billing", "订阅与账单")}</Card.Title>
			<Card.Description
				>{previewCopy(
					"Common questions about your account, plans, and payments",
					"有关账户、套餐和付款的常见问题"
				)}</Card.Description
			>
		</Card.Header>
		<Card.Content>
			<Accordion.Root type="multiple" value={["plans"]}>
				{#each items as item (item.value)}
					<Accordion.Item value={item.value}>
						<Accordion.Trigger>{item.trigger}</Accordion.Trigger>
						<Accordion.Content>
							{#each item.content as paragraph, i (i)}
								<p>{paragraph}</p>
							{/each}
							{#if item.hasButton}
								<p>
									<a href="#/">{previewCopy("Annual billing is available", "支持按年付费")}</a>
									{previewCopy(
										"with a 20% discount. All plans include a 14-day free trial with no credit card required.",
										"，年付可享八折优惠。所有套餐均提供 14 天免费试用，无需信用卡。"
									)}
								</p>
								<Button size="sm">
									{previewCopy("View plans", "查看套餐")}
									<ArrowUpRightIcon />
								</Button>
							{/if}
						</Accordion.Content>
					</Accordion.Item>
				{/each}
			</Accordion.Root>
		</Card.Content>
	</Card.Root>
</Example>
