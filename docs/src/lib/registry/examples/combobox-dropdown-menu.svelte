<script lang="ts">
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import EllipsisIcon from "@lucide/svelte/icons/ellipsis";
	import TagsIcon from "@lucide/svelte/icons/tags";
	import TrashIcon from "@lucide/svelte/icons/trash";
	import UserIcon from "@lucide/svelte/icons/user";
	import { tick } from "svelte";
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		createANewProject: "Create a new project",
		openMenu: "Open menu",
		actions: "Actions",
		assignTo: "Assign to...",
		setDueDate: "Set due date...",
		applyLabel: "Apply label",
		filterLabel: "Filter label...",
		noLabelFound: "No label found.",
		delete: "Delete",
		feature: "Feature",
		bug: "Bug",
		enhancement: "Enhancement",
		documentation: "Documentation",
		design: "Design",
		question: "Question",
		maintenance: "Maintenance",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const labels = [
		"feature",
		"bug",
		"enhancement",
		"documentation",
		"design",
		"question",
		"maintenance",
	] as const;
	const labelNames = $derived({
		feature: copy.feature,
		bug: copy.bug,
		enhancement: copy.enhancement,
		documentation: copy.documentation,
		design: copy.design,
		question: copy.question,
		maintenance: copy.maintenance,
	});

	let open = $state(false);
	let selectedLabel = $state<(typeof labels)[number]>("feature");
	let triggerRef = $state<HTMLButtonElement>(null!);

	// We want to refocus the trigger button when the user selects
	// an item from the list so users can continue navigating the
	// rest of the form with the keyboard.
	function closeAndFocusTrigger() {
		open = false;
		tick().then(() => {
			triggerRef.focus();
		});
	}
</script>

<div
	class="flex w-full flex-col items-start justify-between rounded-md border px-4 py-3 sm:flex-row sm:items-center"
>
	<p class="text-sm leading-none font-medium">
		<span class="me-2 rounded-lg bg-primary px-2 py-1 text-xs text-primary-foreground">
			{labelNames[selectedLabel]}
		</span>
		<span class="text-muted-foreground">{copy.createANewProject}</span>
	</p>
	<DropdownMenu.Root bind:open>
		<DropdownMenu.Trigger bind:ref={triggerRef}>
			{#snippet child({ props })}
				<Button variant="ghost" size="sm" {...props} aria-label={copy.openMenu}>
					<EllipsisIcon />
				</Button>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content class="w-[200px]" align="end">
			<DropdownMenu.Group>
				<DropdownMenu.Label>{copy.actions}</DropdownMenu.Label>
				<DropdownMenu.Item>
					<UserIcon class="me-2 size-4" />
					{copy.assignTo}
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<CalendarIcon class="me-2 size-4" />
					{copy.setDueDate}
				</DropdownMenu.Item>
				<DropdownMenu.Separator />
				<DropdownMenu.Sub>
					<DropdownMenu.SubTrigger>
						<TagsIcon class="me-2 size-4" />
						{copy.applyLabel}
					</DropdownMenu.SubTrigger>
					<DropdownMenu.SubContent class="p-0">
						<Command.Root value={selectedLabel}>
							<Command.Input autofocus placeholder={copy.filterLabel} />
							<Command.List>
								<Command.Empty>{copy.noLabelFound}</Command.Empty>
								<Command.Group>
									{#each labels as label (label)}
										<Command.Item
											value={label}
											keywords={[labelNames[label]]}
											onSelect={() => {
												selectedLabel = label;
												closeAndFocusTrigger();
											}}
										>
											{labelNames[label]}
										</Command.Item>
									{/each}
								</Command.Group>
							</Command.List>
						</Command.Root>
					</DropdownMenu.SubContent>
				</DropdownMenu.Sub>
				<DropdownMenu.Separator />
				<DropdownMenu.Item variant="destructive">
					<TrashIcon class="me-2 size-4" />
					{copy.delete}
					<DropdownMenu.Shortcut>⌘⌫</DropdownMenu.Shortcut>
				</DropdownMenu.Item>
			</DropdownMenu.Group>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</div>
