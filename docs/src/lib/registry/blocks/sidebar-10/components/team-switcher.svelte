<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";

	let {
		chinese = false,
		teams,
	}: {
		teams: {
			name: string;
			// This should be `Component` after @lucide/svelte updates types
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			logo: any;
			plan: string;
		}[];
	} & { chinese?: boolean } = $props();

	let teamIndex = $state(0);
	const activeTeam = $derived(teams[teamIndex]);
</script>

<Sidebar.Menu>
	<Sidebar.MenuItem>
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<Sidebar.MenuButton {...props} class="w-fit px-1.5">
						<div
							class="flex aspect-square size-5 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground"
						>
							<activeTeam.logo class="size-3" />
						</div>
						<span class="truncate font-medium">{activeTeam.name}</span>
						<ChevronDownIcon class="opacity-50" />
					</Sidebar.MenuButton>
				{/snippet}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content class="w-64 rounded-lg" align="start" side="bottom" sideOffset={4}>
				<DropdownMenu.Label class="text-xs text-muted-foreground"
					>{chinese ? "团队" : "Teams"}</DropdownMenu.Label
				>
				{#each teams as team, index (team.name)}
					<DropdownMenu.Item onSelect={() => (teamIndex = index)} class="gap-2 p-2">
						<div class="flex size-6 items-center justify-center rounded-sm border">
							<team.logo class="size-4 shrink-0" />
						</div>
						{team.name}
						<DropdownMenu.Shortcut>⌘{index + 1}</DropdownMenu.Shortcut>
					</DropdownMenu.Item>
				{/each}
				<DropdownMenu.Separator />
				<DropdownMenu.Item class="gap-2 p-2">
					<div class="flex size-6 items-center justify-center rounded-md border bg-background">
						<PlusIcon class="size-4" />
					</div>
					<div class="font-medium text-muted-foreground">{chinese ? "添加团队" : "Add team"}</div>
				</DropdownMenu.Item>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</Sidebar.MenuItem>
</Sidebar.Menu>
