<script lang="ts">
	import IconGitBranch from "@tabler/icons-svelte/icons/git-branch";
	import IconGitFork from "@tabler/icons-svelte/icons/git-fork";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { branch = "New Branch", fork = "Fork" } = $props();
</script>

<div class="flex gap-2">
	<Button variant="outline">
		<IconGitBranch data-icon="inline-start" />
		{branch}
	</Button>
	<Button variant="outline">
		{fork}
		<IconGitFork data-icon="inline-end" />
	</Button>
</div>
