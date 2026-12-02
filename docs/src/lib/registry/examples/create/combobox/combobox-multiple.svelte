<script lang="ts">
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { cn } from "$lib/utils.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"] as const;

	let open = $state(false);
	let values = $state<string[]>([frameworks[0]]);

	function toggleValue(framework: (typeof frameworks)[number]) {
		values = values.includes(framework)
			? values.filter((v) => v !== framework)
			: [...values, framework];
	}

	function removeValue(e: MouseEvent, framework: string) {
		e.stopPropagation();
		values = values.filter((v) => v !== framework);
	}
</script>

<Example title="Combobox Multiple">
	<Popover.Root bind:open>
		<Popover.Trigger>
			{#snippet child({ props })}
				<div
					{...props}
					role="combobox"
					aria-label={previewCopy("Select frameworks", "选择框架")}
					aria-expanded={open}
					class="flex min-h-9 w-64 cursor-pointer flex-wrap items-center gap-1.5 rounded-md border border-input bg-background px-2.5 py-1.5 text-sm shadow-xs transition-colors focus-within:ring-1 focus-within:ring-ring focus-within:ring-inset"
				>
					{#each values as framework (framework)}
						<Badge
							variant="secondary"
							class="gap-1 pr-0.5"
							aria-label={previewCopy(`Remove ${framework}`, `移除 ${framework}`)}
							onclick={(e) => removeValue(e, framework)}
							onkeydown={(e) =>
								e.key === "Enter" && removeValue(e as unknown as MouseEvent, framework)}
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
					<span class="flex-1 py-1 text-sm text-muted-foreground"
						>{previewCopy("Select frameworks...", "选择框架…")}</span
					>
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
							<Command.Item value={framework} onSelect={() => toggleValue(framework)}>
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
</Example>
