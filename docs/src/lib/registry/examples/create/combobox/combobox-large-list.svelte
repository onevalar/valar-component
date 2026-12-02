<script lang="ts">
	import { tick } from "svelte";
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const largeListItems = Array.from({ length: 100 }, (_, i) => `Item ${i + 1}`);

	function itemLabel(item: string) {
		return previewCopy(item, `选项 ${item.slice(5)}`);
	}

	let open = $state(false);
	let value = $state("");
	let triggerRef = $state<HTMLButtonElement>(null!);

	function closeAndFocusTrigger() {
		open = false;
		tick().then(() => {
			triggerRef?.focus();
		});
	}
</script>

<Example title="Large List (100 items)">
	<Popover.Root bind:open>
		<Popover.Trigger bind:ref={triggerRef}>
			{#snippet child({ props })}
				<Button
					{...props}
					variant="outline"
					class="w-[200px] justify-between font-normal"
					role="combobox"
					aria-label={previewCopy("Search from 100 items", "从 100 个选项中搜索")}
					aria-expanded={open}
				>
					{value ? itemLabel(value) : previewCopy("Search from 100 items", "从 100 个选项中搜索")}
					<IconPlaceholder
						lucide="ChevronDownIcon"
						tabler="IconChevronDown"
						hugeicons="ArrowDown01Icon"
						phosphor="CaretDownIcon"
						remixicon="RiArrowDownSLine"
						class="size-4 text-muted-foreground opacity-50"
					/>
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content class="max-h-72 w-[200px] p-0" align="start">
			<Command.Root>
				<Command.Input placeholder={previewCopy("Search...", "搜索…")} />
				<Command.List>
					<Command.Empty>{previewCopy("No items found.", "未找到匹配项。")}</Command.Empty>
					<Command.Group value="items">
						{#each largeListItems as item (item)}
							<Command.Item
								value={item}
								keywords={[itemLabel(item)]}
								onSelect={() => {
									value = item;
									closeAndFocusTrigger();
								}}
							>
								<IconPlaceholder
									lucide="CheckIcon"
									tabler="IconCheck"
									hugeicons="Tick02Icon"
									phosphor="CheckIcon"
									remixicon="RiCheckLine"
									class={cn(value !== item && "text-transparent")}
								/>
								{itemLabel(item)}
							</Command.Item>
						{/each}
					</Command.Group>
				</Command.List>
			</Command.Root>
		</Popover.Content>
	</Popover.Root>
</Example>
