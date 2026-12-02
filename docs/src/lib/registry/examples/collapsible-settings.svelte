<script lang="ts">
	import MaximizeIcon from "@lucide/svelte/icons/maximize";
	import MinimizeIcon from "@lucide/svelte/icons/minimize";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	const defaultCopy = {
		radius: "Radius",
		setTheCornerRadiusOfThe: "Set the corner radius of the element.",
		radiusTopLeft: "Radius Top Left",
		radiusTopRight: "Radius Top Right",
		radiusBottomLeft: "Radius Bottom Left",
		radiusBottomRight: "Radius Bottom Right",
		showFewerCorners: "Show fewer corners",
		showAllCorners: "Show all corners",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let isOpen = $state(false);
</script>

<Card.Root class="mx-auto w-full max-w-xs" size="sm">
	<Card.Header>
		<Card.Title>{copy.radius}</Card.Title>
		<Card.Description>{copy.setTheCornerRadiusOfThe}</Card.Description>
	</Card.Header>
	<Card.Content>
		<Collapsible.Root bind:open={isOpen} class="flex items-start gap-2">
			<Field.Group class="grid w-full grid-cols-2 gap-2">
				<Field.Field>
					<Field.Label for="radius-top-left" class="sr-only">{copy.radiusTopLeft}</Field.Label>
					<Input id="radius-top-left" placeholder="0" value={0} />
				</Field.Field>
				<Field.Field>
					<Field.Label for="radius-top-right" class="sr-only">{copy.radiusTopRight}</Field.Label>
					<Input id="radius-top-right" placeholder="0" value={0} />
				</Field.Field>
				<Collapsible.Content class="col-span-full grid grid-cols-subgrid gap-2">
					<Field.Field>
						<Field.Label for="radius-bottom-left" class="sr-only"
							>{copy.radiusBottomLeft}</Field.Label
						>
						<Input id="radius-bottom-left" placeholder="0" value={0} />
					</Field.Field>
					<Field.Field>
						<Field.Label for="radius-bottom-right" class="sr-only"
							>{copy.radiusBottomRight}</Field.Label
						>
						<Input id="radius-bottom-right" placeholder="0" value={0} />
					</Field.Field>
				</Collapsible.Content>
			</Field.Group>
			<Collapsible.Trigger>
				{#snippet child({ props })}
					<Button
						{...props}
						aria-label={isOpen ? copy.showFewerCorners : copy.showAllCorners}
						variant="outline"
						size="icon"
					>
						{#if isOpen}
							<MinimizeIcon />
						{:else}
							<MaximizeIcon />
						{/if}
					</Button>
				{/snippet}
			</Collapsible.Trigger>
		</Collapsible.Root>
	</Card.Content>
</Card.Root>
