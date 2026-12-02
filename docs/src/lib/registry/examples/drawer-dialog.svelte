<script lang="ts">
	import { MediaQuery } from "svelte/reactivity";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import { Button, buttonVariants } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	const defaultCopy = {
		editProfile: "Edit Profile",
		close: "Close",
		editProfile2: "Edit profile",
		makeChangesToYourProfileHere: "Make changes to your profile here. Click save when you're done.",
		email: "Email",
		username: "Username",
		saveChanges: "Save changes",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let open = $state(false);
	const isDesktop = new MediaQuery("(min-width: 768px)");

	const id = $props.id();
</script>

{#if isDesktop.current}
	<Dialog.Root bind:open>
		<Dialog.Trigger class={buttonVariants({ variant: "outline" })}
			>{copy.editProfile}</Dialog.Trigger
		>
		<Dialog.Content closeLabel={copy.close} class="sm:max-w-[425px]">
			<Dialog.Header>
				<Dialog.Title>{copy.editProfile2}</Dialog.Title>
				<Dialog.Description>
					{copy.makeChangesToYourProfileHere}
				</Dialog.Description>
			</Dialog.Header>
			<form class="grid items-start gap-6">
				<div class="grid gap-3">
					<Label for="email-{id}">{copy.email}</Label>
					<Input type="email" id="email-{id}" value="hello@example.com" />
				</div>
				<div class="grid gap-3">
					<Label for="username-{id}">{copy.username}</Label>
					<Input id="username-{id}" value="@valar" />
				</div>
				<Button type="submit">{copy.saveChanges}</Button>
			</form>
		</Dialog.Content>
	</Dialog.Root>
{:else}
	<Drawer.Root bind:open>
		<Drawer.Trigger class={buttonVariants({ variant: "outline" })}
			>{copy.editProfile}</Drawer.Trigger
		>
		<Drawer.Content>
			<Drawer.Header class="text-start">
				<Drawer.Title>{copy.editProfile2}</Drawer.Title>
				<Drawer.Description>
					{copy.makeChangesToYourProfileHere}
				</Drawer.Description>
			</Drawer.Header>
			<form class="grid items-start gap-6 p-4">
				<div class="grid gap-3">
					<Label for="email-{id}">{copy.email}</Label>
					<Input type="email" id="email-{id}" value="hello@example.com" />
				</div>
				<div class="grid gap-3">
					<Label for="username-{id}">{copy.username}</Label>
					<Input id="username-{id}" value="@valar" />
				</div>
				<Button type="submit">{copy.saveChanges}</Button>
			</form>
		</Drawer.Content>
	</Drawer.Root>
{/if}
