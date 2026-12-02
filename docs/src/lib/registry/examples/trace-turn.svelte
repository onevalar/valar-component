<script lang="ts">
	import BrainIcon from "@lucide/svelte/icons/brain";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import TerminalIcon from "@lucide/svelte/icons/terminal";
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";

	let {
		workedFor2m4s1 = "Worked for 2m 4s, 1 command failed",
		thought = "Thought",
		count12s = "12s",
		iShouldCheckWhichPackage = "I should check which package managers are installed before I scaffold anything.",
		ran2Commands1Failed = "Ran 2 commands, 1 failed",
		ranNodeVersion = "Ran node --version",
		failedToRunPnpmVersion = "Failed to run pnpm --version",
		nodeIsInstalledAndPnpm = "Node is installed and pnpm is not. Reading the docs config.",
		readAppsV4LibDocs = "Read apps/v4/lib/docs.ts",
	} = $props();
</script>

<div class="w-full max-w-sm">
	<Trace.Collapsible open>
		<Trace.CollapsibleTrigger>
			<Trace.Line status="error">
				<Trace.Title>{workedFor2m4s1}</Trace.Title>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent class="flex flex-col gap-2">
			<Trace.Root>
				<Trace.Collapsible>
					<Trace.CollapsibleTrigger>
						<Trace.Line>
							<Trace.Icon>
								<BrainIcon />
							</Trace.Icon>
							<Trace.Title>{thought}</Trace.Title>
							<Trace.Description>{count12s}</Trace.Description>
						</Trace.Line>
					</Trace.CollapsibleTrigger>
					<Trace.CollapsibleContent class="whitespace-pre-wrap">
						{iShouldCheckWhichPackage}
					</Trace.CollapsibleContent>
				</Trace.Collapsible>
				<Trace.Collapsible open>
					<Trace.CollapsibleTrigger>
						<Trace.Line status="error">
							<Trace.Icon>
								<TerminalIcon />
							</Trace.Icon>
							<Trace.Title>{ran2Commands1Failed}</Trace.Title>
						</Trace.Line>
					</Trace.CollapsibleTrigger>
					<Trace.CollapsibleContent>
						<Trace.Root>
							<Trace.Line>
								<Trace.Icon>
									<TerminalIcon />
								</Trace.Icon>
								<Trace.Title>{ranNodeVersion}</Trace.Title>
							</Trace.Line>
							<Trace.Collapsible>
								<Trace.CollapsibleTrigger>
									<Trace.Line status="error">
										<Trace.Icon>
											<TerminalIcon />
										</Trace.Icon>
										<Trace.Title>{failedToRunPnpmVersion}</Trace.Title>
									</Trace.Line>
								</Trace.CollapsibleTrigger>
								<Trace.CollapsibleContent>
									<CodeBlock.Root size="sm" variant="destructive">
										<CodeBlock.Content wrap class="max-h-64" code="command not found: pnpm" />
									</CodeBlock.Root>
								</Trace.CollapsibleContent>
							</Trace.Collapsible>
						</Trace.Root>
					</Trace.CollapsibleContent>
				</Trace.Collapsible>
			</Trace.Root>
			<p>{nodeIsInstalledAndPnpm}</p>
			<Trace.Root>
				<a href="#turn">
					<Trace.Line>
						<Trace.Icon>
							<FileTextIcon />
						</Trace.Icon>
						<Trace.Title>{readAppsV4LibDocs}</Trace.Title>
						<Trace.Icon>
							<ChevronRightIcon />
						</Trace.Icon>
					</Trace.Line>
				</a>
			</Trace.Root>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
</div>
