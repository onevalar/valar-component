<script lang="ts">
	import ArrowDownIcon from "@lucide/svelte/icons/arrow-down";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div
	class="relative mx-auto flex w-full max-w-sm flex-col gap-3 rounded-lg border-[0.5px] border-border bg-card px-3 pt-3 pb-11"
>
	<Message.Root align="end">
		<Message.Content>
			<Bubble.Root align="end">
				<Bubble.Content class="text-xs leading-relaxed">
					{zh ? "检查浅深主题下的焦点轮廓。" : "Check focus outlines in light and dark themes."}
				</Bubble.Content>
			</Bubble.Root>
		</Message.Content>
	</Message.Root>
	<Message.Root>
		<Message.Content>
			<Bubble.Root variant="ghost">
				<Bubble.Content class="text-xs leading-relaxed text-foreground">
					{zh
						? "所有表单与按钮已改为内嵌 1 px 焦点描边，不再溢出容器边界。"
						: "All inputs and buttons now use a 1 px inset focus outline with no outer ring overflow."}
				</Bubble.Content>
			</Bubble.Root>
		</Message.Content>
	</Message.Root>
	<div
		aria-hidden="true"
		class="pointer-events-none absolute bottom-2.5 left-1/2 flex size-6 -translate-x-1/2 items-center justify-center rounded-full border-[0.5px] border-border bg-background text-muted-foreground shadow-xs"
	>
		<ArrowDownIcon class="size-3.5" />
	</div>
</div>
