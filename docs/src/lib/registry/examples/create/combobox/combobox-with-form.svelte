<script lang="ts">
	import { tick } from "svelte";
	import { toast } from "svelte-sonner";
	import * as Card from "$lib/registry/ui/card/index.js";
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
	let triggerRef = $state<HTMLButtonElement>(null!);

	const selectedValue = $derived(value || null);

	function closeAndFocusTrigger() {
		open = false;
		tick().then(() => {
			triggerRef?.focus();
		});
	}

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		const formData = new FormData(e.target as HTMLFormElement);
		const framework = formData.get("framework") as string;
		toast(
			previewCopy(`You selected ${framework} as your framework.`, `你选择了 ${framework} 框架。`)
		);
	}
</script>

<Example title="Form with Combobox">
	<Card.Root class="w-full max-w-sm" size="sm">
		<Card.Content>
			<form id="form-with-combobox" class="w-full" onsubmit={handleSubmit}>
				<Field.Group>
					<Field.Field>
						<Field.Label for="framework">{previewCopy("Framework", "框架")}</Field.Label>
						<div class="relative">
							<input type="hidden" name="framework" {value} />
							<Popover.Root bind:open>
								<Popover.Trigger bind:ref={triggerRef}>
									{#snippet child({ props })}
										<Button
											{...props}
											variant="outline"
											class="w-full justify-between font-normal"
											role="combobox"
											id="framework"
											aria-expanded={open}
											type="button"
											aria-describedby={undefined}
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
											<Command.Empty
												>{previewCopy("No items found.", "未找到匹配项。")}</Command.Empty
											>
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
						</div>
					</Field.Field>
				</Field.Group>
			</form>
		</Card.Content>
		<Card.Footer>
			<Button type="submit" form="form-with-combobox">{previewCopy("Submit", "提交")}</Button>
		</Card.Footer>
	</Card.Root>
</Example>
