<script lang="ts">
	import CalculatorIcon from "@lucide/svelte/icons/calculator";
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import SmileIcon from "@lucide/svelte/icons/smile";
	import UserIcon from "@lucide/svelte/icons/user";
	import * as Command from "$lib/registry/ui/command/index.js";

	const defaultCopy = {
		press: "Press",
		searchForACommandToRun: "Search for a command to run",
		commandMenu: "Command menu",
		typeACommandOrSearch: "Type a command or search...",
		noResultsFound: "No results found.",
		suggestions: "Suggestions",
		calendar: "Calendar",
		searchEmoji: "Search Emoji",
		calculator: "Calculator",
		settings: "Settings",
		profile: "Profile",
		billing: "Billing",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let open = $state(false);

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
			e.preventDefault();
			open = !open;
		}
	}
</script>

<svelte:document onkeydown={handleKeydown} />

<p class="text-sm text-muted-foreground">
	{copy.press}
	<kbd
		class="pointer-events-none inline-flex h-5 items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100 select-none"
	>
		<span class="text-xs">⌘</span>J
	</kbd>
</p>
<Command.Dialog description={copy.searchForACommandToRun} title={copy.commandMenu} bind:open>
	<Command.Input placeholder={copy.typeACommandOrSearch} />
	<Command.List>
		<Command.Empty>{copy.noResultsFound}</Command.Empty>
		<Command.Group heading={copy.suggestions}>
			<Command.Item>
				<CalendarIcon class="me-2 size-4" />
				<span>{copy.calendar}</span>
			</Command.Item>
			<Command.Item>
				<SmileIcon class="me-2 size-4" />
				<span>{copy.searchEmoji}</span>
			</Command.Item>
			<Command.Item>
				<CalculatorIcon class="me-2 size-4" />
				<span>{copy.calculator}</span>
			</Command.Item>
		</Command.Group>
		<Command.Separator />
		<Command.Group heading={copy.settings}>
			<Command.Item>
				<UserIcon class="me-2 size-4" />
				<span>{copy.profile}</span>
				<Command.Shortcut>⌘P</Command.Shortcut>
			</Command.Item>
			<Command.Item>
				<CreditCardIcon class="me-2 size-4" />
				<span>{copy.billing}</span>
				<Command.Shortcut>⌘B</Command.Shortcut>
			</Command.Item>
			<Command.Item>
				<SettingsIcon class="me-2 size-4" />
				<span>{copy.settings}</span>
				<Command.Shortcut>⌘S</Command.Shortcut>
			</Command.Item>
		</Command.Group>
	</Command.List>
</Command.Dialog>
