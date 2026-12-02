<script lang="ts">
	import GitBranchIcon from "@lucide/svelte/icons/git-branch";
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let {
		thinking = "Thinking...",
		explored4Files = "Explored 4 files",
		conversationCompacted = "Conversation compacted",
		switchedToANewBranch = "Switched to a new branch",
	} = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-8 py-12">
	<Marker.Root>
		<Marker.Icon>
			<GitBranchIcon />
		</Marker.Icon>
		<Marker.Content>{switchedToANewBranch}</Marker.Content>
	</Marker.Root>
	<Marker.Root role="status">
		<Marker.Icon>
			<Spinner aria-hidden="true" aria-label={null} />
		</Marker.Icon>
		<Marker.Content class="shimmer">{thinking}</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="separator">
		<Marker.Content>{conversationCompacted}</Marker.Content>
	</Marker.Root>
	<Marker.Root>
		<Marker.Icon>
			<SearchIcon />
		</Marker.Icon>
		<Marker.Content>{explored4Files}</Marker.Content>
	</Marker.Root>
</div>
