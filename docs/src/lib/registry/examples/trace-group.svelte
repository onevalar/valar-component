<script lang="ts">
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import SearchIcon from "@lucide/svelte/icons/search";
	import TerminalIcon from "@lucide/svelte/icons/terminal";
	import * as Trace from "$lib/registry/ui/trace/index.js";

	let {
		searchedForMinimumreleaseage = "Searched for minimumReleaseAge",
		readPnpmWorkspaceYaml = "Read pnpm-workspace.yaml",
		ranPnpmInstall = "Ran pnpm install",
	} = $props();
</script>

<Trace.Root class="max-w-sm">
	<Trace.Line>
		<Trace.Icon>
			<SearchIcon />
		</Trace.Icon>
		<Trace.Title>{searchedForMinimumreleaseage}</Trace.Title>
	</Trace.Line>
	<Trace.Line>
		<Trace.Icon>
			<FileTextIcon />
		</Trace.Icon>
		<Trace.Title>{readPnpmWorkspaceYaml}</Trace.Title>
	</Trace.Line>
	<Trace.Line>
		<Trace.Icon>
			<TerminalIcon />
		</Trace.Icon>
		<Trace.Title>{ranPnpmInstall}</Trace.Title>
	</Trace.Line>
</Trace.Root>
