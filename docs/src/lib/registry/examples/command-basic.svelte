<script lang="ts">
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import InboxIcon from "@lucide/svelte/icons/inbox";
	import LayoutListIcon from "@lucide/svelte/icons/layout-list";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import * as Command from "$lib/registry/ui/command/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		workspaceCommands: "Workspace commands",
		findAndRunAWorkspaceCommand: "Find and run a workspace command",
		openCommandMenu: "Open command menu",
		searchCommands: "Search commands…",
		noMatchingCommandsTryAnotherTerm: "No matching commands. Try another term.",
		goTo: "Go to",
		inbox: "Inbox",
		projects: "Projects",
		actions: "Actions",
		createIssue: "Create issue",
		preferences: "Preferences",
		ranValue: "Ran {value}",
		noCommandRunYet: "No command run yet",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let open = $state(false);
	let lastAction = $state("");

	function openWithShortcut(event: KeyboardEvent) {
		if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === "k") {
			event.preventDefault();
			event.stopPropagation();
			open = true;
		}
	}

	function runCommand(label: string) {
		lastAction = label;
		open = false;
	}
</script>

<div class="flex flex-col items-center gap-3">
	<Command.Dialog
		bind:open
		title={copy.workspaceCommands}
		description={copy.findAndRunAWorkspaceCommand}
		label={copy.workspaceCommands}
	>
		{#snippet trigger({ props })}
			<Button {...props} variant="outline" onkeydown={openWithShortcut}
				>{copy.openCommandMenu}</Button
			>
		{/snippet}
		<Command.Input placeholder={copy.searchCommands} />
		<Command.List>
			<Command.Empty>{copy.noMatchingCommandsTryAnotherTerm}</Command.Empty>
			<Command.Group heading={copy.goTo}>
				<Command.Item
					value="inbox"
					keywords={["notifications", copy.inbox]}
					onSelect={() => runCommand(copy.inbox)}
				>
					<InboxIcon />
					<span>{copy.inbox}</span>
				</Command.Item>
				<Command.Item
					value="projects"
					keywords={["work", copy.projects]}
					onSelect={() => runCommand(copy.projects)}
				>
					<LayoutListIcon />
					<span>{copy.projects}</span>
				</Command.Item>
			</Command.Group>
			<Command.Group heading={copy.actions}>
				<Command.Item
					value="create issue"
					keywords={["task", copy.createIssue]}
					onSelect={() => runCommand(copy.createIssue)}
				>
					<CalendarIcon />
					<span>{copy.createIssue}</span>
				</Command.Item>
				<Command.Item
					value="preferences"
					keywords={["settings", copy.preferences]}
					onSelect={() => runCommand(copy.preferences)}
				>
					<SettingsIcon />
					<span>{copy.preferences}</span>
				</Command.Item>
			</Command.Group>
		</Command.List>
	</Command.Dialog>
	<p role="status" class="text-sm text-muted-foreground">
		{lastAction ? copy.ranValue.replace("{value}", () => String(lastAction)) : copy.noCommandRunYet}
	</p>
</div>
