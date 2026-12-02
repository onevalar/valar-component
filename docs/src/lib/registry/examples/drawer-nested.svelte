<script lang="ts">
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import { IsMobile } from "$lib/registry/hooks/is-mobile.svelte.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		openDrawer: "Open Drawer",
		drawer: "Drawer",
		openAnotherDrawerFromTheSame: "Open another drawer from the same direction.",
		openNestedDrawer: "Open Nested Drawer",
		nestedDrawer: "Nested Drawer",
		theParentDrawerStaysMountedBehind: "The parent drawer stays mounted behind this one.",
		openThirdDrawer: "Open Third Drawer",
		thirdDrawer: "Third Drawer",
		twoDrawersAreStackedBehindThis: "Two drawers are stacked behind this one.",
		openFourthDrawer: "Open Fourth Drawer",
		fourthDrawer: "Fourth Drawer",
		thisIsTheFrontmostDrawerIn: "This is the frontmost drawer in the stack.",
		close: "Close",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const isMobile = new IsMobile();
	const direction = $derived(isMobile.current ? "bottom" : "right");
</script>

{#snippet placeholder()}
	<div class="flex-1 p-4">
		<div
			class="bg-muted group-data-[vaul-drawer-direction=bottom]/drawer-content:aspect-video group-data-[vaul-drawer-direction=bottom]/drawer-content:w-full group-data-[vaul-drawer-direction=right]/drawer-content:size-full"
		></div>
	</div>
{/snippet}

<Drawer.Root {direction}>
	<Drawer.Trigger class={buttonVariants({ variant: "secondary" })}>{copy.openDrawer}</Drawer.Trigger
	>
	<Drawer.Content>
		<Drawer.Header>
			<Drawer.Title>{copy.drawer}</Drawer.Title>
			<Drawer.Description>{copy.openAnotherDrawerFromTheSame}</Drawer.Description>
		</Drawer.Header>
		{@render placeholder()}
		<Drawer.Footer>
			<Drawer.NestedRoot {direction}>
				<Drawer.Trigger class={buttonVariants({ variant: "outline" })}>
					{copy.openNestedDrawer}
				</Drawer.Trigger>
				<Drawer.Content>
					<Drawer.Header>
						<Drawer.Title>{copy.nestedDrawer}</Drawer.Title>
						<Drawer.Description>
							{copy.theParentDrawerStaysMountedBehind}
						</Drawer.Description>
					</Drawer.Header>
					{@render placeholder()}
					<Drawer.Footer>
						<Drawer.NestedRoot {direction}>
							<Drawer.Trigger class={buttonVariants({ variant: "outline" })}>
								{copy.openThirdDrawer}
							</Drawer.Trigger>
							<Drawer.Content>
								<Drawer.Header>
									<Drawer.Title>{copy.thirdDrawer}</Drawer.Title>
									<Drawer.Description>{copy.twoDrawersAreStackedBehindThis}</Drawer.Description>
								</Drawer.Header>
								{@render placeholder()}
								<Drawer.Footer>
									<Drawer.NestedRoot {direction}>
										<Drawer.Trigger class={buttonVariants({ variant: "outline" })}>
											{copy.openFourthDrawer}
										</Drawer.Trigger>
										<Drawer.Content>
											<Drawer.Header>
												<Drawer.Title>{copy.fourthDrawer}</Drawer.Title>
												<Drawer.Description>
													{copy.thisIsTheFrontmostDrawerIn}
												</Drawer.Description>
											</Drawer.Header>
											{@render placeholder()}
											<Drawer.Footer>
												<Drawer.Close class={buttonVariants({ variant: "outline" })}>
													{copy.close}
												</Drawer.Close>
											</Drawer.Footer>
										</Drawer.Content>
									</Drawer.NestedRoot>
									<Drawer.Close class={buttonVariants({ variant: "outline" })}
										>{copy.close}</Drawer.Close
									>
								</Drawer.Footer>
							</Drawer.Content>
						</Drawer.NestedRoot>
						<Drawer.Close class={buttonVariants({ variant: "outline" })}>{copy.close}</Drawer.Close>
					</Drawer.Footer>
				</Drawer.Content>
			</Drawer.NestedRoot>
			<Drawer.Close class={buttonVariants({ variant: "outline" })}>{copy.close}</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>
