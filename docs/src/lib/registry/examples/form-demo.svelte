<script lang="ts">
	import { z } from "zod";
	import { toast } from "svelte-sonner";
	import { defaults, superForm } from "sveltekit-superforms";
	import { zod4 } from "sveltekit-superforms/adapters";
	import * as Form from "$lib/registry/ui/form/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	const defaultCopy = {
		username: "Username",
		thisIsYourPublicDisplayName: "This is your public display name.",
		submit: "Submit",
		youSubmittedValue: "You submitted {value}",
		pleaseFixTheErrorsInThe: "Please fix the errors in the form.",
		tooShort: "Use at least 2 characters.",
		tooLong: "Use no more than 50 characters.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const formSchema = z.object({
		username: z
			.string()
			.min(2, { error: () => copy.tooShort })
			.max(50, { error: () => copy.tooLong }),
	});

	const form = superForm(defaults(zod4(formSchema)), {
		validators: zod4(formSchema),
		SPA: true,
		onUpdate: ({ form: f }) => {
			if (f.valid) {
				toast.success(
					copy.youSubmittedValue.replace("{value}", () => String(JSON.stringify(f.data, null, 2)))
				);
			} else {
				toast.error(copy.pleaseFixTheErrorsInThe);
			}
		},
	});

	const { form: formData, enhance } = form;
</script>

<form method="POST" class="w-2/3 space-y-6" use:enhance>
	<Form.Field {form} name="username">
		<Form.Control>
			{#snippet children({ props })}
				<Form.Label>{copy.username}</Form.Label>
				<Input {...props} bind:value={$formData.username} />
			{/snippet}
		</Form.Control>
		<Form.Description>{copy.thisIsYourPublicDisplayName}</Form.Description>
		<Form.FieldErrors />
	</Form.Field>
	<Form.Button>{copy.submit}</Form.Button>
</form>
