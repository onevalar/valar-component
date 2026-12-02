<script lang="ts">
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Basic">
	<NativeSelect.Root>
		<NativeSelect.Option value="">{previewCopy("Select a fruit", "选择水果")}</NativeSelect.Option>
		<NativeSelect.Option value="apple">{previewCopy("Apple", "苹果")}</NativeSelect.Option>
		<NativeSelect.Option value="banana">{previewCopy("Banana", "香蕉")}</NativeSelect.Option>
		<NativeSelect.Option value="blueberry">{previewCopy("Blueberry", "蓝莓")}</NativeSelect.Option>
		<NativeSelect.Option value="grapes" disabled
			>{previewCopy("Grapes", "葡萄")}</NativeSelect.Option
		>
		<NativeSelect.Option value="pineapple">{previewCopy("Pineapple", "菠萝")}</NativeSelect.Option>
	</NativeSelect.Root>
</Example>
