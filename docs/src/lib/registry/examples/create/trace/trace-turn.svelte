<script lang="ts">
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const REASONING = previewCopy(
		`The user wants to know why the checkout deploy is slow, so I should start from the build log instead of guessing.

The install and compile steps finish in under a minute. Image optimization takes almost four, and it runs on every deploy because the cache key includes the commit hash.

Keying the cache on the lockfile and the image directory should let most deploys skip that step entirely.`,
		`用户想知道为什么结账服务部署这么慢。先检查构建日志，不凭感觉猜测。

安装和编译不到一分钟就完成了，图片优化却要近四分钟。缓存键包含提交哈希，导致每次部署都要重新优化。

改用锁文件和图片目录生成缓存键，大多数部署就能跳过这一步。`
	);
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

{#snippet brainGlyph()}
	<IconPlaceholder
		lucide="BrainIcon"
		tabler="IconBrain"
		hugeicons="AiBrainIcon"
		phosphor="BrainIcon"
		remixicon="RiBrainLine"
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

{#snippet terminalGlyph()}
	<IconPlaceholder
		lucide="TerminalIcon"
		tabler="IconTerminal"
		hugeicons="ComputerTerminal01Icon"
		phosphor="TerminalIcon"
		remixicon="RiTerminalBoxLine"
	/>
{/snippet}

<Example title="Whole Turn" containerClass="md:col-span-2">
	<Trace.Collapsible class="max-w-md" open>
		<Trace.CollapsibleTrigger>
			<Trace.Line status="error">
				<Trace.Title
					>{previewCopy(
						"Worked for 2m 4s, 1 command failed",
						"用时 2 分 4 秒，1 条命令失败"
					)}</Trace.Title
				>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent class="flex flex-col gap-2">
			<Trace.Root>
				<Trace.Collapsible>
					<Trace.CollapsibleTrigger>
						<Trace.Line>
							<Trace.Icon>{@render brainGlyph()}</Trace.Icon>
							<Trace.Title>{previewCopy("Thought for 12 seconds", "已思考 12 秒")}</Trace.Title>
						</Trace.Line>
					</Trace.CollapsibleTrigger>
					<Trace.CollapsibleContent class="whitespace-pre-wrap">
						{REASONING}
					</Trace.CollapsibleContent>
				</Trace.Collapsible>
				<Trace.Collapsible open>
					<Trace.CollapsibleTrigger>
						<Trace.Line status="error">
							<Trace.Icon>{@render terminalGlyph()}</Trace.Icon>
							<Trace.Title
								>{previewCopy(
									"Ran 3 commands, 1 failed",
									"已运行 3 条命令，其中 1 条失败"
								)}</Trace.Title
							>
						</Trace.Line>
					</Trace.CollapsibleTrigger>
					<Trace.CollapsibleContent>
						<Trace.Root>
							<Trace.Collapsible>
								<Trace.CollapsibleTrigger>
									<Trace.Line>
										<Trace.Icon>{@render terminalGlyph()}</Trace.Icon>
										<Trace.Title
											>{previewCopy("Ran node --version", "已运行 node --version")}</Trace.Title
										>
									</Trace.Line>
								</Trace.CollapsibleTrigger>
								<Trace.CollapsibleContent>
									<CodeBlock.Root size="sm">
										<CodeBlock.Content wrap class="max-h-64" code="v24.18.0" />
									</CodeBlock.Root>
								</Trace.CollapsibleContent>
							</Trace.Collapsible>
							<Trace.Line>
								<Trace.Icon>{@render terminalGlyph()}</Trace.Icon>
								<Trace.Title>{previewCopy("Ran mkdir -p dist", "已运行 mkdir -p dist")}</Trace.Title
								>
							</Trace.Line>
							<Trace.Collapsible>
								<Trace.CollapsibleTrigger>
									<Trace.Line status="error">
										<Trace.Icon>{@render terminalGlyph()}</Trace.Icon>
										<Trace.Title
											>{previewCopy(
												"Failed to run pnpm --version",
												"运行 pnpm --version 失败"
											)}</Trace.Title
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
					</Trace.CollapsibleContent>
				</Trace.Collapsible>
			</Trace.Root>
			<p>
				{previewCopy(
					"Node is installed and pnpm is not. Reading the docs config.",
					"已安装 Node，未安装 pnpm。正在读取文档配置。"
				)}
			</p>
			<Trace.Root>
				<a href="#whole-turn">
					<Trace.Line>
						<Trace.Icon>{@render fileGlyph()}</Trace.Icon>
						<Trace.Title
							>{previewCopy("Read apps/v4/lib/docs.ts", "已读取 apps/v4/lib/docs.ts")}</Trace.Title
						>
						<Trace.Icon>{@render chevronRightGlyph()}</Trace.Icon>
					</Trace.Line>
				</a>
			</Trace.Root>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
</Example>
