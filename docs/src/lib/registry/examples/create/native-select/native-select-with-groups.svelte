<script lang="ts">
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Groups">
	<NativeSelect.Root>
		<NativeSelect.Option value="">{previewCopy("Select a food", "选择食物")}</NativeSelect.Option>
		<NativeSelect.OptGroup label={previewCopy("Fruits", "水果")}>
			<NativeSelect.Option value="apple">{previewCopy("Apple", "苹果")}</NativeSelect.Option>
			<NativeSelect.Option value="banana">{previewCopy("Banana", "香蕉")}</NativeSelect.Option>
			<NativeSelect.Option value="blueberry">{previewCopy("Blueberry", "蓝莓")}</NativeSelect.Option
			>
		</NativeSelect.OptGroup>
		<NativeSelect.OptGroup label={previewCopy("Vegetables", "蔬菜")}>
			<NativeSelect.Option value="carrot">{previewCopy("Carrot", "胡萝卜")}</NativeSelect.Option>
			<NativeSelect.Option value="broccoli">{previewCopy("Broccoli", "西兰花")}</NativeSelect.Option
			>
			<NativeSelect.Option value="spinach">{previewCopy("Spinach", "菠菜")}</NativeSelect.Option>
		</NativeSelect.OptGroup>
	</NativeSelect.Root>
</Example>
