<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";

	let position = $state([50]);

	const preset = $derived.by(() => {
		const p = position[0];
		if (p <= 10) return "open";
		if (p >= 90) return "closed";
		return "half";
	});

	function onPresetChange(v: string | undefined) {
		if (v == "open") {
			position = [0];
		} else if (v == "half") {
			position = [50];
		} else if (v == "closed") {
			position = [100];
		}
	}
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Living Room", "客厅")}</Card.Title>
		<Card.Description>{previewCopy("Roller Shades", "卷帘")}</Card.Description>
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		<div class="flex h-32 flex-col overflow-hidden rounded-lg border bg-muted">
			<div
				class="bg-muted-foreground transition-all duration-300"
				style:height="{position[0]}%"
			></div>
		</div>
		<div class="flex items-center gap-3">
			<span class="text-xs font-medium tracking-wider text-muted-foreground uppercase"
				>{previewCopy("Open", "打开")}</span
			>
			<Slider type="multiple" bind:value={position} max={100} class="flex-1" />
			<span class="text-xs font-medium tracking-wider text-muted-foreground uppercase"
				>{previewCopy("Close", "关闭")}</span
			>
		</div>
	</Card.Content>
	<Card.Footer>
		<ToggleGroup.Root
			type="single"
			value={preset}
			onValueChange={onPresetChange}
			variant="outline"
			spacing={1}
			class="w-full"
		>
			<ToggleGroup.Item value="open" class="flex-1">{previewCopy("Open", "打开")}</ToggleGroup.Item>
			<ToggleGroup.Item value="half" class="flex-1">{previewCopy("Half", "半开")}</ToggleGroup.Item>
			<ToggleGroup.Item value="closed" class="flex-1"
				>{previewCopy("Closed", "关闭")}</ToggleGroup.Item
			>
		</ToggleGroup.Root>
	</Card.Footer>
</Card.Root>
