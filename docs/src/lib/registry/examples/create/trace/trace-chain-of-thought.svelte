<script lang="ts">
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

{#snippet searchGlyph()}
	<IconPlaceholder
		lucide="SearchIcon"
		tabler="IconSearch"
		hugeicons="Search01Icon"
		phosphor="MagnifyingGlassIcon"
		remixicon="RiSearchLine"
	/>
{/snippet}

{#snippet fileGlyph()}
	<IconPlaceholder
		lucide="FileTextIcon"
		tabler="IconFileText"
		hugeicons="File02Icon"
		phosphor="FileTextIcon"
		remixicon="RiFileTextLine"
	/>
{/snippet}

<Example title="Chain of Thought">
	<Trace.Collapsible class="max-w-md" open>
		<Trace.CollapsibleTrigger>
			<Trace.Line status="running">
				<Trace.Title
					>{previewCopy("Looking into the slow deploy", "正在排查部署缓慢的原因")}</Trace.Title
				>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent>
			<Trace.Root>
				<Trace.Collapsible>
					<Trace.CollapsibleTrigger>
						<Trace.Line>
							<Trace.Icon>{@render searchGlyph()}</Trace.Icon>
							<Trace.Title
								>{previewCopy(
									"Searched for the checkout build log",
									"已搜索结账流程的构建日志"
								)}</Trace.Title
							>
						</Trace.Line>
					</Trace.CollapsibleTrigger>
					<Trace.CollapsibleContent class="flex flex-wrap gap-1.5">
						<Badge variant="secondary">vercel.com</Badge>
						<Badge variant="secondary">github.com</Badge>
						<Badge variant="secondary">nextjs.org</Badge>
					</Trace.CollapsibleContent>
				</Trace.Collapsible>
				<Trace.Collapsible open>
					<Trace.CollapsibleTrigger>
						<Trace.Line>
							<Trace.Icon>{@render fileGlyph()}</Trace.Icon>
							<Trace.Title
								>{previewCopy("Read the last twelve deploys", "已查看最近十二次部署")}</Trace.Title
							>
						</Trace.Line>
					</Trace.CollapsibleTrigger>
					<Trace.CollapsibleContent>
						{previewCopy(
							"Image optimization takes almost four minutes on every deploy. The other steps finish in under a minute.",
							"每次部署时图片优化都要花近四分钟，其余步骤不到一分钟就能完成。"
						)}
					</Trace.CollapsibleContent>
				</Trace.Collapsible>
				<Trace.Collapsible>
					<Trace.CollapsibleTrigger>
						<Trace.Line status="running">
							<Trace.Icon>{@render searchGlyph()}</Trace.Icon>
							<Trace.Title
								>{previewCopy("Searching for the cache key", "正在查找缓存键")}</Trace.Title
							>
						</Trace.Line>
					</Trace.CollapsibleTrigger>
					<Trace.CollapsibleContent>
						<CodeBlock.Root size="sm">
							<CodeBlock.Content wrap class="max-h-64" code="cache key image optimization" />
						</CodeBlock.Root>
					</Trace.CollapsibleContent>
				</Trace.Collapsible>
			</Trace.Root>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
</Example>
