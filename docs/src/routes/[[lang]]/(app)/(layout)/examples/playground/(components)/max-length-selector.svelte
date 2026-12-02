<script lang="ts">
	import * as HoverCard from "$lib/registry/ui/hover-card/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import { copy, numberLabel } from "../../copy.js";
	import type { Slider as SliderPrimitive } from "bits-ui";

	let { value = $bindable(), ...restProps }: SliderPrimitive.RootProps = $props();
</script>

<div class="grid gap-2 pt-2">
	<HoverCard.Root openDelay={200} closeDelay={100}>
		<HoverCard.Trigger>
			{#snippet child({ props })}
				<div class="grid gap-4" {...props}>
					<div class="flex items-center justify-between">
						<Label for="maxlength">{copy("Maximum Length", "最大长度")}</Label>
						<span
							class="w-12 rounded-md border border-transparent px-2 py-0.5 text-end text-sm text-muted-foreground hover:border-border"
						>
							{typeof value === "number" ? numberLabel(value) : value}
						</span>
					</div>
					<Slider
						id="maxlength"
						max={4000}
						bind:value={value as never}
						step={10}
						class="[&_[role=slider]]:h-4 [&_[role=slider]]:w-4"
						aria-label={copy("Maximum Length", "最大长度")}
						{...restProps}
					/>
				</div>
			{/snippet}
		</HoverCard.Trigger>
		<HoverCard.Content class="w-[260px] text-sm" side="left" align="start">
			{copy(
				"The maximum number of tokens to generate. Requests can use up to 2,048 or 4,000 tokens, shared between prompt and completion. The exact limit varies by model.",
				"生成内容的最大词元数。提示词和生成内容合计最多可用 2,048 或 4,000 个词元，具体上限取决于模型。"
			)}
		</HoverCard.Content>
	</HoverCard.Root>
</div>
