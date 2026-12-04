<script lang="ts">
	import TrashIcon from "@lucide/svelte/icons/trash";
	import { onDestroy, type Snippet } from "svelte";
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import { wb } from "$lib/features/workbench/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { ALERT_DIALOG_SPEC } from "./alert-dialog-tuning.js";
	let { children }: { children: Snippet } = $props();
	type Pane = "current" | "before";
	let state = $state({
		current: {
			open: true,
			inline: true,
			size: "default" as "default" | "sm",
			pending: false,
			error: false,
			success: false,
			canvas: null as HTMLDivElement | null,
		},
		before: {
			open: true,
			inline: true,
			size: "default" as "default" | "sm",
			pending: false,
			error: false,
			success: false,
			canvas: null as HTMLDivElement | null,
		},
	});
	const timers: Partial<Record<Pane, ReturnType<typeof setTimeout>>> = {};
	function changeOpen(pane: Pane, open: boolean) {
		clearTimeout(timers[pane]);
		state[pane].open = open;
		state[pane].pending = false;
		if (open) {
			state[pane].error = false;
			state[pane].success = false;
		}
	}
	function confirm(pane: Pane) {
		const retry = state[pane].error;
		state[pane].pending = true;
		timers[pane] = setTimeout(() => {
			state[pane].pending = false;
			if (retry) {
				changeOpen(pane, false);
				state[pane].success = true;
			} else state[pane].error = true;
		}, 600);
	}
	onDestroy(() => Object.values(timers).forEach(clearTimeout));
</script>

{#snippet canvas(pane: Pane)}
	<div class="flex flex-wrap items-center gap-2 border-b p-3">
		{#each ["default", "sm"] as const as size (size)}
			<Button
				size="sm"
				variant={state[pane].size === size ? "default" : "outline"}
				aria-pressed={state[pane].size === size}
				onclick={() => (state[pane].size = size)}
				>{size === "sm" ? wb("小尺寸", "Small size") : wb("默认尺寸", "Default size")}</Button
			>
		{/each}
		<Button
			size="sm"
			variant="outline"
			onclick={() => {
				state[pane].inline = !state[pane].inline;
				changeOpen(pane, state[pane].inline);
			}}
			>{state[pane].inline
				? wb("真实确认流程", "Try the confirmation dialog")
				: wb("返回内联画布", "Return to inline preview")}</Button
		>
		{#if state[pane].inline}<Button
				size="sm"
				variant="outline"
				onclick={() => changeOpen(pane, !state[pane].open)}
				>{state[pane].open
					? wb("关闭预览", "Close preview")
					: wb("打开预览", "Open preview")}</Button
			>{/if}
	</div>
	<p class="px-4 pt-3 text-xs text-muted-foreground">
		{wb(
			"内联画布不锁焦点，Esc交给编辑器；真实流程保留焦点与遮罩行为。首次确认模拟失败，再次确认成功，不发送请求或删除数据。",
			"The inline preview does not trap focus; Esc closes the editor. The dialog retains its focus and overlay behavior. The first confirmation simulates a failure; retry to succeed. No requests are sent or data deleted."
		)}
	</p>
	<div
		bind:this={state[pane].canvas}
		class:inline-canvas={state[pane].inline}
		class="min-w-0 p-4"
		data-alert-dialog-canvas
	>
		<AlertDialog.Root
			container={state[pane].canvas}
			bind:open={() => state[pane].open, (value) => changeOpen(pane, value)}
		>
			{#if !state[pane].inline}
				<AlertDialog.Trigger>
					{#snippet child({ props })}<Button {...props} variant="outline"
							>{wb("打开确认预览", "Open confirmation preview")}</Button
						>{/snippet}
				</AlertDialog.Trigger>
			{/if}
			<AlertDialog.Content
				size={state[pane].size}
				portalProps={{ disabled: true }}
				trapFocus={!state[pane].inline}
				preventScroll={!state[pane].inline}
				interactOutsideBehavior="ignore"
				escapeKeydownBehavior={state[pane].inline ? "defer-otherwise-ignore" : "close"}
				onOpenAutoFocus={(event) => {
					if (state[pane].inline) event.preventDefault();
				}}
				onEscapeKeydown={(event) => {
					if (state[pane].pending) event.preventDefault();
				}}
				onCloseAutoFocus={(event) => {
					if (state[pane].inline) event.preventDefault();
				}}
			>
				<AlertDialog.Header>
					<AlertDialog.Media><TrashIcon aria-hidden="true" /></AlertDialog.Media>
					<AlertDialog.Title
						>{wb("删除这个演示项目？", "Delete this demo project?")}</AlertDialog.Title
					>
					<AlertDialog.Description
						>{wb(
							"真实项目删除后无法撤销，成员将失去访问权限。这里仅模拟确认流程，不会删除任何数据。",
							"Deleting a real project cannot be undone and members would lose access. This demo only simulates confirmation; it does not delete anything."
						)}</AlertDialog.Description
					>
				</AlertDialog.Header>
				{#if state[pane].error}<p role="alert" class="text-sm text-destructive">
						{wb(
							"模拟保存失败，项目未删除。请重试或取消。",
							"Simulated save failed. The project was not deleted. Retry or cancel."
						)}
					</p>{/if}
				<AlertDialog.Footer>
					<AlertDialog.Cancel disabled={state[pane].pending}
						>{wb("取消", "Cancel")}</AlertDialog.Cancel
					>
					<AlertDialog.Action
						variant="destructive"
						loading={state[pane].pending}
						onclick={() => confirm(pane)}
					>
						{#if state[pane].pending}<Spinner
								aria-label={wb("正在模拟确认", "Simulating confirmation")}
							/>{/if}
						{state[pane].pending
							? wb("处理中…", "Processing…")
							: state[pane].error
								? wb("重试删除演示", "Retry demo deletion")
								: wb("删除演示项目", "Delete demo project")}
					</AlertDialog.Action>
				</AlertDialog.Footer>
			</AlertDialog.Content>
		</AlertDialog.Root>
		<p role="status" class="mt-3 text-sm text-muted-foreground">
			{state[pane].success
				? wb("演示确认成功，未删除实际数据。", "Demo confirmed. No real data was deleted.")
				: ""}
		</p>
	</div>
{/snippet}

<ComponentTuner spec={ALERT_DIALOG_SPEC} {canvas}>{@render children()}</ComponentTuner>

<style>
	.inline-canvas {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 440px;
		overflow: hidden;
		padding: 32px 16px;
	}
	.inline-canvas :global([data-slot="alert-dialog-overlay"]) {
		position: absolute;
	}
	.inline-canvas :global([data-slot="alert-dialog-content"]) {
		position: relative;
		top: auto;
		left: auto;
		translate: none;
	}
</style>
