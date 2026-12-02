<script lang="ts">
	import MoreHorizontal from "@lucide/svelte/icons/more-horizontal";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button, buttonVariants } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	const defaultCopy = {
		fileActions: "File Actions",
		newFile: "New File...",
		share: "Share...",
		download: "Download",
		close: "Close",
		createNewFile: "Create New File",
		provideANameForYourNew: "Provide a name for your new file. Click create when you're done.",
		fileName: "File Name",
		cancel: "Cancel",
		create: "Create",
		shareFile: "Share File",
		anyoneWithTheLinkWillBe: "Anyone with the link will be able to view this file.",
		emailAddress: "Email Address",
		messageOptional: "Message (Optional)",
		checkOutThisFile: "Check out this file",
		sendInvite: "Send Invite",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let showNewDialog = $state(false);
	let showShareDialog = $state(false);
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class={buttonVariants({ variant: "outline", size: "icon-sm" })}>
		<MoreHorizontal />
	</DropdownMenu.Trigger>
	<DropdownMenu.Content class="w-40" align="end">
		<DropdownMenu.Label>{copy.fileActions}</DropdownMenu.Label>
		<DropdownMenu.Group>
			<DropdownMenu.Item onSelect={() => (showNewDialog = true)}>{copy.newFile}</DropdownMenu.Item>
			<DropdownMenu.Item onSelect={() => (showShareDialog = true)}>{copy.share}</DropdownMenu.Item>
			<DropdownMenu.Item disabled>{copy.download}</DropdownMenu.Item>
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>

<Dialog.Root bind:open={showNewDialog}>
	<Dialog.Content closeLabel={copy.close} class="sm:max-w-[425px]">
		<Dialog.Header>
			<Dialog.Title>{copy.createNewFile}</Dialog.Title>
			<Dialog.Description>
				{copy.provideANameForYourNew}
			</Dialog.Description>
		</Dialog.Header>
		<Field.Group class="pb-3">
			<Field.Field>
				<Field.Label for="filename">{copy.fileName}</Field.Label>
				<Input id="filename" name="filename" placeholder="document.txt" />
			</Field.Field>
		</Field.Group>
		<Dialog.Footer>
			<Dialog.Close class={buttonVariants({ variant: "outline" })}>{copy.cancel}</Dialog.Close>
			<Button type="submit">{copy.create}</Button>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>

<Dialog.Root bind:open={showShareDialog}>
	<Dialog.Content closeLabel={copy.close} class="sm:max-w-[425px]">
		<Dialog.Header>
			<Dialog.Title>{copy.shareFile}</Dialog.Title>
			<Dialog.Description>{copy.anyoneWithTheLinkWillBe}</Dialog.Description>
		</Dialog.Header>
		<Field.Group class="py-3">
			<Field.Field>
				<Label for="email">{copy.emailAddress}</Label>
				<Input id="email" name="email" type="email" placeholder="hello@example.com" />
			</Field.Field>
			<Field.Field>
				<Field.Label for="message">{copy.messageOptional}</Field.Label>
				<Textarea id="message" name="message" placeholder={copy.checkOutThisFile} />
			</Field.Field>
		</Field.Group>
		<Dialog.Footer>
			<Dialog.Close class={buttonVariants({ variant: "outline" })}>{copy.cancel}</Dialog.Close>
			<Button type="submit">{copy.sendInvite}</Button>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
