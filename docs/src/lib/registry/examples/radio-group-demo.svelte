<script lang="ts">
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	let { defaultText = "Default", compact = "Compact", comfortable = "Comfortable" } = $props();
</script>

<RadioGroup.Root value="comfortable" class="w-fit">
	<div class="flex items-center gap-3">
		<RadioGroup.Item value="default" id="r1" />
		<Label for="r1">{defaultText}</Label>
	</div>
	<div class="flex items-center gap-3">
		<RadioGroup.Item value="comfortable" id="r2" />
		<Label for="r2">{comfortable}</Label>
	</div>
	<div class="flex items-center gap-3">
		<RadioGroup.Item value="compact" id="r3" />
		<Label for="r3">{compact}</Label>
	</div>
</RadioGroup.Root>
