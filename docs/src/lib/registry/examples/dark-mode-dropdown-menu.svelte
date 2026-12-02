<script lang="ts">
	import MoonIcon from "@lucide/svelte/icons/moon";
	import SunIcon from "@lucide/svelte/icons/sun";
	import { resetMode, setMode } from "mode-watcher";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		toggleTheme: "Toggle theme",
		light: "Light",
		dark: "Dark",
		system: "System",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class={buttonVariants({ variant: "outline", size: "icon" })}>
		<SunIcon
			class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 !transition-all dark:scale-0 dark:-rotate-90"
		/>
		<MoonIcon
			class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 !transition-all dark:scale-100 dark:rotate-0"
		/>
		<span class="sr-only">{copy.toggleTheme}</span>
	</DropdownMenu.Trigger>
	<DropdownMenu.Content align="end">
		<DropdownMenu.Item onclick={() => setMode("light")}>{copy.light}</DropdownMenu.Item>
		<DropdownMenu.Item onclick={() => setMode("dark")}>{copy.dark}</DropdownMenu.Item>
		<DropdownMenu.Item onclick={() => resetMode()}>{copy.system}</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
