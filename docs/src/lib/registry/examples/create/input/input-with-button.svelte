<script lang="ts">
	import * as Button from "$lib/registry/ui/button/index.js";
	import * as Input from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Button">
	<div class="flex w-full gap-2">
		<Input.Root type="search" placeholder={previewCopy("Search...", "搜索…")} class="flex-1" />
		<Button.Root>{previewCopy("Search", "搜索")}</Button.Root>
	</div>
</Example>
