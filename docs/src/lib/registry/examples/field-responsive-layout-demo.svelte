<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	const defaultCopy = {
		profile: "Profile",
		fillInYourProfileInformation: "Fill in your profile information.",
		name: "Name",
		provideYourFullNameForIdentification: "Provide your full name for identification",
		submit: "Submit",
		cancel: "Cancel",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="w-full max-w-lg">
	<form>
		<Field.Set>
			<Field.Legend>{copy.profile}</Field.Legend>
			<Field.Description>{copy.fillInYourProfileInformation}</Field.Description>
			<Field.Group>
				<Field.Field orientation="responsive">
					<Field.Content>
						<Field.Label for="name">{copy.name}</Field.Label>
						<Field.Description>{copy.provideYourFullNameForIdentification}</Field.Description>
					</Field.Content>
					<Input id="name" placeholder="Evil Rabbit" required />
				</Field.Field>
				<Field.Field orientation="responsive">
					<Button type="submit">{copy.submit}</Button>
					<Button type="button" variant="outline">{copy.cancel}</Button>
				</Field.Field>
			</Field.Group>
		</Field.Set>
	</form>
</div>
