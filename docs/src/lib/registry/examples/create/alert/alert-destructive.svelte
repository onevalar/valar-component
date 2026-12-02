<script lang="ts">
	import * as Alert from "$lib/registry/ui/alert/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title={previewCopy("Destructive", "危险操作")}>
	<div class="mx-auto flex w-full max-w-lg flex-col gap-4">
		<Alert.Root variant="destructive">
			<IconPlaceholder
				lucide="CircleAlertIcon"
				tabler="IconExclamationCircle"
				hugeicons="AlertCircleIcon"
				phosphor="WarningCircleIcon"
				remixicon="RiErrorWarningLine"
			/>
			<Alert.Title>{previewCopy("Something went wrong!", "出了点问题！")}</Alert.Title>
			<Alert.Description
				>{previewCopy(
					"Your session has expired. Please log in again.",
					"会话已过期，请重新登录。"
				)}</Alert.Description
			>
		</Alert.Root>
		<Alert.Root variant="destructive">
			<IconPlaceholder
				lucide="CircleAlertIcon"
				tabler="IconExclamationCircle"
				hugeicons="AlertCircleIcon"
				phosphor="WarningCircleIcon"
				remixicon="RiErrorWarningLine"
			/>
			<Alert.Title>{previewCopy("Unable to process your payment.", "无法处理付款。")}</Alert.Title>
			<Alert.Description>
				<p>
					{previewCopy("Please verify your", "请核对你的")}
					<a href="#/">{previewCopy("billing information", "账单信息")}</a>
					{previewCopy("and try again.", "后重试。")}
				</p>
				<ul class="list-inside list-disc">
					<li>{previewCopy("Check your card details", "核对银行卡信息")}</li>
					<li>{previewCopy("Ensure sufficient funds", "确认余额充足")}</li>
					<li>{previewCopy("Verify billing address", "核对账单地址")}</li>
				</ul>
			</Alert.Description>
		</Alert.Root>
	</div>
</Example>
