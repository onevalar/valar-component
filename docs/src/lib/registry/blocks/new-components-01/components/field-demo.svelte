<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	let month = $state<string>();
	let year = $state<string>();
</script>

<div class="w-full max-w-md">
	<form>
		<Field.Group>
			<Field.Set>
				<Field.Legend>{chinese ? "付款方式" : "Payment Method"}</Field.Legend>
				<Field.Description
					>{chinese
						? "所有交易均经过安全加密"
						: "All transactions are secure and encrypted"}</Field.Description
				>
				<Field.Group>
					<Field.Field>
						<Field.Label for="checkout-7j9-card-name-43j"
							>{chinese ? "持卡人姓名" : "Name on Card"}</Field.Label
						>
						<Input id="checkout-7j9-card-name-43j" placeholder="Evil Rabbit" required />
					</Field.Field>
					<Field.Field>
						<Field.Label for="checkout-7j9-card-number-uw1"
							>{chinese ? "卡号" : "Card Number"}</Field.Label
						>
						<Input id="checkout-7j9-card-number-uw1" placeholder="1234 5678 9012 3456" required />
						<Field.Description
							>{chinese ? "输入 16 位卡号" : "Enter your 16-digit card number"}</Field.Description
						>
					</Field.Field>
					<div class="grid grid-cols-3 gap-4">
						<Field.Field>
							<Field.Label for="checkout-exp-month-ts6">{chinese ? "月" : "Month"}</Field.Label>
							<Select.Root type="single" bind:value={month}>
								<Select.Trigger id="checkout-exp-month-ts6">
									<span>
										{month || "MM"}
									</span>
								</Select.Trigger>
								<Select.Content>
									<Select.Item value="01">01</Select.Item>
									<Select.Item value="02">02</Select.Item>
									<Select.Item value="03">03</Select.Item>
									<Select.Item value="04">04</Select.Item>
									<Select.Item value="05">05</Select.Item>
									<Select.Item value="06">06</Select.Item>
									<Select.Item value="07">07</Select.Item>
									<Select.Item value="08">08</Select.Item>
									<Select.Item value="09">09</Select.Item>
									<Select.Item value="10">10</Select.Item>
									<Select.Item value="11">11</Select.Item>
									<Select.Item value="12">12</Select.Item>
								</Select.Content>
							</Select.Root>
						</Field.Field>
						<Field.Field>
							<Field.Label for="checkout-7j9-exp-year-f59">{chinese ? "年" : "Year"}</Field.Label>
							<Select.Root type="single" bind:value={year}>
								<Select.Trigger id="checkout-7j9-exp-year-f59">
									<span>
										{year || "YYYY"}
									</span>
								</Select.Trigger>
								<Select.Content>
									<Select.Item value="2024">2024</Select.Item>
									<Select.Item value="2025">2025</Select.Item>
									<Select.Item value="2026">2026</Select.Item>
									<Select.Item value="2027">2027</Select.Item>
									<Select.Item value="2028">2028</Select.Item>
									<Select.Item value="2029">2029</Select.Item>
								</Select.Content>
							</Select.Root>
						</Field.Field>
						<Field.Field>
							<Field.Label for="checkout-7j9-cvv">{chinese ? "安全码" : "CVV"}</Field.Label>
							<Input id="checkout-7j9-cvv" placeholder="123" required />
						</Field.Field>
					</div>
				</Field.Group>
			</Field.Set>
			<Field.Separator />
			<Field.Set>
				<Field.Legend>{chinese ? "账单地址" : "Billing Address"}</Field.Legend>
				<Field.Description>
					{chinese
						? "与付款方式关联的账单地址"
						: "The billing address associated with your payment method"}
				</Field.Description>
				<Field.Group>
					<Field.Field orientation="horizontal">
						<Checkbox id="checkout-7j9-same-as-shipping-wgm" checked={true} />
						<Field.Label for="checkout-7j9-same-as-shipping-wgm" class="font-normal">
							{chinese ? "与收货地址相同" : "Same as shipping address"}
						</Field.Label>
					</Field.Field>
				</Field.Group>
			</Field.Set>
			<Field.Separator />
			<Field.Set>
				<Field.Group>
					<Field.Field>
						<Field.Label for="checkout-7j9-optional-comments"
							>{chinese ? "备注" : "Comments"}</Field.Label
						>
						<Textarea
							id="checkout-7j9-optional-comments"
							placeholder={chinese ? "填写补充说明" : "Add any additional comments"}
							class="resize-none"
						/>
					</Field.Field>
				</Field.Group>
			</Field.Set>
			<Field.Field orientation="horizontal">
				<Button type="submit">{chinese ? "提交" : "Submit"}</Button>
				<Button variant="outline" type="button">{chinese ? "取消" : "Cancel"}</Button>
			</Field.Field>
		</Field.Group>
	</form>
</div>
