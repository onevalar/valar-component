<script lang="ts">
	import { tick } from "svelte";
	import { toast } from "svelte-sonner";
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"] as const;

	let dialogOpen = $state(false);
	let comboboxOpen = $state(false);
	let value = $state("");
	let triggerRef = $state<HTMLButtonElement>(null!);

	const selectedValue = $derived(value || null);

	function closeAndFocusTrigger() {
		comboboxOpen = false;
		tick().then(() => {
			triggerRef?.focus();
		});
	}
</script>

<Example title="Combobox in Dialog">
	<Dialog.Root bind:open={dialogOpen}>
		<Dialog.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" {...props}>{previewCopy("Open Dialog", "打开对话框")}</Button>
			{/snippet}
		</Dialog.Trigger>
		<Dialog.Content class="sm:max-w-[425px]" closeLabel={previewCopy("Close", "关闭")}>
			<Dialog.Header>
				<Dialog.Title>{previewCopy("Select Framework", "选择框架")}</Dialog.Title>
				<Dialog.Description>
					{previewCopy(
						"Choose your preferred framework from the list below.",
						"从下方列表中选择你偏好的框架。"
					)}
				</Dialog.Description>
			</Dialog.Header>
			<Field.Field>
				<Field.Label for="framework-dialog" class="sr-only"
					>{previewCopy("Framework", "框架")}</Field.Label
				>
				<Popover.Root bind:open={comboboxOpen}>
					<Popover.Trigger bind:ref={triggerRef}>
						{#snippet child({ props })}
							<Button
								{...props}
								variant="outline"
								class="w-full justify-between font-normal"
								role="combobox"
								aria-expanded={comboboxOpen}
								type="button"
								id="framework-dialog"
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
					<Popover.Content class="w-(--bits-popover-anchor-width) p-0" align="start">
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
			</Field.Field>
			<Dialog.Footer>
				<Dialog.Close>
					{#snippet child({ props })}
						<Button variant="outline" {...props}>{previewCopy("Cancel", "取消")}</Button>
					{/snippet}
				</Dialog.Close>
				<Button
					type="button"
					onclick={() => {
						toast(previewCopy("Framework selected.", "已选择框架。"));
						dialogOpen = false;
					}}
				>
					{previewCopy("Confirm", "确认")}
				</Button>
			</Dialog.Footer>
		</Dialog.Content>
	</Dialog.Root>
</Example>
