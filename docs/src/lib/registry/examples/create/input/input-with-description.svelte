<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Input from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Description">
	<Field.Field>
		<Field.Label for="input-demo-username">{previewCopy("Username", "用户名")}</Field.Label>
		<Input.Root
			id="input-demo-username"
			type="text"
			placeholder={previewCopy("Enter your username", "输入用户名")}
		/>
		<Field.Description
			>{previewCopy(
				"Choose a unique username for your account.",
				"为账户选择一个唯一的用户名。"
			)}</Field.Description
		>
	</Field.Field>
</Example>
