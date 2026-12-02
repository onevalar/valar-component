<script lang="ts">
	import * as Accordion from "$lib/registry/ui/accordion/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const items = [
		{
			value: "item-1",
			get trigger() {
				return previewCopy("Is it accessible?", "支持无障碍访问吗？");
			},
			get content() {
				return previewCopy(
					"Yes. It adheres to the WAI-ARIA design pattern.",
					"支持，组件遵循 WAI-ARIA 设计模式。"
				);
			},
		},
		{
			value: "item-2",
			get trigger() {
				return previewCopy("Is it styled?", "有默认样式吗？");
			},
			get content() {
				return previewCopy(
					"Yes. It comes with default styles that matches the other components' aesthetic.",
					"有，默认样式与其他组件保持一致。"
				);
			},
		},
		{
			value: "item-3",
			get trigger() {
				return previewCopy("Is it animated?", "有动画效果吗？");
			},
			get content() {
				return previewCopy(
					"Yes. It's animated by default, but you can disable it if you prefer.",
					"有，默认开启动画，也可以按需关闭。"
				);
			},
		},
	];
</script>

<Example title="Basic">
	<Accordion.Root type="single" class="mx-auto max-w-lg">
		{#each items as item (item.value)}
			<Accordion.Item value={item.value}>
				<Accordion.Trigger>{item.trigger}</Accordion.Trigger>
				<Accordion.Content>{item.content}</Accordion.Content>
			</Accordion.Item>
		{/each}
	</Accordion.Root>
</Example>
