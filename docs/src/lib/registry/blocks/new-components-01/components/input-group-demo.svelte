<script lang="ts">
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
	import CheckIcon from "@lucide/svelte/icons/check";
	import InfoIcon from "@lucide/svelte/icons/info";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<div class="grid w-full max-w-sm gap-6">
	<InputGroup.Root>
		<InputGroup.Input placeholder={chinese ? "搜索…" : "Search..."} />
		<InputGroup.Addon>
			<SearchIcon />
		</InputGroup.Addon>
		<InputGroup.Addon align="inline-end">{chinese ? "12 条结果" : "12 results"}</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Input placeholder="example.com" class="!ps-1" />
		<InputGroup.Addon>
			<InputGroup.Text>https://</InputGroup.Text>
		</InputGroup.Addon>
		<InputGroup.Addon align="inline-end">
			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet child({ props })}
						<InputGroup.Button {...props} size="icon-xs">
							<InfoIcon />
						</InputGroup.Button>
					{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content
					>{chinese ? "这是工具提示的内容。" : "This is content in a tooltip."}</Tooltip.Content
				>
			</Tooltip.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Textarea placeholder={chinese ? "提问、搜索或聊天…" : "Ask, Search or Chat..."} />
		<InputGroup.Addon align="block-end">
			<InputGroup.Button aria-label={chinese ? "添加" : "Add"} variant="outline" size="icon-xs">
				<PlusIcon />
			</InputGroup.Button>
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet child({ props })}
						<InputGroup.Button {...props} variant="ghost"
							>{chinese ? "自动" : "Auto"}</InputGroup.Button
						>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content side="top" align="start" class="[--radius:0.95rem]">
					<DropdownMenu.Item>{chinese ? "自动" : "Auto"}</DropdownMenu.Item>
					<DropdownMenu.Item>{chinese ? "智能体" : "Agent"}</DropdownMenu.Item>
					<DropdownMenu.Item>{chinese ? "手动" : "Manual"}</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
			<InputGroup.Text class="ms-auto">{chinese ? "已使用 52%" : "52% used"}</InputGroup.Text>
			<Separator orientation="vertical" class="data-vertical:h-4 data-vertical:self-auto" />
			<InputGroup.Button
				aria-label={chinese ? "发送" : "Send"}
				variant="default"
				size="icon-xs"
				disabled
			>
				<ArrowUpIcon />
			</InputGroup.Button>
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Input placeholder="@valar" />
		<InputGroup.Addon align="inline-end">
			<div
				class="flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground"
			>
				<CheckIcon class="size-3" />
			</div>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
