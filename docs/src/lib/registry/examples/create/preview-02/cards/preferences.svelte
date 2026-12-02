<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	const CURRENCIES = [
		{
			get label() {
				return previewCopy("USD — United States Dollar", "USD — 美元");
			},
			value: "usd",
		},
		{
			get label() {
				return previewCopy("EUR — Euro", "EUR — 欧元");
			},
			value: "eur",
		},
		{
			get label() {
				return previewCopy("GBP — British Pound", "GBP — 英镑");
			},
			value: "gbp",
		},
		{
			get label() {
				return previewCopy("JPY — Japanese Yen", "JPY — 日元");
			},
			value: "jpy",
		},
	] as const;

	let currency = $state<string>("usd");
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Preferences", "偏好设置")}</Card.Title>
		<Card.Description
			>{previewCopy(
				"Manage your account settings and notifications.",
				"管理账户设置和通知。"
			)}</Card.Description
		>
		<Card.Action>
			<Button
				aria-label={previewCopy("Close", "关闭")}
				variant="ghost"
				size="icon-sm"
				class="bg-muted"
			>
				<IconPlaceholder
					lucide="XIcon"
					tabler="IconX"
					hugeicons="Cancel01Icon"
					phosphor="XIcon"
					remixicon="RiCloseLine"
				/>
			</Button>
		</Card.Action>
	</Card.Header>
	<Card.Content>
		<Field.Group>
			<Field.Field>
				<Field.Label for="default-currency"
					>{previewCopy("Default Currency", "默认货币")}</Field.Label
				>
				<Select.Root type="single" bind:value={currency}>
					<Select.Trigger id="default-currency" class="w-full">
						{CURRENCIES.find((c) => c.value === currency)?.label}
					</Select.Trigger>
					<Select.Content>
						<Select.Group>
							{#each CURRENCIES as item (item.value)}
								<Select.Item value={item.value}>{item.label}</Select.Item>
							{/each}
						</Select.Group>
					</Select.Content>
				</Select.Root>
			</Field.Field>
			<Field.Separator class="-my-4" />
			<Field.Field orientation="horizontal">
				<Field.Content>
					<Field.Label for="public-statistics"
						>{previewCopy("Public Statistics", "公开统计数据")}</Field.Label
					>
					<Field.Description>
						{previewCopy(
							"Allow others to see your total stream count and listening activity",
							"允许他人查看总播放量和收听动态"
						)}
					</Field.Description>
				</Field.Content>
				<Switch id="public-statistics" checked={true} />
			</Field.Field>
			<Field.Separator class="-my-4" />
			<Field.Field orientation="horizontal">
				<Field.Content>
					<Field.Label for="email-notifications"
						>{previewCopy("Email Notifications", "邮件通知")}</Field.Label
					>
					<Field.Description
						>{previewCopy(
							"Monthly royalty reports and distribution updates",
							"每月版税报告和发行动态"
						)}</Field.Description
					>
				</Field.Content>
				<Switch id="email-notifications" checked={true} />
			</Field.Field>
		</Field.Group>
	</Card.Content>
	<Card.Footer>
		<Button variant="outline">{previewCopy("Reset", "重置")}</Button>
		<Button class="ml-auto">{previewCopy("Save Preferences", "保存偏好设置")}</Button>
	</Card.Footer>
</Card.Root>
