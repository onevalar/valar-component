<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import * as Accordion from "$lib/registry/ui/accordion/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { ACCORDION_SPEC } from "./accordion-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	let demo = $state({
		current: {
			single: "overview",
			multiple: ["overview", "settings"],
			singleNoted: false,
			multipleNoted: false,
		},
		before: {
			single: "overview",
			multiple: ["overview", "settings"],
			singleNoted: false,
			multipleNoted: false,
		},
	});
</script>

{#snippet items(pane: "current" | "before", mode: "single" | "multiple")}
	<Accordion.Item value="overview" id={`${id}-${pane}-${mode}-overview-item`}>
		<Accordion.Trigger level={4} id={`${id}-${pane}-${mode}-overview-trigger`}>
			{wb("如何按需查看项目说明？", "How do I read the project notes?")}
		</Accordion.Trigger>
		<Accordion.Content id={`${id}-${pane}-${mode}-overview-content`}>
			<p>
				{wb(
					"这里默认展开，便于比较标题与正文的对齐。折叠区域适合放置常见问题和补充说明；用户必须先看到的重要信息应直接呈现，而不是藏在折叠项内。",
					"This section starts open so you can compare heading and body alignment. Use collapsible sections for FAQs and extra details, not information everyone needs to see.",
				)}
			</p>
			<p>
				{wb(
					"这是一段较长的补充说明，用来检查窄画布下的多行换行与自然高度。调整横向留白只改变标题和内容外层，不改变段落之间的间距，也不会重写内部按钮或链接的样式。",
					"This longer paragraph shows how content wraps on a narrow canvas. Adjusting horizontal padding moves the heading and content together without changing paragraph spacing or the styles of nested buttons and links.",
				)}
				<a href={`#${id}-${pane}-keyboard-help`}
					>{wb("查看本画布的键盘说明", "Read the keyboard instructions for this canvas")}</a
				>{wb("。", ".")}
			</p>
		</Accordion.Content>
	</Accordion.Item>
	<Accordion.Item value="settings" id={`${id}-${pane}-${mode}-settings-item`}>
		<Accordion.Trigger level={4} id={`${id}-${pane}-${mode}-settings-trigger`}>
			{wb("展开后可以操作内部控件吗？", "Can I use the controls inside an open section?")}
		</Accordion.Trigger>
		<Accordion.Content id={`${id}-${pane}-${mode}-settings-content`}>
			<p>
				{wb(
					"可以。用 Tab 进入链接或按钮；下面的真实 Button 只更新这一侧、这一组的本地演示反馈。",
					"Yes. Tab to a link or button. The button below changes the status of this group in this pane only.",
				)}
			</p>
			<Button
				type="button"
				size="sm"
				onclick={() => {
					if (mode === "single") demo[pane].singleNoted = !demo[pane].singleNoted;
					else demo[pane].multipleNoted = !demo[pane].multipleNoted;
				}}
			>
				{wb("切换演示标记", "Toggle demo marker")}
			</Button>
			<p role="status" class="mt-3 text-muted-foreground">
				{(mode === "single" ? demo[pane].singleNoted : demo[pane].multipleNoted)
					? wb(
							"已标记本组演示，没有保存设置或执行外部操作。",
							"Marked this group. No settings were saved and no external action was performed.",
						)
					: wb("尚未标记本组演示。", "This group is not marked.")}
			</p>
		</Accordion.Content>
	</Accordion.Item>
	<Accordion.Item value="disabled" disabled id={`${id}-${pane}-${mode}-disabled-item`}>
		<Accordion.Trigger level={4} id={`${id}-${pane}-${mode}-disabled-trigger`}>
			{wb("暂不可用的设置（禁用项）", "Unavailable setting (disabled)")}
		</Accordion.Trigger>
		<Accordion.Content id={`${id}-${pane}-${mode}-disabled-content`}>
			<p>{wb("此项当前不可展开。", "This item cannot be expanded.")}</p>
		</Accordion.Content>
	</Accordion.Item>
{/snippet}

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-8 p-4 md:p-6">
		<p id={`${id}-${pane}-keyboard-help`} class="text-xs text-muted-foreground">
			{wb(
				"用方向键、Home／End 在标题间移动，Enter／Space 展开或收起；禁用项会跳过。Tab 可以进入内容中的真实链接与按钮。两侧展开与演示标记互不影响，不执行外部操作。",
				"Use the arrow keys or Home and End to move between headings, and Enter or Space to toggle one. Disabled items are skipped. Tab reaches the links and buttons inside. Each pane keeps its own open sections and markers.",
			)}
		</p>
		<section class="min-w-0 space-y-3" aria-labelledby={`${id}-${pane}-single-title`}>
			<h3 id={`${id}-${pane}-single-title`} class="text-sm font-medium">
				{wb("单项展开 · 默认打开第一项", "Single selection · first item open")}
			</h3>
			<Accordion.Root
				type="single"
				bind:value={demo[pane].single}
				id={`${id}-${pane}-single`}
				aria-labelledby={`${id}-${pane}-single-title`}
				class="min-w-0 break-words"
			>
				{@render items(pane, "single")}
			</Accordion.Root>
		</section>
		<section class="min-w-0 space-y-3" aria-labelledby={`${id}-${pane}-multiple-title`}>
			<h3 id={`${id}-${pane}-multiple-title`} class="text-sm font-medium">
				{wb("多项展开 · 默认打开前两项", "Multiple selection · first two items open")}
			</h3>
			<Accordion.Root
				type="multiple"
				bind:value={demo[pane].multiple}
				id={`${id}-${pane}-multiple`}
				aria-labelledby={`${id}-${pane}-multiple-title`}
				class="min-w-0 break-words"
			>
				{@render items(pane, "multiple")}
			</Accordion.Root>
		</section>
	</div>
{/snippet}

<ComponentTuner spec={ACCORDION_SPEC} {canvas}>{@render children()}</ComponentTuner>
