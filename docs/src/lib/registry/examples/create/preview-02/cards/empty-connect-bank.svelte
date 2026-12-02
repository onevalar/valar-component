<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
</script>

<Card.Root>
	<Card.Content>
		<Empty.Root class="p-4">
			<Empty.Media variant="icon">
				<IconPlaceholder
					lucide="CreditCardIcon"
					tabler="IconCreditCard"
					hugeicons="CreditCardIcon"
					phosphor="CreditCardIcon"
					remixicon="RiBankCardLine"
				/>
			</Empty.Media>
			<Empty.Header>
				<Empty.Title>{previewCopy("Connect Bank", "关联银行账户")}</Empty.Title>
				<Empty.Description>
					{previewCopy(
						"Link your payout method to receive monthly royalty distributions automatically.",
						"关联收款方式，每月自动接收版税。"
					)}
				</Empty.Description>
			</Empty.Header>
			<Empty.Content>
				<Button>{previewCopy("Set Up Payouts", "设置收款方式")}</Button>
			</Empty.Content>
		</Empty.Root>
	</Card.Content>
</Card.Root>
