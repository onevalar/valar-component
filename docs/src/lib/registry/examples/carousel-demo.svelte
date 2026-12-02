<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Carousel from "$lib/registry/ui/carousel/index.js";

	const defaultCopy = {
		carousel: "Carousel",
		numberedSlides: "Numbered slides",
		slide: "Slide",
		previousSlide: "Previous slide",
		nextSlide: "Next slide",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<!-- Leave room in the host for the arrows positioned 3rem beyond either slide edge. -->
<Carousel.Root
	aria-roledescription={copy.carousel}
	aria-label={copy.numberedSlides}
	class="mx-auto w-[calc(100%-6rem)] max-w-48 sm:max-w-xs"
>
	<Carousel.Content>
		{#each Array(5), i}
			<Carousel.Item aria-roledescription={copy.slide}>
				<div class="p-1">
					<Card.Root>
						<Card.Content class="flex aspect-square items-center justify-center p-6">
							<span class="text-xl font-semibold tabular-nums text-foreground">{i + 1}</span>
						</Card.Content>
					</Card.Root>
				</div>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<Carousel.Previous label={copy.previousSlide} />
	<Carousel.Next label={copy.nextSlide} />
</Carousel.Root>
