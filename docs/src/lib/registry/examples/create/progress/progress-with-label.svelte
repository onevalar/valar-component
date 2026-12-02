<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Progress } from "$lib/registry/ui/progress/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Label">
	<Field.Field>
		<Field.Label for="progress-upload">
			<span>{previewCopy("Upload progress", "上传进度")}</span>
			<span class="ml-auto">66%</span>
		</Field.Label>
		<Progress
			aria-label={previewCopy("Upload progress", "上传进度")}
			value={66}
			class="w-full"
			id="progress-upload"
		/>
	</Field.Field>
</Example>
