<script lang="ts">
	import * as Alert from "$lib/registry/ui/alert/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Basic">
	<div class="mx-auto flex w-full max-w-lg flex-col gap-4">
		<Alert.Root>
			<Alert.Title
				>{previewCopy("Success! Your changes have been saved.", "成功！更改已保存。")}</Alert.Title
			>
		</Alert.Root>
		<Alert.Root>
			<Alert.Title
				>{previewCopy("Success! Your changes have been saved.", "成功！更改已保存。")}</Alert.Title
			>
			<Alert.Description
				>{previewCopy(
					"This is an alert with title and description.",
					"这是一条包含标题和说明的提示。"
				)}</Alert.Description
			>
		</Alert.Root>
		<Alert.Root>
			<Alert.Description
				>{previewCopy(
					"This one has a description only. No title. No icon.",
					"这条提示只有说明，没有标题和图标。"
				)}</Alert.Description
			>
		</Alert.Root>
	</div>
</Example>
