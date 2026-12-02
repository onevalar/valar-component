<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import TerminalIcon from "@lucide/svelte/icons/terminal";
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { TRACE_SPEC } from "./trace-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	type Pane = "current" | "before";
	type Status = "running" | "error" | "pending" | undefined;
	let states = $state({
		current: { open: true, nested: true, dialog: false, status: "running" as Status },
		before: { open: true, nested: true, dialog: false, status: "running" as Status },
	});
	const output = "$ pnpm inspect\n\n已读取本地示例，没有发送网络请求。";
</script>

{#snippet canvas(pane: Pane)}
	<div class="grid min-w-0 gap-6 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"状态按钮不会覆盖手动展开／收起状态。使用 Tab、Enter 或 Space 操作真实折叠触发器；嵌套轨迹和小尺寸代码块保留各自层次。",
				"Status buttons do not override manual expansion. Use Tab, Enter, or Space on the actual trigger. Nested traces and small code blocks keep their own hierarchy.",
			)}
		</p>
		<div class="flex flex-wrap gap-2">
			{#each [{ value: "running", title: wb("运行中", "Running") }, { value: "error", title: wb("失败", "Failed") }, { value: "pending", title: wb("等待", "Waiting") }, { value: undefined, title: wb("完成", "Complete") }] as status (status.title)}
				<Button
					size="sm"
					variant="outline"
					aria-pressed={states[pane].status === status.value}
					onclick={() => (states[pane].status = status.value as Status)}>{status.title}</Button
				>
			{/each}
			<Button size="sm" variant="outline" onclick={() => (states[pane].open = !states[pane].open)}
				>{states[pane].open
					? wb("手动收起详情", "Collapse details")
					: wb("手动展开详情", "Expand details")}</Button
			>
		</div>
		<Trace.Root>
			<Trace.Collapsible bind:open={states[pane].open}>
				<Trace.CollapsibleTrigger>
					<Trace.Line status={states[pane].status}>
						<Trace.Icon><TerminalIcon /></Trace.Icon>
						<Trace.Title
							>{states[pane].status === "running"
								? wb("正在检查本地演示任务", "Checking local demo task")
								: states[pane].status === "error"
									? wb("检查本地演示任务失败", "Local demo task check failed")
									: states[pane].status === "pending"
										? wb("等待检查本地演示任务", "Waiting to check local demo task")
										: wb("已完成本地演示任务", "Local demo task complete")}</Trace.Title
						>
					</Trace.Line>
				</Trace.CollapsibleTrigger>
				<Trace.CollapsibleContent>
					<Trace.Root>
						<Trace.Line
							><Trace.Icon><FileTextIcon /></Trace.Icon><Trace.Title
								>{wb("已读取本地配置文件", "Read local configuration file")}</Trace.Title
							></Trace.Line
						>
						<Trace.Collapsible bind:open={states[pane].nested}>
							<Trace.CollapsibleTrigger>
								<Trace.Line
									><Trace.Icon><TerminalIcon /></Trace.Icon><Trace.Title
										>{wb("已运行本地输出示例", "Ran local output example")}</Trace.Title
									></Trace.Line
								>
							</Trace.CollapsibleTrigger>
							<Trace.CollapsibleContent>
								<CodeBlock.Root size="sm" class="text-foreground">
									<CodeBlock.Header
										><CodeBlock.Title>{wb("本地输出", "Local output")}</CodeBlock.Title
										><CodeBlock.Actions
											><CodeBlock.CopyButton
												copyLabel={wb("复制", "Copy")}
												copiedLabel={wb("已复制", "Copied")}
												value={output}
											/></CodeBlock.Actions
										></CodeBlock.Header
									>
									<CodeBlock.Content code={output} wrap lineNumbers />
								</CodeBlock.Root>
							</Trace.CollapsibleContent>
						</Trace.Collapsible>
						<Trace.Line status="pending"
							><Trace.Icon><FileTextIcon /></Trace.Icon><Trace.Title
								>{wb("等待人工复核输出", "Awaiting manual review of output")}</Trace.Title
							></Trace.Line
						>
					</Trace.Root>
				</Trace.CollapsibleContent>
			</Trace.Collapsible>
			<Trace.Line status="error"
				><Trace.Icon><TerminalIcon /></Trace.Icon><Trace.Title
					>{wb(
						"模拟校验失败，请检查示例配置",
						"Simulated validation failed. Check the demo configuration.",
					)}</Trace.Title
				></Trace.Line
			>
			<a href={`#${id}-${pane}-result`}>
				<Trace.Line
					><Trace.Icon><FileTextIcon /></Trace.Icon><Trace.Title
						>{wb("查看同一画布内的复核说明", "Read the review notes in this pane")}</Trace.Title
					></Trace.Line
				>
			</a>
			<Dialog.Root bind:open={states[pane].dialog}>
				<Dialog.Trigger>
					<Trace.Line
						><Trace.Icon><FileTextIcon /></Trace.Icon><Trace.Title
							>{wb("打开本地任务详情对话框", "Open local task details dialog")}</Trace.Title
						></Trace.Line
					>
				</Dialog.Trigger>
				<Dialog.Content closeLabel={wb("关闭", "Close")}>
					<Dialog.Header
						><Dialog.Title>{wb("本地任务详情", "Local task details")}</Dialog.Title
						><Dialog.Description
							>{wb(
								"这是可关闭的真实对话框。Esc 关闭后焦点返回轨迹触发器；不改变折叠状态。",
								"Press Esc to close the dialog and return focus to the trace trigger. The expanded state stays unchanged.",
							)}</Dialog.Description
						></Dialog.Header
					>
					<p class="text-sm">
						{wb("无网络请求或持久数据修改。", "No network requests or persistent data changes.")}
					</p>
				</Dialog.Content>
			</Dialog.Root>
		</Trace.Root>
		<section
			id={`${id}-${pane}-result`}
			class="text-sm text-muted-foreground"
			aria-label={wb("复核说明", "Review notes")}
		>
			{wb(
				"复核说明：列表间距不改变树线与图标偏移；状态仍以文字说明，不只依赖颜色或动效。",
				"Review notes: list spacing does not change tree lines or icon offsets. Text communicates status independently of color or motion.",
			)}
		</section>
	</div>
{/snippet}

<ComponentTuner spec={TRACE_SPEC} {canvas}>{@render children()}</ComponentTuner>
