<script lang="ts">
	import { tick } from "svelte";
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"] as const;

	let open = $state(false);
	let value = $state("");
	let openInvalid = $state(false);
	let valueInvalid = $state("");
	let triggerRef = $state<HTMLButtonElement>(null!);
	let triggerRefInvalid = $state<HTMLButtonElement>(null!);

	const selectedValue = $derived(value || null);
	const selectedValueInvalid = $derived(valueInvalid || null);

	function closeAndFocusTrigger() {
		open = false;
		tick().then(() => {
			triggerRef?.focus();
		});
	}

	function closeAndFocusTriggerInvalid() {
		openInvalid = false;
		tick().then(() => {
			triggerRefInvalid?.focus();
		});
	}
</script>

<Example title="Invalid">
	<div class="flex flex-col gap-4">
		<Popover.Root bind:open>
			<Popover.Trigger bind:ref={triggerRef}>
				{#snippet child({ props })}
					<Button
						{...props}
						variant="outline"
						class="w-[200px] justify-between font-normal"
						role="combobox"
						aria-label={previewCopy("Select a framework", "选择框架")}
						aria-expanded={open}
						aria-invalid="true"
					>
						{selectedValue ?? previewCopy("Select a framework", "选择框架")}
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
					<Command.Input placeholder={previewCopy("Search framework...", "搜索框架…")} />
					<Command.List>
						<Command.Empty>{previewCopy("No items found.", "未找到匹配项。")}</Command.Empty>
						<Command.Group value="frameworks">
							{#each frameworks as framework (framework)}
								<Command.Item
									value={framework}
									onSelect={() => {
										value = framework;
										closeAndFocusTrigger();
									}}
								>
									<IconPlaceholder
										lucide="CheckIcon"
										tabler="IconCheck"
										hugeicons="Tick02Icon"
										phosphor="CheckIcon"
										remixicon="RiCheckLine"
										class={cn(value !== framework && "text-transparent")}
									/>
									{framework}
								</Command.Item>
							{/each}
						</Command.Group>
					</Command.List>
				</Command.Root>
			</Popover.Content>
		</Popover.Root>
		<Field.Field data-invalid>
			<Field.Label for="combobox-framework-invalid">{previewCopy("Framework", "框架")}</Field.Label>
			<Popover.Root bind:open={openInvalid}>
				<Popover.Trigger bind:ref={triggerRefInvalid}>
					{#snippet child({ props })}
						<Button
							{...props}
							variant="outline"
							class="w-[200px] justify-between font-normal"
							role="combobox"
							aria-expanded={openInvalid}
							aria-invalid
							id="combobox-framework-invalid"
						>
							{selectedValueInvalid ?? previewCopy("Select a framework", "选择框架")}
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
						<Command.Input placeholder={previewCopy("Search framework...", "搜索框架…")} />
						<Command.List>
							<Command.Empty>{previewCopy("No items found.", "未找到匹配项。")}</Command.Empty>
							<Command.Group value="frameworks">
								{#each frameworks as framework (framework)}
									<Command.Item
										value={framework}
										onSelect={() => {
											valueInvalid = framework;
											closeAndFocusTriggerInvalid();
										}}
									>
										<IconPlaceholder
											lucide="CheckIcon"
											tabler="IconCheck"
											hugeicons="Tick02Icon"
											phosphor="CheckIcon"
											remixicon="RiCheckLine"
											class={cn(valueInvalid !== framework && "text-transparent")}
										/>
										{framework}
									</Command.Item>
								{/each}
							</Command.Group>
						</Command.List>
					</Command.Root>
				</Popover.Content>
			</Popover.Root>
			<Field.Description
				>{previewCopy("Please select a valid framework.", "请选择有效的框架。")}</Field.Description
			>
			<Field.Error
				errors={[{ message: previewCopy("This field is required.", "此项为必填项。") }]}
			/>
		</Field.Field>
	</div>
</Example>
