<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";
	import { IsMobile } from "$lib/registry/hooks/is-mobile.svelte.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button, buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		openDrawer: "Open Drawer",
		pickADeliveryTime: "Pick a delivery time",
		weLlPrepareYourOrderAs: "We'll prepare your order as soon as possible.",
		confirmDeliveryTime: "Confirm Delivery Time",
		cancel: "Cancel",
		standardDelivery: "Standard delivery",
		label2535MinDriverAssignedNow: "25–35 min · Driver assigned now",
		fastest: "Fastest",
		label500Pm515Pm: "5:00 PM – 5:15 PM",
		prepStartsAt445Pm: "Prep starts at 4:45 PM",
		label530Pm545Pm: "5:30 PM – 5:45 PM",
		goodIfYouReHeadingHome: "Good if you're heading home",
		label600Pm615Pm: "6:00 PM – 6:15 PM",
		mostPopularHighDemand: "Most popular · High demand",
		label630Pm645Pm: "6:30 PM – 6:45 PM",
		lastSlotBeforeKitchenCloses: "Last slot before kitchen closes",
		deliveryTimeConfirmed: "Delivery time confirmed",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const deliveryTimes = $derived([
		{
			value: "asap",
			id: "delivery-asap",
			label: copy.standardDelivery,
			description: copy.label2535MinDriverAssignedNow,
			badge: copy.fastest,
		},
		{
			value: "5-00",
			id: "delivery-5-00",
			label: copy.label500Pm515Pm,
			description: copy.prepStartsAt445Pm,
		},
		{
			value: "5-30",
			id: "delivery-5-30",
			label: copy.label530Pm545Pm,
			description: copy.goodIfYouReHeadingHome,
		},
		{
			value: "6-00",
			id: "delivery-6-00",
			label: copy.label600Pm615Pm,
			description: copy.mostPopularHighDemand,
		},
		{
			value: "6-30",
			id: "delivery-6-30",
			label: copy.label630Pm645Pm,
			description: copy.lastSlotBeforeKitchenCloses,
		},
	]);

	let open = $state(false);
	let deliveryTime = $state("asap");
	const isMobile = new IsMobile();

	function handleConfirm() {
		const selected = deliveryTimes.find((time) => time.value === deliveryTime);

		if (!selected) {
			return;
		}

		open = false;
		toast(copy.deliveryTimeConfirmed, {
			description: selected.label,
		});
	}
</script>

<Drawer.Root bind:open direction={isMobile.current ? "bottom" : "right"}>
	<Drawer.Trigger class={buttonVariants({ variant: "secondary" })}>{copy.openDrawer}</Drawer.Trigger
	>
	<Drawer.Content>
		<Drawer.Header>
			<Drawer.Title>{copy.pickADeliveryTime}</Drawer.Title>
			<Drawer.Description>{copy.weLlPrepareYourOrderAs}</Drawer.Description>
		</Drawer.Header>
		<div class="flex-1 overflow-y-auto p-4">
			<RadioGroup.Root bind:value={deliveryTime} class="gap-2">
				{#each deliveryTimes as time (time.value)}
					<Field.Label for={time.id}>
						<Field.Field orientation="horizontal">
							<Field.Content>
								<Field.Title class="flex items-center gap-2">
									{time.label}
									{#if time.badge}
										<Badge variant="secondary">{time.badge}</Badge>
									{/if}
								</Field.Title>
								<Field.Description>{time.description}</Field.Description>
							</Field.Content>
							<RadioGroup.Item value={time.value} id={time.id} />
						</Field.Field>
					</Field.Label>
				{/each}
			</RadioGroup.Root>
		</div>
		<Drawer.Footer>
			<Button onclick={handleConfirm}>{copy.confirmDeliveryTime}</Button>
			<Drawer.Close class={buttonVariants({ variant: "outline" })}>{copy.cancel}</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>
