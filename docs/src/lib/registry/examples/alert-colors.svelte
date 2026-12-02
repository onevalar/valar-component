<script lang="ts">
	import TriangleAlertIcon from "@lucide/svelte/icons/triangle-alert";
	import * as Alert from "$lib/registry/ui/alert/index.js";

	const defaultCopy = {
		yourSubscriptionWillExpireIn3: "Your subscription will expire in 3 days.",
		renewNowToAvoidServiceInterruption:
			"Renew now to avoid service interruption or upgrade to a paid plan to continue using the service.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Alert.Root class="max-w-md border-chart-2/40 bg-chart-2/10 text-chart-2">
	<TriangleAlertIcon />
	<Alert.Title>{copy.yourSubscriptionWillExpireIn3}</Alert.Title>
	<Alert.Description>
		{copy.renewNowToAvoidServiceInterruption}
	</Alert.Description>
</Alert.Root>
