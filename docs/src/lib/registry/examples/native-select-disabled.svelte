<script lang="ts">
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";

	let {
		fruit = "Fruit",
		apple = "Apple",
		banana = "Banana",
		disabled = "Disabled",
		blueberry = "Blueberry",
	} = $props();
</script>

<NativeSelect.Root aria-label={fruit} disabled>
	<NativeSelect.Option value="">{disabled}</NativeSelect.Option>
	<NativeSelect.Option value="apple">{apple}</NativeSelect.Option>
	<NativeSelect.Option value="banana">{banana}</NativeSelect.Option>
	<NativeSelect.Option value="blueberry">{blueberry}</NativeSelect.Option>
</NativeSelect.Root>
