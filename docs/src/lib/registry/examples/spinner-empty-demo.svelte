<script lang="ts">
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let {
		processingYourRequest = "Processing your request",
		pleaseWaitWhileWeProcess = "Please wait while we process your request. Do not refresh the page.",
		cancel = "Cancel",
		loadingLabel = "Loading",
	} = $props();
</script>

<Empty.Root class="w-full">
	<Empty.Header>
		<Empty.Media variant="icon">
			<Spinner aria-label={loadingLabel} />
		</Empty.Media>
		<Empty.Title>{processingYourRequest}</Empty.Title>
		<Empty.Description>
			{pleaseWaitWhileWeProcess}
		</Empty.Description>
	</Empty.Header>
	<Empty.Content>
		<Button variant="outline" size="sm">{cancel}</Button>
	</Empty.Content>
</Empty.Root>
