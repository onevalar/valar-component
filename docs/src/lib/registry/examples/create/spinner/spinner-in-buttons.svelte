<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="In Buttons">
	<div class="flex flex-wrap items-center gap-4">
		<Button>
			<Spinner aria-label={previewCopy("Loading", "加载中")} data-icon="inline-start" />
			{previewCopy("Submit", "提交")}
		</Button>
		<Button disabled>
			<Spinner aria-label={previewCopy("Loading", "加载中")} data-icon="inline-start" />
			{previewCopy("Disabled", "已禁用")}
		</Button>
		<Button variant="outline" disabled>
			<Spinner aria-label={previewCopy("Loading", "加载中")} data-icon="inline-start" />
			{previewCopy("Outline", "描边")}
		</Button>
		<Button aria-label={previewCopy("Loading", "加载中")} variant="outline" size="icon" disabled>
			<Spinner aria-label={previewCopy("Loading", "加载中")} data-icon="inline-start" />
		</Button>
	</div>
</Example>
