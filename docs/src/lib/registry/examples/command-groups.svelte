<script lang="ts">
	import CalculatorIcon from "@lucide/svelte/icons/calculator";
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import SmileIcon from "@lucide/svelte/icons/smile";
	import UserIcon from "@lucide/svelte/icons/user";
	import * as Command from "$lib/registry/ui/command/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		openMenu: "Open Menu",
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
</script>

<div class="flex flex-col gap-4">
	<Button onclick={() => (open = true)} variant="outline" class="w-fit">{copy.openMenu}</Button>
	<Command.Dialog description={copy.searchForACommandToRun} title={copy.commandMenu} bind:open>
		<Command.Input placeholder={copy.typeACommandOrSearch} />
		<Command.List>
			<Command.Empty>{copy.noResultsFound}</Command.Empty>
			<Command.Group heading={copy.suggestions}>
				<Command.Item>
					<CalendarIcon />
					<span>{copy.calendar}</span>
				</Command.Item>
				<Command.Item>
					<SmileIcon />
					<span>{copy.searchEmoji}</span>
				</Command.Item>
				<Command.Item>
					<CalculatorIcon />
					<span>{copy.calculator}</span>
				</Command.Item>
			</Command.Group>
			<Command.Separator />
			<Command.Group heading={copy.settings}>
				<Command.Item>
					<UserIcon />
					<span>{copy.profile}</span>
					<Command.Shortcut>⌘P</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<CreditCardIcon />
					<span>{copy.billing}</span>
					<Command.Shortcut>⌘B</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<SettingsIcon />
					<span>{copy.settings}</span>
					<Command.Shortcut>⌘S</Command.Shortcut>
				</Command.Item>
			</Command.Group>
		</Command.List>
	</Command.Dialog>
</div>
