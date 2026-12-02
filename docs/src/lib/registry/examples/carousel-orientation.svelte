<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Carousel from "$lib/registry/ui/carousel/index.js";

	const defaultCopy = {
		carousel: "Carousel",
		slide: "Slide",
		previousSlide: "Previous slide",
		nextSlide: "Next slide",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Carousel.Root
	aria-roledescription={copy.carousel}
	opts={{
		align: "start",
	}}
	orientation="vertical"
	class="w-full max-w-xs"
>
	<Carousel.Content class="-mt-1 h-[270px]">
		{#each Array(5) as _, i (i)}
			<Carousel.Item aria-roledescription={copy.slide} class="basis-1/2 pt-1">
				<div class="p-1">
					<Card.Root>
						<Card.Content class="flex items-center justify-center p-6">
							<span class="text-3xl font-semibold">{i + 1}</span>
						</Card.Content>
					</Card.Root>
				</div>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<Carousel.Previous label={copy.previousSlide} />
	<Carousel.Next label={copy.nextSlide} />
</Carousel.Root>
