<script lang="ts">
	import BoxIcon from "@lucide/svelte/icons/box";
	import CircleUserIcon from "@lucide/svelte/icons/circle-user-round";
	import UsersIcon from "@lucide/svelte/icons/users-round";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";

	let {
		boxText = "Box",
		people = "People",
		teamIcon = "Team icon",
		profile = "Profile",
		iconName = "Icon & name",
		eGEngineering = "e.g. Engineering",
		chooseTeamIconCurrent0 = "Choose team icon. Current: {0}",
	} = $props();

	const id = $props.id();
	const icons = $derived([
		{ value: "Profile", label: profile, icon: CircleUserIcon },
		{ value: "People", label: people, icon: UsersIcon },
		{ value: "Box", label: boxText, icon: BoxIcon },
	]);
	let icon = $state("Profile");
	const Icon = $derived(icons.find((entry) => entry.value === icon)?.icon ?? CircleUserIcon);
</script>

<Field.Field class="w-full max-w-[200px]">
	<Field.Label for={id}>{iconName}</Field.Label>
	<InputGroup.Root appearance="settings-name">
		<InputGroup.Input {id} placeholder={eGEngineering} maxlength={48} />
		<InputGroup.Addon>
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet child({ props })}
						<InputGroup.Button
							{...props}
							size="icon-sm"
							aria-label={chooseTeamIconCurrent0.replace(
								"{0}",
								() => icons.find((entry) => entry.value === icon)?.label ?? icon
							)}
						>
							<Icon aria-hidden="true" />
						</InputGroup.Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="start">
					<DropdownMenu.RadioGroup bind:value={icon} aria-label={teamIcon}>
						{#each icons as entry (entry.value)}
							<DropdownMenu.RadioItem value={entry.value}>{entry.label}</DropdownMenu.RadioItem>
						{/each}
					</DropdownMenu.RadioGroup>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
</Field.Field>
