<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import CheckIcon from "@lucide/svelte/icons/check";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { BUTTON_GROUP_SPEC } from "./button-group-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	const initial = () => ({
		text: wb("设计稿", "Design draft"),
		format: "pdf",
		saved: 0,
		message: wb("尚未执行操作", "No action taken yet"),
	});
	let states = $state({ current: initial(), before: initial() });
	function save(pane: "current" | "before") {
		states[pane].saved++;
		states[pane].message = workbenchChinese()
			? `已保存「${states[pane].text || "未命名"}」第 ${states[pane].saved} 次`
			: `Saved “${states[pane].text || "Untitled"}” (save count: ${states[pane].saved})`;
	}
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-6 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"按钮仍使用 Button 的尺寸；只调 Text 留白和拼接端点。组内不添加 gap，嵌套组保留原有分组间距。",
				"Button sizes stay unchanged. Adjust Text padding and the joined ends. Items have no added gap, and nested groups keep their existing spacing.",
			)}
		</p>
		<section class="grid min-w-0 gap-3" aria-label={wb("横向按钮组", "Horizontal button group")}>
			<h3 class="text-sm font-medium">
				{wb("横向 · Text 与分隔", "Horizontal · Text and separator")}
			</h3>
			<div class="min-w-0 overflow-x-auto p-1 pb-3">
				<ButtonGroup.Root aria-label={wb("文稿操作", "Document actions")}>
					<ButtonGroup.Text
						><CheckIcon aria-hidden="true" />{wb("文稿", "Document")}</ButtonGroup.Text
					>
					<Button variant="outline" onclick={() => save(pane)}>{wb("保存", "Save")}</Button>
					<ButtonGroup.Separator />
					<Button
						variant="outline"
						onclick={() =>
							(states[pane].message = workbenchChinese()
								? `预览：${states[pane].text || "未命名"}`
								: `Preview: ${states[pane].text || "Untitled"}`)}>{wb("预览", "Preview")}</Button
					>
					<Button variant="outline" disabled>{wb("禁用", "Disabled")}</Button>
				</ButtonGroup.Root>
			</div>
		</section>
		<section class="grid min-w-0 gap-3" aria-label={wb("纵向按钮组", "Vertical button group")}>
			<h3 class="text-sm font-medium">{wb("纵向 · 首尾拼接", "Vertical · Joined ends")}</h3>
			<ButtonGroup.Root
				orientation="vertical"
				aria-label={wb("纵向文稿操作", "Vertical document actions")}
			>
				<ButtonGroup.Text><CheckIcon aria-hidden="true" />{wb("文稿", "Document")}</ButtonGroup.Text
				>
				<Button variant="outline" onclick={() => save(pane)}>{wb("保存", "Save")}</Button>
				<ButtonGroup.Separator orientation="horizontal" />
				<Button
					variant="outline"
					onclick={() => (states[pane].message = wb("已归档当前文稿", "Current document archived"))}
					>{wb("归档", "Archive")}</Button
				>
			</ButtonGroup.Root>
		</section>
		<section
			class="grid min-w-0 gap-3"
			aria-label={wb("输入和选择控件组合", "Input and select controls")}
		>
			<label for={`${id}-${pane}-name`} class="text-sm font-medium"
				>{wb("文稿名称", "Document name")}</label
			>
			<ButtonGroup.Root
				aria-label={wb("命名文稿", "Name document")}
				class="w-full max-w-full min-w-0"
			>
				<ButtonGroup.Text>{wb("名称", "Name")}</ButtonGroup.Text>
				<Input id={`${id}-${pane}-name`} bind:value={states[pane].text} class="min-w-0" />
				<Button variant="outline" onclick={() => save(pane)}>{wb("保存", "Save")}</Button>
			</ButtonGroup.Root>
			<div class="min-w-0 overflow-x-auto p-1 pb-3">
				<ButtonGroup.Root aria-label={wb("确认格式与操作", "Confirm format and action")}>
					<Button
						variant="outline"
						onclick={() =>
							(states[pane].message = workbenchChinese()
								? `已确认 ${states[pane].text || "未命名"} 使用 ${states[pane].format.toUpperCase()} 格式`
								: `Confirmed ${states[pane].format.toUpperCase()} format for ${states[pane].text || "Untitled"}`)}
						>{wb("确认", "Confirm")}</Button
					>
					<Select.Root type="single" name={`${id}-${pane}-format`} bind:value={states[pane].format}>
						<Select.Trigger aria-label={wb("导出格式", "Export format")}
							>{states[pane].format.toUpperCase()}</Select.Trigger
						>
						<Select.Content>
							<Select.Item value="pdf">PDF</Select.Item>
							<Select.Item value="svg">SVG</Select.Item>
							<Select.Item value="png">PNG</Select.Item>
						</Select.Content>
					</Select.Root>
				</ButtonGroup.Root>
			</div>
		</section>
		<section class="grid min-w-0 gap-3" aria-label={wb("嵌套按钮组", "Nested button groups")}>
			<h3 class="text-sm font-medium">
				{wb("嵌套 · 原有组间距", "Nested · Original group spacing")}
			</h3>
			<div class="min-w-0 overflow-x-auto p-1 pb-3">
				<ButtonGroup.Root aria-label={wb("分组操作", "Grouped actions")}>
					<ButtonGroup.Root aria-label={wb("保存分组", "Save group")}
						><Button variant="outline" onclick={() => save(pane)}>{wb("保存", "Save")}</Button
						></ButtonGroup.Root
					>
					<ButtonGroup.Root aria-label={wb("重置分组", "Reset group")}
						><Button
							variant="outline"
							onclick={() => {
								states[pane].text = wb("设计稿", "Design draft");
								states[pane].message = wb("名称已重置", "Name reset");
							}}>{wb("重置名称", "Reset name")}</Button
						></ButtonGroup.Root
					>
				</ButtonGroup.Root>
			</div>
		</section>
		<p role="status" class="text-sm text-muted-foreground">
			{states[pane].message}
			{wb("· 当前格式：", "· Current format: ")}{states[pane].format.toUpperCase()}
		</p>
	</div>
{/snippet}

<ComponentTuner spec={BUTTON_GROUP_SPEC} {canvas}>{@render children()}</ComponentTuner>
