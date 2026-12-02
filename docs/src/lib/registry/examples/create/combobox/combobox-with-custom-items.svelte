<script lang="ts">
	import { tick } from "svelte";
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import { countries } from "./countries.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	let open = $state(false);
	let value = $state<(typeof countries)[0] | null>(null);
	let triggerRef = $state<HTMLButtonElement>(null!);

	function closeAndFocusTrigger() {
		open = false;
		tick().then(() => {
			triggerRef?.focus();
		});
	}
</script>

<Example title="With Custom Item Rendering">
	<Popover.Root bind:open>
		<Popover.Trigger bind:ref={triggerRef}>
			{#snippet child({ props })}
				<Button
					{...props}
					variant="outline"
					class="w-[200px] justify-between font-normal"
					role="combobox"
					aria-label={previewCopy("Search countries...", "搜索国家或地区…")}
					aria-expanded={open}
				>
					{value?.label ?? previewCopy("Search countries...", "搜索国家或地区…")}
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
		<Popover.Content class="w-[280px] p-0" align="start">
			<Command.Root>
				<Command.Input placeholder={previewCopy("Search countries...", "搜索国家或地区…")} />
				<Command.List>
					<Command.Empty
						>{previewCopy("No countries found.", "未找到匹配的国家或地区。")}</Command.Empty
					>
					<Command.Group value="countries">
						{#each countries as country (country.code)}
							<Command.Item
								value={country.valueLabel}
								keywords={[country.label, country.continent, country.code]}
								onSelect={() => {
									value = country;
									closeAndFocusTrigger();
								}}
							>
								<IconPlaceholder
									lucide="CheckIcon"
									tabler="IconCheck"
									hugeicons="Tick02Icon"
									phosphor="CheckIcon"
									remixicon="RiCheckLine"
									class={cn(value?.code !== country.code && "text-transparent")}
								/>
								<Item.Root size="xs" class="p-0">
									<Item.Content>
										<Item.Title class="whitespace-nowrap">{country.label}</Item.Title>
										<Item.Description>
											{country.continent} ({country.code})
										</Item.Description>
									</Item.Content>
								</Item.Root>
							</Command.Item>
						{/each}
					</Command.Group>
				</Command.List>
			</Command.Root>
		</Popover.Content>
	</Popover.Root>
</Example>
