<script lang="ts">
	import CloudIcon from "@tabler/icons-svelte/icons/cloud";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		cloudStorageEmpty: "Cloud Storage Empty",
		uploadFilesToYourCloudStorage: "Upload files to your cloud storage to access them anywhere.",
		uploadFiles: "Upload Files",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Empty.Root class="border border-dashed">
	<Empty.Header>
		<Empty.Media variant="icon">
			<CloudIcon />
		</Empty.Media>
		<Empty.Title>{copy.cloudStorageEmpty}</Empty.Title>
		<Empty.Description>
			{copy.uploadFilesToYourCloudStorage}
		</Empty.Description>
	</Empty.Header>
	<Empty.Content>
		<Button variant="outline" size="sm">{copy.uploadFiles}</Button>
	</Empty.Content>
</Empty.Root>
