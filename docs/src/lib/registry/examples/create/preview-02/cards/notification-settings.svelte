<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";

	const NOTIFICATIONS = [
		{
			id: "transactions",
			get label() {
				return previewCopy("Transaction alerts", "交易提醒");
			},
			get description() {
				return previewCopy("Deposits, withdrawals, and transfers.", "存款、取款和转账。");
			},
			defaultChecked: true,
		},
		{
			id: "security",
			get label() {
				return previewCopy("Security alerts", "安全提醒");
			},
			get description() {
				return previewCopy("Login attempts and account changes.", "登录尝试和账户变更。");
			},
			defaultChecked: true,
		},
		{
			id: "goals",
			get label() {
				return previewCopy("Goal milestones", "目标进度");
			},
			get description() {
				return previewCopy(
					"Updates at 25%, 50%, 75%, and 100%.",
					"进度达到 25%、50%、75% 和 100% 时通知。"
				);
			},
			defaultChecked: false,
		},
		{
			id: "market",
			get label() {
				return previewCopy("Market updates", "市场动态");
			},
			get description() {
				return previewCopy(
					"Daily portfolio summary and price alerts.",
					"每日投资组合摘要和价格提醒。"
				);
			},
			defaultChecked: false,
		},
	];

	let checkedMap = $state<Record<string, boolean>>(
		Object.fromEntries(NOTIFICATIONS.map((n) => [n.id, n.defaultChecked]))
	);

	const allChecked = $derived(NOTIFICATIONS.every((n) => checkedMap[n.id]));
	const someChecked = $derived(NOTIFICATIONS.some((n) => checkedMap[n.id]) && !allChecked);

	function setAll(value: boolean) {
		checkedMap = Object.fromEntries(NOTIFICATIONS.map((n) => [n.id, value]));
	}

	function setOne(id: string, value: boolean) {
		checkedMap = { ...checkedMap, [id]: value };
	}
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Notifications", "通知")}</Card.Title>
		<Card.Description
			>{previewCopy(
				"Choose what you want to be notified about.",
				"选择要接收的通知。"
			)}</Card.Description
		>
	</Card.Header>
	<Card.Content>
		<Field.Group>
			<Field.Field orientation="horizontal">
				<Checkbox
					id="notify-all"
					checked={allChecked}
					indeterminate={someChecked}
					onCheckedChange={(v) => setAll(!!v)}
				/>
				<Field.Content>
					<Field.Label for="notify-all">{previewCopy("Select all", "全选")}</Field.Label>
				</Field.Content>
			</Field.Field>
			{#each NOTIFICATIONS as n (n.id)}
				<Field.Field orientation="horizontal">
					<Checkbox
						id={"notify-" + n.id}
						checked={checkedMap[n.id]}
						onCheckedChange={(v) => setOne(n.id, !!v)}
					/>
					<Field.Content>
						<Field.Label for={"notify-" + n.id}>{n.label}</Field.Label>
						<Field.Description>{n.description}</Field.Description>
					</Field.Content>
				</Field.Field>
			{/each}
		</Field.Group>
	</Card.Content>
	<Card.Footer>
		<Button class="w-full">{previewCopy("Save Preferences", "保存偏好设置")}</Button>
	</Card.Footer>
</Card.Root>
