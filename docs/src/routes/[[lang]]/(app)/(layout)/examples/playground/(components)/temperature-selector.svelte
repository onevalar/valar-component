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
						<Label for="temperature">{copy("Temperature", "温度")}</Label>
						<span
							class="w-12 rounded-md border border-transparent px-2 py-0.5 text-end text-sm text-muted-foreground hover:border-border"
						>
							{typeof value === "number" ? numberLabel(value) : value}
						</span>
					</div>
					<Slider
						id="temperature"
						max={1}
						bind:value={value as never}
						step={0.1}
						class="[&_[role=slider]]:h-4 [&_[role=slider]]:w-4"
						aria-label={copy("Temperature", "温度")}
						{...restProps}
					/>
				</div>
			{/snippet}
		</HoverCard.Trigger>
		<HoverCard.Content class="w-[260px] text-sm" align="start" side="left">
			{copy(
				"Controls randomness: lowering results in less random completions. As the temperature approaches zero, the model will become deterministic and repetitive.",
				"控制输出的随机性。温度越低，生成结果越稳定；接近零时，结果更确定，也更容易重复。"
			)}
		</HoverCard.Content>
	</HoverCard.Root>
</div>
