<script lang="ts">
	import { tick } from "svelte";
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import { timezones, timezoneLabel } from "./timezones.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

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

<Example title="With Groups and Separator">
	<Popover.Root bind:open>
		<Popover.Trigger bind:ref={triggerRef}>
			{#snippet child({ props })}
				<Button
					{...props}
					variant="outline"
					class="w-[200px] justify-between font-normal"
					role="combobox"
					aria-label={previewCopy("Select a timezone", "选择时区")}
					aria-expanded={open}
				>
					{value ? timezoneLabel(value) : previewCopy("Select a timezone", "选择时区")}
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
		<Popover.Content class="w-[200px] p-0" align="start">
			<Command.Root>
				<Command.Input placeholder={previewCopy("Search timezone...", "搜索时区…")} />
				<Command.List>
					<Command.Empty>{previewCopy("No timezones found.", "未找到匹配的时区。")}</Command.Empty>
					{#each timezones as group (group.value)}
						<Command.Group heading={timezoneLabel(group.value)} value={group.value}>
							{#each group.items as item (item)}
								<Command.Item
									value={item}
									keywords={[timezoneLabel(item)]}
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
									{timezoneLabel(item)}
								</Command.Item>
							{/each}
						</Command.Group>
						<Command.Separator />
					{/each}
				</Command.List>
			</Command.Root>
		</Popover.Content>
	</Popover.Root>
</Example>
