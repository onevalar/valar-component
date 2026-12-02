<script lang="ts">
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const nodeVersion = "$ node --version\nv24.18.0";
</script>

{#snippet terminalGlyph()}
	<IconPlaceholder
		lucide="TerminalIcon"
		tabler="IconTerminal"
		hugeicons="ComputerTerminal01Icon"
		phosphor="TerminalIcon"
		remixicon="RiTerminalBoxLine"
	/>
{/snippet}

{#snippet globeGlyph()}
	<IconPlaceholder
		lucide="GlobeIcon"
		tabler="IconGlobe"
		hugeicons="Globe02Icon"
		phosphor="GlobeIcon"
		remixicon="RiGlobeLine"
	/>
{/snippet}

{#snippet searchGlyph()}
	<IconPlaceholder
		lucide="SearchIcon"
		tabler="IconSearch"
		hugeicons="Search01Icon"
		phosphor="MagnifyingGlassIcon"
		remixicon="RiSearchLine"
	/>
{/snippet}

<Example title="Tool Calls">
	<Trace.Root class="max-w-md">
		<Trace.Collapsible>
			<Trace.CollapsibleTrigger>
				<Trace.Line status="running">
					<Trace.Icon>{@render terminalGlyph()}</Trace.Icon>
					<Trace.Title>{previewCopy("Running npm --version", "正在运行 npm --version")}</Trace.Title
					>
				</Trace.Line>
			</Trace.CollapsibleTrigger>
			<Trace.CollapsibleContent>
				<CodeBlock.Root size="sm">
					<CodeBlock.Content wrap class="max-h-64" code="$ npm --version" />
				</CodeBlock.Root>
			</Trace.CollapsibleContent>
		</Trace.Collapsible>
		<Trace.Collapsible>
			<Trace.CollapsibleTrigger>
				<Trace.Line>
					<Trace.Icon>{@render globeGlyph()}</Trace.Icon>
					<Trace.Title
						>{previewCopy(
							"Searched the web for app getting started installation",
							"已在网上搜索应用入门安装指南"
						)}</Trace.Title
					>
				</Trace.Line>
			</Trace.CollapsibleTrigger>
			<Trace.CollapsibleContent class="flex flex-wrap gap-1.5">
				<Badge variant="secondary">example.com/docs/install</Badge>
				<Badge variant="secondary">example.com/blog/getting-started</Badge>
			</Trace.CollapsibleContent>
		</Trace.Collapsible>
		<Trace.Line>
			<Trace.Icon>{@render searchGlyph()}</Trace.Icon>
			<Trace.Title
				>{previewCopy("Searched for minimumReleaseAge", "已搜索 minimumReleaseAge")}</Trace.Title
			>
		</Trace.Line>
		<Trace.Collapsible open>
			<Trace.CollapsibleTrigger>
				<Trace.Line>
					<Trace.Icon>{@render terminalGlyph()}</Trace.Icon>
					<Trace.Title>{previewCopy("Ran node --version", "已运行 node --version")}</Trace.Title>
				</Trace.Line>
			</Trace.CollapsibleTrigger>
			<Trace.CollapsibleContent>
				<CodeBlock.Root size="sm">
					<CodeBlock.Content wrap code={nodeVersion} />
				</CodeBlock.Root>
			</Trace.CollapsibleContent>
		</Trace.Collapsible>
		<Trace.Collapsible>
			<Trace.CollapsibleTrigger>
				<Trace.Line status="error">
					<Trace.Icon>{@render terminalGlyph()}</Trace.Icon>
					<Trace.Title
						>{previewCopy("Failed to run pnpm --version", "运行 pnpm --version 失败")}</Trace.Title
					>
				</Trace.Line>
			</Trace.CollapsibleTrigger>
			<Trace.CollapsibleContent>
				<CodeBlock.Root size="sm" variant="destructive">
					<CodeBlock.Content wrap class="max-h-64" code="command not found: pnpm" />
				</CodeBlock.Root>
			</Trace.CollapsibleContent>
		</Trace.Collapsible>
	</Trace.Root>
</Example>
