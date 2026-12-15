<script lang="ts">
	import CircleIcon from "@lucide/svelte/icons/circle";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import ClipboardIcon from "@lucide/svelte/icons/clipboard";
	import CopyIcon from "@lucide/svelte/icons/copy";
	import TrashIcon from "@lucide/svelte/icons/trash";
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		issueDeleted: "Issue deleted",
		restoreSample: "Restore sample",
		issueVlr12: "Issue VLR-12",
		reviewDesignTokens: "Review design tokens",
		issueActions: "Issue actions",
		status: "Status",
		issueStatus: "Issue status",
		filter: "Filter…",
		filterStatuses: "Filter statuses",
		issueStatuses: "Issue statuses",
		noMatchingStatuses: "No matching statuses",
		copy: "Copy",
		copyIssueDetails: "Copy issue details",
		issueId: "Issue ID",
		issueTitle: "Issue title",
		delete: "Delete…",
		showIssueId: "Show issue ID",
		showIssueTitle: "Show issue title",
		deleteIssue: "Delete issue",
		rightClickTheRowOrPress: "Right-click the row or press Shift+F10.",
		deleteIssue2: "Delete issue?",
		deleteTheSampleIssueVlr12: "Delete the sample issue VLR-12.",
		cancel: "Cancel",
		todo: "Todo",
		inProgress: "In progress",
		done: "Done",
		issueIdVlr12: "Issue ID: VLR-12",
		issueTitleReviewDesignTokens: "Issue title: Review design tokens",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const statuses = ["Todo", "In progress", "Done"] as const;
	const statusLabels = $derived({
		Todo: copy.todo,
		"In progress": copy.inProgress,
		Done: copy.done,
	});
	let status = $state<(typeof statuses)[number]>("Todo");
	let feedback = $state("");
	let menuOpen = $state(false);
	let statusSearch = $state<HTMLInputElement | null>(null);
	let confirm = $state(false);
	let deleted = $state(false);
	let trigger = $state<HTMLElement | null>(null);
	let returnFocus = $state<HTMLElement | null>(null);
	let reset = $state<HTMLButtonElement | null>(null);

	function showDetail(value: "id" | "title") {
		feedback = value === "id" ? copy.issueIdVlr12 : copy.issueTitleReviewDesignTokens;
	}

	function requestDelete(origin: HTMLElement | null) {
		returnFocus = origin;
		confirm = true;
	}
</script>

<div class="grid w-full max-w-sm gap-3">
	{#if deleted}
		<p role="status" class="text-sm text-muted-foreground">{copy.issueDeleted}</p>
		<Button
			bind:ref={reset}
			size="sm"
			variant="outline"
			class="w-fit"
			onclick={() => {
				deleted = false;
				status = "Todo";
				feedback = "";
			}}
		>
			{copy.restoreSample}
		</Button>
	{:else}
		<ContextMenu.Root bind:open={menuOpen}>
			<ContextMenu.Trigger
				bind:ref={trigger}
				role="group"
				aria-label={copy.issueVlr12}
				tabindex={0}
				class="flex items-center justify-between gap-3 rounded-lg border p-3 text-sm focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring"
			>
				<span class="flex min-w-0 items-center gap-2">
					<span class="shrink-0 text-xs text-muted-foreground">VLR-12</span>
					<span class="truncate">{copy.reviewDesignTokens}</span>
				</span>
				<span class="shrink-0 text-xs text-muted-foreground">{statusLabels[status]}</span>
			</ContextMenu.Trigger>
			<ContextMenu.Content
				aria-label={copy.issueActions}
				onCloseAutoFocus={(event) => {
					if (confirm) event.preventDefault();
				}}
			>
				<ContextMenu.Sub>
					<ContextMenu.SubTrigger aria-haspopup="dialog"
						><CircleIcon />{copy.status}</ContextMenu.SubTrigger
					>
					<ContextMenu.SubContent
						elevated
						role="dialog"
						aria-label={copy.issueStatus}
						class="w-[175px] p-0"
						onOpenAutoFocus={(event) => {
							event.preventDefault();
							statusSearch?.focus({ preventScroll: true });
						}}
					>
						<Command.Root
							appearance="compact"
							class="bg-transparent p-0 [&_[data-slot=command-input-wrapper]_[data-slot=input-group]]:h-9!"
							onkeydown={(event) => {
								if (event.key !== "Escape" && event.key !== "Tab") event.stopPropagation();
							}}
						>
							<Command.Input
								bind:ref={statusSearch}
								placeholder={copy.filter}
								aria-label={copy.filterStatuses}
							/>
							<Command.List aria-label={copy.issueStatuses}>
								<Command.Empty>{copy.noMatchingStatuses}</Command.Empty>
								{#each statuses as option (option)}
									<Command.Item
										value={statusLabels[option]}
										data-checked={status === option}
										aria-current={status === option ? "true" : undefined}
										onSelect={() => {
											status = option;
											menuOpen = false;
										}}
									>
										{#if option === "Done"}<CircleCheckIcon />{:else}<CircleIcon />{/if}
										{option}
									</Command.Item>
								{/each}
							</Command.List>
						</Command.Root>
					</ContextMenu.SubContent>
				</ContextMenu.Sub>
				<ContextMenu.Separator />
				<ContextMenu.Sub>
					<ContextMenu.SubTrigger><CopyIcon />{copy.copy}</ContextMenu.SubTrigger>
					<ContextMenu.SubContent aria-label={copy.copyIssueDetails}>
						<ContextMenu.Item onSelect={() => showDetail("id")}>
							<ClipboardIcon />{copy.issueId}
						</ContextMenu.Item>
						<ContextMenu.Item onSelect={() => showDetail("title")}
							>{copy.issueTitle}</ContextMenu.Item
						>
					</ContextMenu.SubContent>
				</ContextMenu.Sub>
				<ContextMenu.Separator />
				<ContextMenu.Item onSelect={() => requestDelete(trigger)}
					><TrashIcon />{copy.delete}</ContextMenu.Item
				>
			</ContextMenu.Content>
		</ContextMenu.Root>

		<div class="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-muted-foreground">
			<label class="flex items-center gap-1.5">
				{copy.status}
				<select
					bind:value={status}
					class="h-6 rounded-md border-[0.5px] border-border bg-card px-1.5 text-xs text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring"
				>
					{#each statuses as option (option)}
						<option value={option}>{statusLabels[option]}</option>
					{/each}
				</select>
			</label>
			<Button
				variant="ghost"
				size="xs"
				class="px-2 text-xs text-muted-foreground hover:text-foreground"
				onclick={() => showDetail("id")}
			>
				{copy.showIssueId}
			</Button>
			<Button
				variant="ghost"
				size="xs"
				class="px-2 text-xs text-muted-foreground hover:text-foreground"
				onclick={() => showDetail("title")}
			>
				{copy.showIssueTitle}
			</Button>
			<Button
				variant="ghost"
				size="xs"
				class="px-2 text-xs text-muted-foreground hover:text-destructive"
				onclick={(event) => requestDelete(event.currentTarget)}
			>
				{copy.deleteIssue}
			</Button>
		</div>
		<p role="status" class="min-h-5 text-xs text-muted-foreground">
			{feedback || copy.rightClickTheRowOrPress}
		</p>
	{/if}
</div>

<AlertDialog.Root bind:open={confirm}>
	<AlertDialog.Content
		appearance="danger"
		focusCancel
		onCloseAutoFocus={(event) => {
			event.preventDefault();
			(deleted ? reset : returnFocus)?.focus({ preventScroll: true });
		}}
	>
		<AlertDialog.Header>
			<AlertDialog.Title>{copy.deleteIssue2}</AlertDialog.Title>
			<AlertDialog.Description>{copy.deleteTheSampleIssueVlr12}</AlertDialog.Description>
		</AlertDialog.Header>
		<AlertDialog.Footer>
			<AlertDialog.Cancel>{copy.cancel}</AlertDialog.Cancel>
			<AlertDialog.Action
				variant="destructive"
				onclick={() => {
					deleted = true;
					confirm = false;
				}}>{copy.deleteIssue}</AlertDialog.Action
			>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
