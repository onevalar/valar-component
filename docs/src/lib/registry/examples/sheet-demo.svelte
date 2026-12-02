<script lang="ts">
	import * as Sheet from "$lib/registry/ui/sheet/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	let {
		open = "Open",
		editProfile = "Edit profile",
		makeChangesToYourProfile = "Make changes to your profile here. Click save when you're done.",
		name = "Name",
		username = "Username",
		saveChanges = "Save changes",
		close = "Close",
		closeLabel = "Close",
	} = $props();
</script>

<Sheet.Root>
	<Sheet.Trigger class={buttonVariants({ variant: "outline" })}>{open}</Sheet.Trigger>
	<Sheet.Content {closeLabel} side="right">
		<Sheet.Header>
			<Sheet.Title>{editProfile}</Sheet.Title>
			<Sheet.Description>
				{makeChangesToYourProfile}
			</Sheet.Description>
		</Sheet.Header>
		<div class="grid flex-1 auto-rows-min gap-6 px-4">
			<div class="grid gap-3">
				<Label for="sheet-demo-name">{name}</Label>
				<Input id="sheet-demo-name" value="Pedro Duarte" />
			</div>
			<div class="grid gap-3">
				<Label for="sheet-demo-username">{username}</Label>
				<Input id="sheet-demo-username" value="@peduarte" />
			</div>
		</div>
		<Sheet.Footer>
			<Button type="submit">{saveChanges}</Button>
			<Sheet.Close class={buttonVariants({ variant: "outline" })}>{close}</Sheet.Close>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>
