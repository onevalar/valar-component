<script lang="ts">
	import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
	import FolderCodeIcon from "@tabler/icons-svelte/icons/folder-code";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		noProjectsYet: "No Projects Yet",
		youHavenTCreatedAnyProjects:
			"You haven't created any projects yet. Get started by creating your first project.",
		createProject: "Create Project",
		importProject: "Import Project",
		learnMore: "Learn More",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Empty.Root>
	<Empty.Header>
		<Empty.Media variant="icon">
			<FolderCodeIcon />
		</Empty.Media>
		<Empty.Title>{copy.noProjectsYet}</Empty.Title>
		<Empty.Description>
			{copy.youHavenTCreatedAnyProjects}
		</Empty.Description>
	</Empty.Header>
	<Empty.Content class="flex-row justify-center gap-2">
		<Button>{copy.createProject}</Button>
		<Button variant="outline">{copy.importProject}</Button>
	</Empty.Content>
	<Button variant="link" href="##" class="text-muted-foreground" size="sm">
		{copy.learnMore}
		<ArrowUpRightIcon />
	</Button>
</Empty.Root>
