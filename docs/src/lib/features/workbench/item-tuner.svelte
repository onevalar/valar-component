<script lang="ts">
	import { sizeLabel, wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { ITEM_SPEC, ITEM_SIZES } from "./item-tuning.js";
	import type { Snippet } from "svelte";
	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	let demo = $state({ current: [] as string[], before: [] as string[] });
	function mark(pane: "current" | "before", key: string) {
		demo[pane] = demo[pane].includes(key)
			? demo[pane].filter((value) => value !== key)
			: [...demo[pane], key];
	}
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-6 p-4 md:p-6">
		<p id={`${id}-${pane}-help`} class="text-xs text-muted-foreground">
			{wb(
				"三档尺寸分别展示普通、描边、弱化行；媒体、文字和按钮沿用各自组件。操作只更新本行演示标记，不保存业务数据。整行链接与内部按钮分开，避免嵌套交互元素。",
				"Compare plain, outlined, and muted rows at three sizes. Media, text, and buttons keep their own styles. Actions mark only the current row. Whole-row links are separate from buttons so interactive elements are not nested.",
			)}
		</p>
		{#each ITEM_SIZES as { id: size, label } (size)}
			<section class="min-w-0 space-y-3" aria-labelledby={`${id}-${pane}-${size}-title`}>
				<h3 id={`${id}-${pane}-${size}-title`} class="text-sm font-medium">
					{sizeLabel(label)}{wb("尺寸 · 内容列表", " size · Content list")}
				</h3>
				<Item.Group aria-labelledby={`${id}-${pane}-${size}-title`}>
					{#each ["default", "outline", "muted"] as const as variant, index (variant)}
						{@const key = `${size}-${variant}`}
						<Item.Root
							role="listitem"
							{variant}
							size={size === "default" ? undefined : size}
							data-item-sample={key}
							class="min-w-0"
						>
							{#if index === 0}
								<Item.Media variant="icon"><FileTextIcon aria-hidden="true" /></Item.Media>
							{:else if index === 1}
								<Item.Media variant="image"><img src="/avatars/02.png" alt="" /></Item.Media>
							{:else}
								<Item.Media>
									<Avatar.Root size={size === "xs" ? "sm" : "default"}>
										<Avatar.Image src="/avatars/01.png" alt="" />
										<Avatar.Fallback>{wb("林", "L")}</Avatar.Fallback>
									</Avatar.Root>
								</Item.Media>
							{/if}
							<Item.Content class="min-w-0">
								<Item.Title
									>{index === 0
										? wb("项目说明文档", "Project notes")
										: index === 1
											? wb("设计参考图片", "Design reference image")
											: wb("林晓 · 设计成员", "Xiao Lin · Designer")}</Item.Title
								>
								<Item.Description>
									{index === 0
										? wb(
												"用于讨论布局、内容层次与交付约定。较长说明沿用组件自身的两行截断，不更改文字层次。",
												"Discuss layout, content hierarchy, and handoff guidelines. The component truncates this longer description to two lines without changing its typography.",
											)
										: index === 1
											? wb(
													"本地图片媒体，尺寸与裁切保持当前样式。",
													"Local image. Size and cropping follow the current style.",
												)
											: wb(
													"负责项目体验与视觉规范，头像由 Avatar 编辑器统一调整。",
													"Leads project experience and visual guidelines. Change avatar geometry in the Avatar editor.",
												)}
								</Item.Description>
							</Item.Content>
							<Item.Actions>
								<Button
									size="sm"
									variant="outline"
									aria-label={workbenchChinese()
										? `${label}尺寸 · ${variant} · 切换标记`
										: `${sizeLabel(label)} · ${variant} · Toggle marker`}
									aria-pressed={demo[pane].includes(key)}
									onclick={() => mark(pane, key)}
									>{demo[pane].includes(key) ? wb("已标记", "Marked") : wb("标记", "Mark")}</Button
								>
							</Item.Actions>
						</Item.Root>
						{#if index < 2}<Item.Separator />{/if}
					{/each}
				</Item.Group>
			</section>
		{/each}
		<section class="min-w-0 space-y-3" aria-labelledby={`${id}-${pane}-composition-title`}>
			<h3 id={`${id}-${pane}-composition-title`} class="text-sm font-medium">
				{wb("完整分区与原生链接", "Full sections and native links")}
			</h3>
			<Item.Root variant="outline" class="min-w-0">
				<Item.Header
					><p class="text-xs text-muted-foreground">
						{wb("项目概览 · Header", "Project overview · Header")}
					</p></Item.Header
				>
				<Item.Content class="min-w-0">
					<Item.Title
						>{wb("保留内容与操作的独立层次", "Keep content and actions distinct")}</Item.Title
					>
					<Item.Description
						>{wb(
							"Header／Footer 与行同宽；它们的内部间距不受行密度旋钮影响。",
							"The header and footer span the row. Their internal spacing does not change with row density.",
						)}</Item.Description
					>
				</Item.Content>
				<Item.Footer
					><p class="text-xs text-muted-foreground">
						{wb("仅用于本地布局演示 · Footer", "Local layout demo only · Footer")}
					</p></Item.Footer
				>
			</Item.Root>
			<Item.Root variant="muted" size="sm" class="min-w-0">
				{#snippet child({ props })}
					<a {...props} href={`#${id}-${pane}-help`}>
						<Item.Content class="min-w-0"
							><Item.Title
								>{wb("查看本画布的列表说明", "Read the list notes in this canvas")}</Item.Title
							></Item.Content
						>
						<Item.Actions><ChevronRightIcon aria-hidden="true" /></Item.Actions>
					</a>
				{/snippet}
			</Item.Root>
		</section>
		<p role="status" class="text-sm text-muted-foreground">
			{wb("本画布已标记", "Rows marked in this canvas:")}
			{demo[pane].length}
			{wb("行，未保存业务数据。", ". No data was saved.")}
		</p>
	</div>
{/snippet}

<ComponentTuner spec={ITEM_SPEC} {canvas}>{@render children()}</ComponentTuner>
