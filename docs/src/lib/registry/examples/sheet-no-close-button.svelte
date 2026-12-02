<script lang="ts">
	import * as Sheet from "$lib/registry/ui/sheet/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	let {
		openSheet = "Open Sheet",
		noCloseButton = "No Close Button",
		thisSheetDoesntHaveA = "This sheet doesn't have a close button in the top-right corner. Click outside to close.",
	} = $props();
</script>

<Sheet.Root>
	<Sheet.Trigger class={buttonVariants({ variant: "outline" })}>{openSheet}</Sheet.Trigger>
	<Sheet.Content showCloseButton={false}>
		<Sheet.Header>
			<Sheet.Title>{noCloseButton}</Sheet.Title>
			<Sheet.Description>
				{thisSheetDoesntHaveA}
			</Sheet.Description>
		</Sheet.Header>
	</Sheet.Content>
</Sheet.Root>
