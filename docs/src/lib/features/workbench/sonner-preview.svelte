<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import { onDestroy, tick, untrack } from "svelte";
	import { toast } from "svelte-sonner";
	import { SvelteSet } from "svelte/reactivity";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Toaster from "$lib/registry/ui/sonner/sonner.svelte";
	import type { SonnerPreviewUpdate } from "./sonner-tuning.js";

	let {
		state: previewState,
		onApplied,
	}: {
		state: SonnerPreviewUpdate;
		onApplied: (revision: number) => void;
	} = $props();
	let result = $state(wb("尚未执行通知操作", "No notification action yet"));
	let sequence = 0;
	let active = true;
	const timers = new SvelteSet<ReturnType<typeof setTimeout>>();
	const nextId = () => `sonner-preview-${++sequence}`;
	function later(callback: () => void, delay: number) {
		const timer = setTimeout(() => {
			timers.delete(timer);
			if (active) callback();
		}, delay);
		timers.add(timer);
	}
	function clear() {
		for (const timer of timers) clearTimeout(timer);
		timers.clear();
		// This component is mounted only in a dedicated iframe JS realm, never the docs shell.
		toast.dismiss();
	}
	function example() {
		toast.success(wb("报告已保存", "Report saved"), {
			id: nextId(),
			description: wb(
				"已保存到本地草稿，可在通知中撤销。",
				"Saved to local drafts. Undo from this notification.",
			),
			duration: 30000,
			action: {
				label: wb("撤销", "Undo"),
				onClick: () => (result = wb("已撤销本地演示操作", "Local demo action undone")),
			},
		});
	}
	function replay(revision: number) {
		clear();
		result = wb(
			"修改参数会重新播放通知示例",
			"Changing a parameter replays the example notification",
		);
		// Let real Sonner finish dismiss/height removal before creating a different id.
		later(() => {
			example();
			void tick().then(() => {
				if (active && previewState.revision === revision) onApplied(revision);
			});
		}, 380);
	}
	function promiseExample() {
		const operation = new Promise<string>((resolve) =>
			later(() => resolve(wb("本地导出", "Local export")), 900),
		);
		toast.promise(operation, {
			id: nextId(),
			loading: wb("正在准备本地导出…", "Preparing local export…"),
			success: (name) => (workbenchChinese() ? `${name}已完成` : `${name} complete`),
			error: wb("本地导出未完成", "Local export did not finish"),
			duration: 30000,
		});
	}
	function updateExample() {
		const id = nextId();
		toast.loading(wb("正在检查本地草稿…", "Checking local draft…"), { id });
		later(
			() => toast.success(wb("草稿检查完成", "Draft check complete"), { id, duration: 30000 }),
			900,
		);
	}
	function semanticExamples() {
		toast.info(wb("链接已复制", "Link copied"), { id: nextId(), duration: 30000 });
		toast.warning(wb("离线草稿尚未同步", "Offline draft not synced"), {
			id: nextId(),
			duration: 30000,
		});
		toast.error(wb("本地导出未完成", "Local export did not finish"), {
			id: nextId(),
			duration: 30000,
		});
	}
	function unstyledExample() {
		toast(wb("无样式通知保留自身布局", "Unstyled notifications keep their own layout"), {
			unstyled: true,
			id: nextId(),
			duration: 30000,
		});
	}
	$effect(() => {
		const revision = previewState.revision;
		untrack(() => void replay(revision));
	});
	onDestroy(() => {
		active = false;
		clear();
	});
</script>

<section class="grid gap-3 p-4 text-sm" aria-label={wb("真实通知演示", "Live notification demo")}>
	<h1 class="font-medium">{wb("本地通知预览", "Local notification preview")}</h1>
	<p class="text-xs text-muted-foreground">
		{wb(
			"修改参数会重新播放通知示例。每侧使用独立通知环境，不影响站点通知；示例停留 30 秒。 Alt+T 聚焦并展开通知；悬停或展开时暂停计时，普通 Tab 聚焦不暂停。",
			"Changing a parameter replays the example. Each pane has its own notifications and does not affect the site. The example lasts 30 seconds. Alt+T focuses and expands the list; hovering or expanding pauses the timer, but ordinary Tab focus does not.",
		)}
	</p>
	<div class="flex flex-wrap gap-2">
		<Button variant="outline" size="sm" onclick={() => void replay(previewState.revision)}>
			{wb("重播示例", "Replay example")}
		</Button>
		<Button variant="outline" size="sm" onclick={semanticExamples}
			>{wb("语义通知", "Semantic notifications")}</Button
		>
		<Button variant="outline" size="sm" onclick={promiseExample}
			>{wb("本地 Promise", "Local promise")}</Button
		>
		<Button variant="outline" size="sm" onclick={updateExample}
			>{wb("同 ID 更新", "Update by ID")}</Button
		>
		<Button variant="outline" size="sm" onclick={unstyledExample}
			>{wb("无样式通知", "Unstyled notification")}</Button
		>
		<Button variant="outline" size="sm" onclick={clear}
			>{wb("清空通知", "Clear notifications")}</Button
		>
	</div>
	<p role="status" data-sonner-preview-result class="text-xs text-muted-foreground">{result}</p>
</section>

<Toaster
	theme={previewState.dark ? "dark" : "light"}
	containerAriaLabel={wb("通知", "Notifications")}
	closeButtonAriaLabel={wb("关闭通知", "Close notification")}
	position="bottom-center"
	richColors
	closeButton
/>
