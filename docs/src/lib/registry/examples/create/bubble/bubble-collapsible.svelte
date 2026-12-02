<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { getLocale } from "$lib/i18n/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const text = $derived(
		previewCopy(
			`The accessibility review found two focus states that were visually too subtle in dark mode.

I checked the dialog, menu, and drawer paths because each one renders focusable controls inside a layered surface.

The dialog and drawer are fine. The menu needs the hover and focus tokens split so keyboard focus stays visible when the pointer is not involved.

I also recommend keeping the change in the style file instead of the primitive so the other themes can choose their own focus treatment later.`,
			`无障碍检查发现，在深色模式下，有两种焦点状态不够醒目。

我检查了对话框、菜单和抽屉，因为它们都会在浮层中呈现可聚焦的控件。

对话框和抽屉都没有问题。菜单需要分开设置悬停和焦点的样式变量，这样即使不移动鼠标，用键盘操作时也能看清焦点位置。

建议只调整样式文件，不要修改底层组件。这样其他主题以后仍然可以选择自己的焦点样式。`
		)
	);

	const previewLength = $derived(getLocale() === "zh" ? 75 : 180);
	const isLong = $derived(text.length > previewLength);
	const preview = $derived(`${text.slice(0, previewLength)}...`);

	let open = $state(false);
</script>

<Example title="Collapsible">
	<div class="flex w-full max-w-md flex-col gap-8">
		<Collapsible.Root bind:open>
			<Bubble.Root variant="muted" align="end">
				<Bubble.Content class="whitespace-pre-line">
					<div>{open || !isLong ? text : preview}</div>
					{#if isLong}
						<Collapsible.Trigger>
							{#snippet child({ props })}
								<Button variant="link" class="gap-1 p-0 text-muted-foreground" {...props}>
									{open ? previewCopy("Show less", "收起") : previewCopy("Show more", "展开")}
									<IconPlaceholder
										lucide="ChevronDownIcon"
										tabler="IconChevronDown"
										hugeicons="ArrowDown01Icon"
										phosphor="CaretDownIcon"
										remixicon="RiArrowDownSLine"
										data-icon="inline-end"
										class="group-data-open/button:rotate-180"
									/>
								</Button>
							{/snippet}
						</Collapsible.Trigger>
					{/if}
				</Bubble.Content>
			</Bubble.Root>
		</Collapsible.Root>
		<Bubble.Root variant="ghost">
			<Bubble.Content>
				<span class="whitespace-pre-wrap">
					{previewCopy(
						`Ghost bubbles work for assistant text and other content that should not be framed.

This is perfect for assistant messages that should not have a frame and can take the full width of the container.

Use this for content that needs the whole row.`,
						`无边框气泡适合助手回复，以及其他不需要边框的内容。

不需要外框的助手回复可以利用容器的全部宽度。

内容需要独占一行时，可以使用这种样式。`
					)}
				</span>
			</Bubble.Content>
		</Bubble.Root>
	</div>
</Example>
