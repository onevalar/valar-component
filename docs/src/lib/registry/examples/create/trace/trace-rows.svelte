<script lang="ts">
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Sheet from "$lib/registry/ui/sheet/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

{#snippet chevronRightGlyph()}
	<IconPlaceholder
		lucide="ChevronRightIcon"
		tabler="IconChevronRight"
		hugeicons="ArrowRight01Icon"
		phosphor="CaretRightIcon"
		remixicon="RiArrowRightSLine"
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

{#snippet fileSearchGlyph()}
	<IconPlaceholder
		lucide="FileSearchIcon"
		tabler="IconFileSearch"
		hugeicons="FileSearchIcon"
		phosphor="FileMagnifyingGlassIcon"
		remixicon="RiFileSearchLine"
	/>
{/snippet}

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

<Example title="Rows">
	<Trace.Root class="max-w-md">
		<Trace.Line status="running">
			<Trace.Icon>{@render fileSearchGlyph()}</Trace.Icon>
			<Trace.Title>{previewCopy("Scanning 52 files", "正在扫描 52 个文件")}</Trace.Title>
		</Trace.Line>
		<Trace.Collapsible>
			<Trace.CollapsibleTrigger>
				<Trace.Line>
					<Trace.Icon>{@render terminalGlyph()}</Trace.Icon>
					<Trace.Title>{previewCopy("Ran node --version", "已运行 node --version")}</Trace.Title>
				</Trace.Line>
			</Trace.CollapsibleTrigger>
			<Trace.CollapsibleContent>
				<CodeBlock.Root size="sm">
					<CodeBlock.Content wrap class="max-h-64" code="v24.18.0" />
				</CodeBlock.Root>
			</Trace.CollapsibleContent>
		</Trace.Collapsible>
		<a href="#rows">
			<Trace.Line>
				<Trace.Icon>{@render fileGlyph()}</Trace.Icon>
				<Trace.Title
					>{previewCopy("Read apps/v4/lib/docs.ts", "已读取 apps/v4/lib/docs.ts")}</Trace.Title
				>
				<Trace.Icon>{@render chevronRightGlyph()}</Trace.Icon>
			</Trace.Line>
		</a>
		<Sheet.Root>
			<Sheet.Trigger>
				<Trace.Line>
					<Trace.Icon>{@render fileSearchGlyph()}</Trace.Icon>
					<Trace.Title>{previewCopy("Explored 4 files", "已浏览 4 个文件")}</Trace.Title>
					<Trace.Icon>{@render chevronRightGlyph()}</Trace.Icon>
				</Trace.Line>
			</Sheet.Trigger>
			<Sheet.Content closeLabel={previewCopy("Close", "关闭")}>
				<Sheet.Header>
					<Sheet.Title>{previewCopy("Explored 4 files", "已浏览 4 个文件")}</Sheet.Title>
					<Sheet.Description
						>{previewCopy(
							"Files read while preparing the response.",
							"准备回复时读取的文件。"
						)}</Sheet.Description
					>
				</Sheet.Header>
				<ul class="flex flex-col gap-2 px-4 font-mono text-xs">
					<li>apps/v4/lib/docs.ts</li>
					<li>apps/v4/lib/components.ts</li>
					<li>apps/v4/next.config.mjs</li>
					<li>apps/v4/package.json</li>
				</ul>
			</Sheet.Content>
		</Sheet.Root>
		<Dialog.Root>
			<Dialog.Trigger>
				<Trace.Line>
					<Trace.Icon>{@render globeGlyph()}</Trace.Icon>
					<Trace.Title
						>{previewCopy("Searched the web for cache keys", "已在网上搜索缓存键")}</Trace.Title
					>
					<Trace.Icon>{@render chevronRightGlyph()}</Trace.Icon>
				</Trace.Line>
			</Dialog.Trigger>
			<Dialog.Content closeLabel={previewCopy("Close", "关闭")}>
				<Dialog.Header>
					<Dialog.Title
						>{previewCopy("Searched the web for cache keys", "已在网上搜索缓存键")}</Dialog.Title
					>
					<Dialog.Description
						>{previewCopy(
							"Three results were used in the response.",
							"回复中使用了三个结果。"
						)}</Dialog.Description
					>
				</Dialog.Header>
				<ul class="flex flex-col gap-2 text-sm">
					<li>{previewCopy("Caching build outputs", "缓存构建产物")}</li>
					<li>{previewCopy("Image optimization reference", "图片优化参考")}</li>
					<li>{previewCopy("Deploy hooks and cache keys", "部署钩子与缓存键")}</li>
				</ul>
			</Dialog.Content>
		</Dialog.Root>
	</Trace.Root>
</Example>
