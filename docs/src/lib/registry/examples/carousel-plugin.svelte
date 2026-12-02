<script lang="ts">
	import Autoplay from "embla-carousel-autoplay";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Carousel from "$lib/registry/ui/carousel/index.js";

	const defaultCopy = {
		carousel: "Carousel",
		slide: "Slide",
		previousSlide: "Previous slide",
		nextSlide: "Next slide",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const plugin = Autoplay({ delay: 2000, stopOnInteraction: true });
</script>

<Carousel.Root
	aria-roledescription={copy.carousel}
	plugins={[plugin]}
	class="w-full max-w-[10rem] sm:max-w-xs"
	onmouseenter={plugin.stop}
	onmouseleave={plugin.reset}
>
	<Carousel.Content>
		{#each Array(5) as _, i (i)}
			<Carousel.Item aria-roledescription={copy.slide}>
				<div class="p-1">
					<Card.Root>
						<Card.Content class="flex aspect-square items-center justify-center p-6">
							<span class="text-4xl font-semibold">{i + 1}</span>
						</Card.Content>
					</Card.Root>
				</div>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<Carousel.Previous label={copy.previousSlide} />
	<Carousel.Next label={copy.nextSlide} />
</Carousel.Root>
