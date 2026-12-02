<script lang="ts">
	import FilePenIcon from "@lucide/svelte/icons/file-pen";
	import SearchIcon from "@lucide/svelte/icons/search";
	import TerminalIcon from "@lucide/svelte/icons/terminal";
	import * as Trace from "$lib/registry/ui/trace/index.js";

	let {
		editedComponentsSettingsNotificationPreferences = "Edited components/settings/notification-preferences-form.tsx",
		ranPnpmTest = "Ran pnpm test",
		count14s = "14s",
		searchedForUsechat = "Searched for useChat",
		count8Results = "8 results",
	} = $props();
</script>

<Trace.Root class="max-w-sm">
	<Trace.Line>
		<Trace.Icon>
			<FilePenIcon />
		</Trace.Icon>
		<Trace.Title>{editedComponentsSettingsNotificationPreferences}</Trace.Title>
		<Trace.Description class="font-mono">+48 −12</Trace.Description>
	</Trace.Line>
	<Trace.Line>
		<Trace.Icon>
			<TerminalIcon />
		</Trace.Icon>
		<Trace.Title>{ranPnpmTest}</Trace.Title>
		<Trace.Description>{count14s}</Trace.Description>
	</Trace.Line>
	<Trace.Line>
		<Trace.Icon>
			<SearchIcon />
		</Trace.Icon>
		<Trace.Title>{searchedForUsechat}</Trace.Title>
		<Trace.Description>{count8Results}</Trace.Description>
	</Trace.Line>
</Trace.Root>
