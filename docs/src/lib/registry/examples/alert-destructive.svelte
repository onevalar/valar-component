<script lang="ts">
	import CircleAlertIcon from "@lucide/svelte/icons/circle-alert";
	import * as Alert from "$lib/registry/ui/alert/index.js";

	const defaultCopy = {
		paymentFailed: "Payment failed",
		yourPaymentCouldNotBeProcessed:
			"Your payment could not be processed. Please check your payment method and try again.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Alert.Root variant="destructive" class="max-w-md">
	<CircleAlertIcon />
	<Alert.Title>{copy.paymentFailed}</Alert.Title>
	<Alert.Description>
		{copy.yourPaymentCouldNotBeProcessed}
	</Alert.Description>
</Alert.Root>
