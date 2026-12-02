<script lang="ts">
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { cn } from "$lib/utils.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"] as const;

	let open = $state(false);
	let openInvalid = $state(false);
	let values = $state<string[]>([frameworks[0], frameworks[1]]);
	let valuesInvalid = $state<string[]>([frameworks[0], frameworks[1], frameworks[2]]);

	function toggleValue(framework: (typeof frameworks)[number], target: "default" | "invalid") {
		const current = target === "default" ? values : valuesInvalid;
		const setter =
			target === "default" ? (v: string[]) => (values = v) : (v: string[]) => (valuesInvalid = v);
		setter(
			current.includes(framework) ? current.filter((v) => v !== framework) : [...current, framework]
		);
	}

	function removeValue(e: MouseEvent, framework: string, target: "default" | "invalid") {
		e.stopPropagation();
		if (target === "default") {
			values = values.filter((v) => v !== framework);
		} else {
			valuesInvalid = valuesInvalid.filter((v) => v !== framework);
		}
	}
</script>

<Example title="Combobox Multiple Invalid">
	<div class="flex flex-col gap-4">
		<Popover.Root bind:open>
			<Popover.Trigger>
				{#snippet child({ props })}
					<div
						{...props}
						role="combobox"
						aria-label={previewCopy("Select frameworks", "选择框架")}
						aria-expanded={open}
						aria-invalid={true}
						class="flex min-h-9 w-64 cursor-pointer flex-wrap items-center gap-1.5 rounded-md border border-input bg-background px-2.5 py-1.5 text-sm shadow-xs transition-colors focus-within:ring-1 focus-within:ring-inset aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/20 aria-invalid:ring-inset dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
					>
						{#each values as framework (framework)}
							<Badge
								variant="secondary"
								class="gap-1 pr-0.5"
								aria-label={previewCopy(`Remove ${framework}`, `移除 ${framework}`)}
								onclick={(e) => removeValue(e, framework, "default")}
							>
								{framework}
								<IconPlaceholder
									lucide="XIcon"
									tabler="IconX"
									hugeicons="Cancel01Icon"
									phosphor="XIcon"
									remixicon="RiCloseLine"
									class="size-3"
								/>
							</Badge>
						{/each}
					</div>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content class="w-64 p-0" align="start">
				<Command.Root>
					<Command.Input placeholder={previewCopy("Search framework...", "搜索框架…")} />
					<Command.List>
						<Command.Empty>{previewCopy("No items found.", "未找到匹配项。")}</Command.Empty>
						<Command.Group value="frameworks">
							{#each frameworks as framework (framework)}
								<Command.Item value={framework} onSelect={() => toggleValue(framework, "default")}>
									<IconPlaceholder
										lucide="CheckIcon"
										tabler="IconCheck"
										hugeicons="Tick02Icon"
										phosphor="CheckIcon"
										remixicon="RiCheckLine"
										class={cn(!values.includes(framework) && "text-transparent")}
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
			<Field.Label for="combobox-multiple-invalid">{previewCopy("Frameworks", "框架")}</Field.Label>
			<Popover.Root bind:open={openInvalid}>
				<Popover.Trigger>
					{#snippet child({ props })}
						<div
							{...props}
							role="combobox"
							aria-label={previewCopy("Select frameworks", "选择框架")}
							aria-expanded={openInvalid}
							aria-invalid={true}
							id="combobox-multiple-invalid"
							class="flex min-h-9 w-64 cursor-pointer flex-wrap items-center gap-1.5 rounded-md border border-input bg-background px-2.5 py-1.5 text-sm shadow-xs transition-colors focus-within:ring-1 focus-within:ring-inset aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/20 aria-invalid:ring-inset dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40"
						>
							{#each valuesInvalid as framework (framework)}
								<Badge
									variant="secondary"
									class="gap-1 pr-0.5"
									aria-label={previewCopy(`Remove ${framework}`, `移除 ${framework}`)}
									onclick={(e) => removeValue(e, framework, "invalid")}
								>
									{framework}
									<IconPlaceholder
										lucide="XIcon"
										tabler="IconX"
										hugeicons="Cancel01Icon"
										phosphor="XIcon"
										remixicon="RiCloseLine"
										class="size-3"
									/>
								</Badge>
							{/each}
						</div>
					{/snippet}
				</Popover.Trigger>
				<Popover.Content class="w-64 p-0" align="start">
					<Command.Root>
						<Command.Input placeholder={previewCopy("Search framework...", "搜索框架…")} />
						<Command.List>
							<Command.Empty>{previewCopy("No items found.", "未找到匹配项。")}</Command.Empty>
							<Command.Group value="frameworks">
								{#each frameworks as framework (framework)}
									<Command.Item
										value={framework}
										onSelect={() => toggleValue(framework, "invalid")}
									>
										<IconPlaceholder
											lucide="CheckIcon"
											tabler="IconCheck"
											hugeicons="Tick02Icon"
											phosphor="CheckIcon"
											remixicon="RiCheckLine"
											class={cn(!valuesInvalid.includes(framework) && "text-transparent")}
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
				>{previewCopy(
					"Please select at least one framework.",
					"请至少选择一个框架。"
				)}</Field.Description
			>
			<Field.Error
				errors={[{ message: previewCopy("This field is required.", "此项为必填项。") }]}
			/>
		</Field.Field>
	</div>
</Example>
