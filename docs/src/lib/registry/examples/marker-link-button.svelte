<script lang="ts">
	import GitBranchIcon from "@lucide/svelte/icons/git-branch";
	import RotateCcwIcon from "@lucide/svelte/icons/rotate-ccw";
	import { toast } from "svelte-sonner";
	import * as Marker from "$lib/registry/ui/marker/index.js";

	let {
		revertThisChange = "Revert this change",
		viewThePullRequest = "View the pull request",
		youClickedTheRevertButton = "You clicked the revert button",
	} = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-8 py-12">
	<Marker.Root>
		{#snippet child({ props })}
			<a href="#links-and-buttons" {...props}>
				<Marker.Icon>
					<GitBranchIcon />
				</Marker.Icon>
				<Marker.Content>{viewThePullRequest}</Marker.Content>
			</a>
		{/snippet}
	</Marker.Root>
	<Marker.Root class="transition-colors hover:text-foreground">
		{#snippet child({ props })}
			<button {...props} type="button" onclick={() => toast(youClickedTheRevertButton)}>
				<Marker.Icon>
					<RotateCcwIcon />
				</Marker.Icon>
				<Marker.Content>{revertThisChange}</Marker.Content>
			</button>
		{/snippet}
	</Marker.Root>
</div>
