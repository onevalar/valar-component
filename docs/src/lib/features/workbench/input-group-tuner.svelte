<script lang="ts">
	import { sizeLabel, wb } from "$lib/features/workbench/copy.js";
	import LinkIcon from "@lucide/svelte/icons/link";
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { BUTTON_SIZES } from "./button-tuning.js";
	import { INPUT_GROUP_SPEC } from "./input-group-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	let values = $state({
		current: { search: wb("组件", "Components"), text: "" },
		before: { search: wb("组件", "Components"), text: "" },
	});
</script>

{#snippet probe()}
	{#each BUTTON_SIZES as size (size.id)}
		<Button variant="outline" size={size.id} data-probe-button={size.id}
			>{sizeLabel(size.label)}</Button
		>
	{/each}
{/snippet}

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-6 p-4 md:p-6" data-input-group-canvas>
		<Field.Field class="max-w-lg min-w-0">
			<Field.Label for={`${id}-${pane}-search`}
				>{wb("搜索组件 · 行内两侧", "Component search · Inline controls")}</Field.Label
			>
			<div class="flex min-w-0 items-center gap-2" data-input-group-row>
				<InputGroup.Root>
					<InputGroup.Input
						id={`${id}-${pane}-search`}
						bind:value={values[pane].search}
						placeholder={wb("组件名称", "Component name")}
					/>
					<InputGroup.Addon
						><SearchIcon /><InputGroup.Text>{wb("查找", "Find")}</InputGroup.Text></InputGroup.Addon
					>
					<InputGroup.Addon align="inline-end">
						<InputGroup.Button
							onclick={() => {
								values[pane].search = "";
							}}>{wb("清空", "Clear")}</InputGroup.Button
						>
					</InputGroup.Addon>
				</InputGroup.Root>
				<Button>{wb("搜索", "Search")}</Button>
			</div>
			<Field.Description
				>{wb(
					"高度仅调整单行外壳；内部输入随外壳填满，按钮仍使用自己的尺寸。",
					"Height changes only the single-line container. Its input fills the available space; buttons keep their own sizes.",
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field class="max-w-lg min-w-0">
			<Field.Label for={`${id}-${pane}-url`}
				>{wb("链接 · 行内前缀", "Link · Inline prefix")}</Field.Label
			>
			<InputGroup.Root>
				<InputGroup.Input id={`${id}-${pane}-url`} placeholder="example.com" />
				<InputGroup.Addon><LinkIcon /><InputGroup.Text>https://</InputGroup.Text></InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
		{#each ["start", "end"] as side (side)}
			<Field.Field class="max-w-lg min-w-0">
				<Field.Label for={`${id}-${pane}-${side}`}
					>{wb("单行输入 ·", "Single-line input ·")}
					{side === "start" ? wb("顶部", "Top") : wb("底部", "Bottom")}{wb(
						"附加内容",
						" addon",
					)}</Field.Label
				>
				<InputGroup.Root data-input-group-block={side}>
					<InputGroup.Input
						id={`${id}-${pane}-${side}`}
						placeholder={wb("输入标题", "Enter a title")}
					/>
					<InputGroup.Addon align={side === "start" ? "block-start" : "block-end"}>
						<SearchIcon /><InputGroup.Text
							>{wb("保留样式自带的纵向留白", "Keep the style’s vertical padding")}</InputGroup.Text
						>
					</InputGroup.Addon>
				</InputGroup.Root>
			</Field.Field>
		{/each}
		<Field.Field class="max-w-lg min-w-0">
			<Field.Label for={`${id}-${pane}-message`}
				>{wb("多行消息 · 顶部与底部", "Multiline message · Top and bottom")}</Field.Label
			>
			<InputGroup.Root data-input-group-multiline>
				<InputGroup.Textarea
					id={`${id}-${pane}-message`}
					bind:value={values[pane].text}
					placeholder={wb("输入多行内容，自动增长高度", "Type multiple lines to grow the input")}
				/>
				<InputGroup.Addon align="block-start" class="border-b"
					><InputGroup.Text>{wb("消息草稿", "Message draft")}</InputGroup.Text></InputGroup.Addon
				>
				<InputGroup.Addon align="block-end" class="justify-between border-t">
					<InputGroup.Text>{values[pane].text.length} {wb("字", "characters")}</InputGroup.Text>
					<InputGroup.Button
						onclick={() => {
							values[pane].text = "";
						}}>{wb("重置草稿", "Reset draft")}</InputGroup.Button
					>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field class="max-w-lg min-w-0" data-disabled>
			<Field.Label for={`${id}-${pane}-disabled`}>{wb("禁用输入", "Disabled input")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Input
					id={`${id}-${pane}-disabled`}
					value={wb("不可编辑", "Not editable")}
					disabled
				/>
				<InputGroup.Addon align="inline-end"
					><InputGroup.Button disabled>{wb("检查", "Check")}</InputGroup.Button></InputGroup.Addon
				>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field class="max-w-lg min-w-0" data-invalid>
			<Field.Label for={`${id}-${pane}-invalid`}>{wb("错误状态", "Error state")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Input
					id={`${id}-${pane}-invalid`}
					value={wb("不完整的链接", "Incomplete link")}
					aria-invalid="true"
					aria-describedby={`${id}-${pane}-error`}
				/>
				<InputGroup.Addon><LinkIcon /></InputGroup.Addon>
			</InputGroup.Root>
			<Field.Error id={`${id}-${pane}-error`}
				>{wb(
					"请输入完整链接。这是固定错误状态示例。",
					"Enter a complete URL. This example always displays an error.",
				)}</Field.Error
			>
		</Field.Field>
	</div>
{/snippet}

<ComponentTuner spec={INPUT_GROUP_SPEC} {canvas} {probe}>{@render children()}</ComponentTuner>
