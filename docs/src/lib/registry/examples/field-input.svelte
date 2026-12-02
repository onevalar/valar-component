<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	const defaultCopy = {
		username: "Username",
		chooseAUniqueUsernameForYour: "Choose a unique username for your account.",
		password: "Password",
		mustBeAtLeast8Characters: "Must be at least 8 characters long.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Field.Set class="w-full max-w-xs">
	<Field.Group>
		<Field.Field>
			<Field.Label for="username">{copy.username}</Field.Label>
			<Input id="username" type="text" placeholder="Max Leiter" />
			<Field.Description>{copy.chooseAUniqueUsernameForYour}</Field.Description>
		</Field.Field>
		<Field.Field>
			<Field.Label for="password">{copy.password}</Field.Label>
			<Field.Description>{copy.mustBeAtLeast8Characters}</Field.Description>
			<Input id="password" type="password" placeholder="••••••••" />
		</Field.Field>
	</Field.Group>
</Field.Set>
