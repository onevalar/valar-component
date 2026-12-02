<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import CircleAlertIcon from "@lucide/svelte/icons/circle-alert";
	import InfoIcon from "@lucide/svelte/icons/info";
	import * as Alert from "$lib/registry/ui/alert/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { ALERT_SPEC } from "./alert-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	let undone = $state({ current: false, before: false });
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-6 p-4 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"静态样式示例使用有名称的 region，避免调参时重复警报。图标横向间距、操作区右侧预留和定位沿用组件库。",
				"These static examples use named regions so changing a setting does not repeatedly announce an alert. Icon spacing and action positioning follow the component defaults.",
			)}
		</p>
		<Alert.Root role="region" aria-labelledby={`${id}-${pane}-plain`}>
			<Alert.Title id={`${id}-${pane}-plain`}
				>{wb("预览环境已准备好", "Preview is ready")}</Alert.Title
			>
			<Alert.Description>
				{wb(
					"这是一条没有图标的普通说明。修改留白不会改变文字、边框和背景所使用的语义颜色。",
					"This notice has no icon. Changing the padding does not change the semantic colors of its text, border, or background.",
				)}
			</Alert.Description>
		</Alert.Root>
		<Alert.Root role="region" aria-labelledby={`${id}-${pane}-action`} data-alert-action-sample>
			<InfoIcon aria-hidden="true" />
			<Alert.Title id={`${id}-${pane}-action`}>
				{undone[pane]
					? wb("已撤销示例操作", "Example action undone")
					: wb("示例项目已归档", "Example project archived")}
			</Alert.Title>
			<Alert.Description>
				{wb(
					"操作按钮只切换本画布的演示状态，不提交请求；并排比较中的另一侧保持独立。",
					"The button changes this pane only. It sends no request and does not affect the comparison pane.",
				)}
			</Alert.Description>
			<Alert.Action>
				<Button size="xs" variant="outline" onclick={() => (undone[pane] = !undone[pane])}>
					{undone[pane] ? wb("重置", "Reset") : wb("撤销", "Undo")}
				</Button>
			</Alert.Action>
		</Alert.Root>
		<Alert.Root variant="destructive" role="region" aria-labelledby={`${id}-${pane}-error`}>
			<CircleAlertIcon aria-hidden="true" />
			<Alert.Title id={`${id}-${pane}-error`}
				>{wb("无法保存这份较长的项目说明", "Could not save the project description")}</Alert.Title
			>
			<Alert.Description>
				<p>
					{wb(
						"请检查必填内容后重试。此示例保留多段说明，让窄画布和大留白下的自然换行也能被检查。",
						"Check the required fields and try again. The two paragraphs show how text wraps on a narrow canvas or with extra padding.",
					)}
				</p>
				<p>
					<a href={`#${id}-${pane}-details`}>{wb("查看处理说明", "Read the handling notes")}</a>{wb(
						"，不会执行真实保存或删除操作。",
						". This example does not save or delete anything.",
					)}
				</p>
			</Alert.Description>
		</Alert.Root>
		<Alert.Root variant="destructive" role="region" aria-labelledby={`${id}-${pane}-title-only`}>
			<Alert.Title id={`${id}-${pane}-title-only`}
				>{wb(
					"仅标题的危险提示，没有图标或说明",
					"Title-only warning with no icon or description",
				)}</Alert.Title
			>
		</Alert.Root>
		<p
			id={`${id}-${pane}-details`}
			tabindex="-1"
			class="text-xs text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
		>
			{wb(
				"处理说明：真实页面应按信息紧急程度选择播报语义；本画布不改变 Alert 默认的 role。",
				"Handling notes: choose announcement semantics based on urgency. This canvas does not change Alert’s default role.",
			)}
		</p>
	</div>
{/snippet}

<ComponentTuner spec={ALERT_SPEC} {canvas}>{@render children()}</ComponentTuner>
