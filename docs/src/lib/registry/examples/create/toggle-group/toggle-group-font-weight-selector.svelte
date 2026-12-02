<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	let fontWeight = $state("normal");
</script>

<Example title="Font Weight Selector">
	<Field.Field>
		<Field.Label>{previewCopy("Font Weight", "字重")}</Field.Label>
		<ToggleGroup.Root type="single" bind:value={fontWeight} variant="outline" spacing={2} size="lg">
			<ToggleGroup.Item
				value="light"
				aria-label={previewCopy("Light", "细体")}
				class="flex size-16 flex-col items-center justify-center rounded-xl"
			>
				<span class="text-2xl leading-none font-light">Aa</span>
				<span class="text-xs text-muted-foreground">{previewCopy("Light", "细体")}</span>
			</ToggleGroup.Item>
			<ToggleGroup.Item
				value="normal"
				aria-label={previewCopy("Normal", "常规")}
				class="flex size-16 flex-col items-center justify-center rounded-xl"
			>
				<span class="text-2xl leading-none font-normal">Aa</span>
				<span class="text-xs text-muted-foreground">{previewCopy("Normal", "常规")}</span>
			</ToggleGroup.Item>
			<ToggleGroup.Item
				value="medium"
				aria-label={previewCopy("Medium", "中等字重")}
				class="flex size-16 flex-col items-center justify-center rounded-xl"
			>
				<span class="text-2xl leading-none font-medium">Aa</span>
				<span class="text-xs text-muted-foreground">{previewCopy("Medium", "中等字重")}</span>
			</ToggleGroup.Item>
			<ToggleGroup.Item
				value="bold"
				aria-label={previewCopy("Bold", "粗体")}
				class="flex size-16 flex-col items-center justify-center rounded-xl"
			>
				<span class="text-2xl leading-none font-bold">Aa</span>
				<span class="text-xs text-muted-foreground">{previewCopy("Bold", "粗体")}</span>
			</ToggleGroup.Item>
		</ToggleGroup.Root>
		<Field.Description>
			{previewCopy("Use", "使用")}
			<code class="rounded-md bg-muted px-1 py-0.5 font-mono">font-{fontWeight}</code>
			{previewCopy("to set the font weight.", "设置字重。")}
		</Field.Description>
	</Field.Field>
</Example>
