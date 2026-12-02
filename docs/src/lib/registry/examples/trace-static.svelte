<script lang="ts">
	import GitBranchIcon from "@lucide/svelte/icons/git-branch";
	import * as Trace from "$lib/registry/ui/trace/index.js";

	let { createdBranchFixFrozenLockfile = "Created branch fix/frozen-lockfile" } = $props();
</script>

<Trace.Root class="max-w-sm">
	<Trace.Line>
		<Trace.Icon>
			<GitBranchIcon />
		</Trace.Icon>
		<Trace.Title>{createdBranchFixFrozenLockfile}</Trace.Title>
	</Trace.Line>
</Trace.Root>
