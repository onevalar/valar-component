<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	let {
		message = "Message",
		typeYourMessageHere = "Type your message here.",
		sendMessage = "Send message",
		messageSentInThisPreview = "Message sent in this preview.",
	} = $props();

	const id = $props.id();
	let draft = $state("");
	let sent = $state(false);
</script>

<form
	class="grid w-full gap-2"
	onsubmit={(event) => {
		event.preventDefault();
		if (!draft.trim()) return;
		draft = "";
		sent = true;
	}}
>
	<Field.Field>
		<Field.Label for={id}>{message}</Field.Label>
		<Textarea
			{id}
			bind:value={draft}
			placeholder={typeYourMessageHere}
			oninput={() => (sent = false)}
			required
		/>
	</Field.Field>
	<Button type="submit" class="justify-self-end">{sendMessage}</Button>
	{#if sent}
		<p role="status" class="text-sm text-muted-foreground">{messageSentInThisPreview}</p>
	{/if}
</form>
