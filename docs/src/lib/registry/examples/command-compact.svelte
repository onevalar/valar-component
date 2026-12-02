<script lang="ts">
	import CircleDotIcon from "@lucide/svelte/icons/circle-dot";
	import FlagIcon from "@lucide/svelte/icons/flag";
	import TagsIcon from "@lucide/svelte/icons/tags";
	import { onDestroy } from "svelte";
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		filterWork: "Filter work",
		workFilters: "Work filters",
		addFilter: "Add filter…",
		filterFields: "Filter fields",
		noMatchingFilters: "No matching filters.",
		issueFields: "Issue fields",
		status: "Status",
		priority: "Priority",
		labels: "Labels",
		team: "Team",
		loadingMoreFilters: "Loading more filters…",
		selectedValue: "Selected {value}",
		chooseAFilterField: "Choose a filter field",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let open = $state(false);
	let loading = $state(false);
	let selected = $state("");
	let timer: ReturnType<typeof setTimeout> | undefined;

	function handleOpenChange(next: boolean) {
		clearTimeout(timer);
		loading = next;
		if (!next) return;
		timer = setTimeout(() => {
			loading = false;
			timer = undefined;
		}, 700);
	}

	function select(value: string) {
		selected = value;
		open = false;
		handleOpenChange(false);
	}

	onDestroy(() => clearTimeout(timer));
</script>

<div class="flex flex-col items-center gap-3">
	<Popover.Root bind:open onOpenChange={handleOpenChange}>
		<Popover.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="outline">{copy.filterWork}</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content
			role="dialog"
			aria-label={copy.workFilters}
			appearance="surface"
			class="w-52 p-0"
		>
			<Command.Root appearance="compact" label={copy.workFilters}>
				<Command.Input placeholder={copy.addFilter} />
				<Command.List aria-label={copy.filterFields} aria-busy={loading}>
					{#if !loading}<Command.Empty>{copy.noMatchingFilters}</Command.Empty>{/if}
					<Command.Group heading={copy.issueFields}>
						<Command.Item
							value="Status"
							keywords={[copy.status]}
							onSelect={() => select(copy.status)}
						>
							<CircleDotIcon />
							<span>{copy.status}</span>
						</Command.Item>
						<Command.Item
							value="Priority"
							keywords={[copy.priority]}
							onSelect={() => select(copy.priority)}
						>
							<FlagIcon />
							<span>{copy.priority}</span>
						</Command.Item>
						{#if !loading}
							<Command.Item
								value="Labels"
								keywords={[copy.labels]}
								onSelect={() => select(copy.labels)}
							>
								<TagsIcon />
								<span>{copy.labels}</span>
							</Command.Item>
						{/if}
						<Command.Item value="Team" keywords={[copy.team]} disabled>
							<span>{copy.team}</span>
						</Command.Item>
					</Command.Group>
				</Command.List>
				{#if loading}
					<Command.Loading>{copy.loadingMoreFilters}</Command.Loading>
				{/if}
			</Command.Root>
		</Popover.Content>
	</Popover.Root>
	<p role="status" class="text-sm text-muted-foreground">
		{selected
			? copy.selectedValue.replace("{value}", () => String(selected))
			: copy.chooseAFilterField}
	</p>
</div>
