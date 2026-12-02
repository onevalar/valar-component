<script lang="ts">
	import Bot from "@lucide/svelte/icons/bot";
	import ChevronDown from "@lucide/svelte/icons/chevron-down";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<ButtonGroup.Root>
	<Button variant="outline">
		<Bot />
		Copilot
	</Button>
	<Popover.Root>
		<Popover.Trigger>
			{#snippet child({ props })}
				<Button
					{...props}
					variant="outline"
					size="icon"
					aria-label={chinese ? "打开弹出面板" : "Open Popover"}
				>
					<ChevronDown />
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content align="end" class="rounded-xl p-0 text-sm">
			<div class="px-4 py-3">
				<div class="text-sm font-medium">{chinese ? "智能体任务" : "Agent Tasks"}</div>
			</div>
			<Separator />
			<div class="p-4 text-sm *:[p:not(:last-child)]:mb-2">
				<Textarea
					placeholder={chinese ? "用自然语言描述任务。" : "Describe your task in natural language."}
					class="mb-4 resize-none"
				/>
				<p class="font-medium">
					{chinese ? "使用 Copilot 开始新任务" : "Start a new task with Copilot"}
				</p>
				<p class="text-muted-foreground">
					{chinese
						? "用自然语言描述任务。Copilot 将在后台处理并创建拉取请求，供你审阅。"
						: "Describe your task in natural language. Copilot will work in the background and open a pull request for your review."}
				</p>
			</div>
		</Popover.Content>
	</Popover.Root>
</ButtonGroup.Root>
