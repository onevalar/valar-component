<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";

	let {
		dark = "Dark",
		themeText = "Theme",
		light = "Light",
		systemText = "System",
		edit = "Edit...",
		profiles = "Profiles",
		addProfile = "Add Profile...",
	} = $props();

	let user = $state("benoit");
	let theme = $state("system");
</script>

<Menubar.Root class="w-72">
	<Menubar.Menu>
		<Menubar.Trigger>{profiles}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.RadioGroup bind:value={user}>
				<Menubar.RadioItem value="andy">Andy</Menubar.RadioItem>
				<Menubar.RadioItem value="benoit">Benoit</Menubar.RadioItem>
				<Menubar.RadioItem value="luis">Luis</Menubar.RadioItem>
			</Menubar.RadioGroup>
			<Menubar.Separator />
			<Menubar.Item inset>{edit}</Menubar.Item>
			<Menubar.Item inset>{addProfile}</Menubar.Item>
		</Menubar.Content>
	</Menubar.Menu>
	<Menubar.Menu>
		<Menubar.Trigger>{themeText}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.RadioGroup bind:value={theme}>
				<Menubar.RadioItem value="light">{light}</Menubar.RadioItem>
				<Menubar.RadioItem value="dark">{dark}</Menubar.RadioItem>
				<Menubar.RadioItem value="system">{systemText}</Menubar.RadioItem>
			</Menubar.RadioGroup>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>
