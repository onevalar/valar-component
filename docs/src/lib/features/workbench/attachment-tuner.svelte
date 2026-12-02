<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import FileIcon from "@lucide/svelte/icons/file-text";
	import RetryIcon from "@lucide/svelte/icons/rotate-cw";
	import XIcon from "@lucide/svelte/icons/x";
	import { onDestroy, type Snippet } from "svelte";
	import { SvelteMap } from "svelte/reactivity";
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { NativeSelect, NativeSelectOption } from "$lib/registry/ui/native-select/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { ATTACHMENT_SPEC } from "./attachment-tuning.js";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	const sizes = ["default", "sm", "xs"] as const;
	const initial = ["idle", "uploading", "processing", "error", "done"] as const;
	const descriptions = {
		idle: wb("等待上传", "Waiting to upload"),
		uploading: wb("正在上传 · 64%", "Uploading · 64%"),
		processing: wb("正在解析文件", "Processing file"),
		error: wb("上传失败：连接中断，请重试", "Upload failed: connection lost. Try again."),
		done: wb("已上传 · 820 KB", "Uploaded · 820 KB"),
	};
	const createPane = () => ({
		orientation: "horizontal" as "horizontal" | "vertical",
		align: "start" as "start" | "end",
		composition: "both",
		image: false,
		files: sizes.flatMap(() =>
			initial.map((state) => ({ state: state as Attachment.AttachmentState, removed: false })),
		),
		feedback: wb(
			"本地附件演示，不会上传文件。",
			"Local attachment demo. No files will be uploaded.",
		),
	});
	let panes = $state({ current: createPane(), before: createPane() });
	const timers = new SvelteMap<string, ReturnType<typeof setTimeout>>();
	function retry(pane: "current" | "before", index: number) {
		const key = `${pane}-${index}`;
		clearTimeout(timers.get(key));
		panes[pane].files[index].state = "uploading";
		panes[pane].feedback = wb("正在本地模拟上传…", "Simulating an upload locally…");
		timers.set(
			key,
			setTimeout(() => {
				panes[pane].files[index].state = "processing";
				timers.set(
					key,
					setTimeout(() => {
						panes[pane].files[index].state = "done";
						panes[pane].feedback = wb(
							"重试成功，附件已就绪。",
							"Retry succeeded. Attachment ready.",
						);
						timers.delete(key);
					}, 600),
				);
			}, 600),
		);
	}
	function remove(pane: "current" | "before", index: number) {
		clearTimeout(timers.get(`${pane}-${index}`));
		timers.delete(`${pane}-${index}`);
		panes[pane].files[index].removed = true;
		panes[pane].feedback = wb(
			"已移除本地演示附件，可恢复。",
			"Demo attachment removed. You can restore it.",
		);
	}
	function reset(pane: "current" | "before") {
		for (const [key, timer] of timers)
			if (key.startsWith(`${pane}-`)) {
				clearTimeout(timer);
				timers.delete(key);
			}
		panes[pane].files = createPane().files;
		panes[pane].feedback = wb("已恢复全部附件。", "All attachments restored.");
	}
	onDestroy(() => {
		for (const timer of timers.values()) clearTimeout(timer);
	});
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-6 p-4 md:p-6">
		<div class="flex flex-wrap items-center gap-3 text-sm">
			<label for={`${id}-${pane}-orientation`}>{wb("排列", "Layout")}</label>
			<NativeSelect id={`${id}-${pane}-orientation`} size="sm" bind:value={panes[pane].orientation}>
				<NativeSelectOption value="horizontal"
					>{wb("横向附件", "Horizontal attachments")}</NativeSelectOption
				>
				<NativeSelectOption value="vertical"
					>{wb("纵向附件", "Vertical attachments")}</NativeSelectOption
				>
			</NativeSelect>
			<label for={`${id}-${pane}-composition`}>{wb("组成", "Contents")}</label>
			<NativeSelect id={`${id}-${pane}-composition`} size="sm" bind:value={panes[pane].composition}>
				<NativeSelectOption value="both">{wb("媒体与文字", "Media and text")}</NativeSelectOption>
				<NativeSelectOption value="content">{wb("只有文字", "Text only")}</NativeSelectOption>
				<NativeSelectOption value="media">{wb("只有媒体", "Media only")}</NativeSelectOption>
				<NativeSelectOption value="empty"
					>{wb("空壳（不应添加留白）", "Empty shell (no added padding)")}</NativeSelectOption
				>
			</NativeSelect>
			<Button
				variant="outline"
				onclick={() => (panes[pane].align = panes[pane].align === "start" ? "end" : "start")}
				>{wb("切换消息左右", "Switch message side")}</Button
			>
			<Button
				variant="outline"
				aria-pressed={panes[pane].image}
				onclick={() => (panes[pane].image = !panes[pane].image)}
				>{wb("图片／文件媒体", "Image / file media")}</Button
			>
			<Button variant="outline" onclick={() => reset(pane)}
				>{wb("恢复附件", "Restore attachments")}</Button
			>
		</div>
		<Message.Root align={panes[pane].align}>
			<Message.Content>
				<Message.Header>{wb("林然 · 附件交接", "Ran Lin · Attachment handoff")}</Message.Header>
				<Bubble.Root variant="muted"
					><Bubble.Content
						>{wb(
							"这是三种尺寸的文件列表。请检查上传失败、重试和移除；横向滚动不会撑宽消息。",
							"Compare files at three sizes. Try retrying or removing a failed upload; horizontal scrolling should stay inside the message.",
						)}</Bubble.Content
					></Bubble.Root
				>
				{#each sizes as size, sizeIndex (size)}
					<section
						class="grid min-w-0 gap-2"
						aria-label={workbenchChinese()
							? `${size} 附件五状态`
							: `Five attachment states: ${size}`}
					>
						<h3 class="text-xs text-muted-foreground">
							{size} · idle / uploading / processing / error / done
						</h3>
						<Attachment.Group>
							{#each initial as original, index (original)}
								{@const fileIndex = sizeIndex * initial.length + index}
								{@const file = panes[pane].files[fileIndex]}
								{#if !file.removed}
									<Attachment.Root {size} orientation={panes[pane].orientation} state={file.state}>
										{#if panes[pane].composition === "both" || panes[pane].composition === "media"}
											<Attachment.Media variant={panes[pane].image ? "image" : "icon"}
												>{#if panes[pane].image}<img
														src="/favicon.svg"
														alt={wb("Valar 标志预览", "Valar logo preview")}
													/>{:else if file.state === "uploading" || file.state === "processing"}<Spinner
														aria-label={wb("加载中", "Loading")}
													/>{:else}<FileIcon />{/if}</Attachment.Media
											>
										{/if}
										{#if panes[pane].composition === "both" || panes[pane].composition === "content"}
											<Attachment.Content
												><Attachment.Title
													>{wb("设计说明-", "Design-notes-")}{original}.pdf</Attachment.Title
												><Attachment.Description>{descriptions[file.state]}</Attachment.Description
												></Attachment.Content
											>
										{/if}
										<Attachment.Actions>
											{#if file.state === "error" || file.state === "idle"}<Attachment.Action
													aria-label={workbenchChinese()
														? `重试 ${size} 设计说明-${original}.pdf`
														: `Retry ${size} Design-notes-${original}.pdf`}
													onclick={() => retry(pane, fileIndex)}><RetryIcon /></Attachment.Action
												>{/if}
											<Attachment.Action
												aria-label={workbenchChinese()
													? `移除 ${size} 设计说明-${original}.pdf`
													: `Remove ${size} Design-notes-${original}.pdf`}
												onclick={() => remove(pane, fileIndex)}><XIcon /></Attachment.Action
											>
										</Attachment.Actions>
										<Attachment.Trigger
											aria-label={workbenchChinese()
												? `预览 ${size} 设计说明-${original}.pdf`
												: `Preview ${size} Design-notes-${original}.pdf`}
											onclick={() =>
												(panes[pane].feedback = workbenchChinese()
													? `已预览 ${size} 设计说明-${original}.pdf（本地演示）。`
													: `Previewed ${size} Design-notes-${original}.pdf locally.`)}
										/>
									</Attachment.Root>
								{/if}
							{/each}
						</Attachment.Group>
					</section>
				{/each}
				<Message.Footer>{wb("10:24 · 仅本地模拟", "10:24 · Local simulation only")}</Message.Footer>
			</Message.Content>
		</Message.Root>
		<p role="status" class="text-xs text-muted-foreground">{panes[pane].feedback}</p>
	</div>
{/snippet}

<ComponentTuner spec={ATTACHMENT_SPEC} {canvas}>{@render children()}</ComponentTuner>
