<script lang="ts">
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import GitBranchIcon from "@lucide/svelte/icons/git-branch";
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as Marker from "$lib/registry/ui/marker/index.js";

	let {
		reviewed8RelatedFiles = "Reviewed 8 related files",
		openedImplementationNotes = "Opened implementation notes",
		switchedToReleaseCandidate = "Switched to release-candidate",
	} = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-3 py-12">
	<Marker.Root variant="border">
		<Marker.Icon>
			<GitBranchIcon />
		</Marker.Icon>
		<Marker.Content>{switchedToReleaseCandidate}</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="border">
		<Marker.Icon>
			<SearchIcon />
		</Marker.Icon>
		<Marker.Content>{reviewed8RelatedFiles}</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="border">
		<Marker.Icon>
			<FileTextIcon />
		</Marker.Icon>
		<Marker.Content>{openedImplementationNotes}</Marker.Content>
	</Marker.Root>
</div>
