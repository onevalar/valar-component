<script lang="ts">
	import TerminalIcon from "@lucide/svelte/icons/terminal";
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";

	let {
		ranGitStatusShort = "Ran git status --short",
		failedToRunPnpmDev = "Failed to run pnpm dev",
		deniedRmRfDist = "Denied rm -rf dist",
		runningPnpmTest = "Running pnpm test",
	} = $props();

	const status = ` M app/api/chat/route.ts
 M components/chat.tsx`;
</script>

<Trace.Root class="max-w-sm">
	<Trace.Collapsible>
		<Trace.CollapsibleTrigger>
			<Trace.Line>
				<Trace.Icon>
					<TerminalIcon />
				</Trace.Icon>
				<Trace.Title>{ranGitStatusShort}</Trace.Title>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent>
			<CodeBlock.Root size="sm">
				<CodeBlock.Content wrap class="max-h-64" code={status} />
			</CodeBlock.Root>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
	<Trace.Collapsible>
		<Trace.CollapsibleTrigger>
			<Trace.Line status="error">
				<Trace.Icon>
					<TerminalIcon />
				</Trace.Icon>
				<Trace.Title>{failedToRunPnpmDev}</Trace.Title>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent>
			<CodeBlock.Root size="sm">
				<CodeBlock.Content wrap class="max-h-64" code="Command timed out after 120 seconds." />
			</CodeBlock.Root>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
	<Trace.Line>
		<Trace.Icon>
			<TerminalIcon />
		</Trace.Icon>
		<Trace.Title>{deniedRmRfDist}</Trace.Title>
	</Trace.Line>
	<Trace.Line status="running">
		<Trace.Icon>
			<TerminalIcon />
		</Trace.Icon>
		<Trace.Title>{runningPnpmTest}</Trace.Title>
	</Trace.Line>
</Trace.Root>
