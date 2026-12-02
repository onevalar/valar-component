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
						<Label for="top-p">{copy("Top P", "核采样（Top P）")}</Label>
						<span
							class="w-12 rounded-md border border-transparent px-2 py-0.5 text-end text-sm text-muted-foreground hover:border-border"
						>
							{typeof value === "number" ? numberLabel(value) : value}
						</span>
					</div>
					<Slider
						id="top-p"
						max={1}
						bind:value={value as never}
						step={0.1}
						class="[&_[role=slider]]:h-4 [&_[role=slider]]:w-4"
						aria-label={copy("Top P", "核采样（Top P）")}
						{...restProps}
					/>
				</div>
			{/snippet}
		</HoverCard.Trigger>
		<HoverCard.Content class="w-[260px] text-sm" side="left" align="start">
			{copy(
				"Control diversity via nucleus sampling: 0.5 means half of all likelihood-weighted options are considered.",
				"通过核采样控制多样性。例如，0.5 表示只考虑累计概率达到 50% 的候选项。"
			)}
		</HoverCard.Content>
	</HoverCard.Root>
</div>
