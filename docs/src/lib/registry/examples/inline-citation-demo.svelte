<script lang="ts">
	import * as HoverCard from "$lib/registry/ui/hover-card/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		serverComponentsText = "Server Components",
		opensInANewTab = "(opens in a new tab)",
		linkingAndNavigating = "Linking and Navigating",
		sendAResponseAsASeries = "Send a response as a series of chunks.",
		howTheAppRouterStreamsA = "How the App Router streams a route to the browser.",
		showAnInstantLoadingStateFor = "Show an instant loading state for a route segment.",
		componentsThatRenderAheadOfTime = "Components that render ahead of time, on the server.",
		displayAFallbackUntilItsChildren = "Display a fallback until its children have finished loading.",
		aLoadingTsxFileDoesThe = "A loading.tsx file does the same for a whole route segment.",
		serverComponentsHelpHereBecauseTheir = "Server Components help here, because their code never ships to the browser.",
		itAllRunsOverChunkedTransfer = "It all runs over chunked transfer encoding, so there is nothing extra to set up.",
		nextJsStreamsARouteIn = "Next.js streams a route in chunks, so the page shows up before every request finishes.",
		wrapASlowPartOfThe = "Wrap a slow part of the page in a Suspense boundary and React sends the fallback first. When the data resolves, the finished HTML streams into the same response and replaces the fallback, with no extra request from the browser.",
	} = $props();

	type Source = {
		url: string;
		title: string;
		description: string;
	};

	const sources = $derived({
		streaming: {
			url: "https://nextjs.org/docs/app/getting-started/linking-and-navigating#streaming",
			title: linkingAndNavigating,
			description: howTheAppRouterStreamsA,
		},
		suspense: {
			url: "https://react.dev/reference/react/Suspense",
			title: "<Suspense>",
			description: displayAFallbackUntilItsChildren,
		},
		serverComponents: {
			url: "https://react.dev/reference/rsc/server-components",
			title: serverComponentsText,
			description: componentsThatRenderAheadOfTime,
		},
		loading: {
			url: "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
			title: "loading.js",
			description: showAnInstantLoadingStateFor,
		},
		chunked: {
			url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Transfer-Encoding",
			title: "Transfer-Encoding",
			description: sendAResponseAsASeries,
		},
	} satisfies Record<string, Source>);

	function hostname(url: string) {
		return new URL(url).hostname.replace(/^www\./, "");
	}
</script>

{#snippet citation(source: Source)}
	{@const host = hostname(source.url)}
	<HoverCard.Root openDelay={10} closeDelay={100}>
		<HoverCard.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="secondary" size="xs">
					{host}
				</Button>
			{/snippet}
		</HoverCard.Trigger>
		<HoverCard.Content class="flex w-64 flex-col gap-1">
			<div class="font-medium">{source.title}</div>
			<p class="text-muted-foreground">{source.description}</p>
			<a
				href={source.url}
				target="_blank"
				rel="noreferrer"
				class="text-xs text-muted-foreground underline-offset-4 hover:underline"
			>
				{host}
				<span class="sr-only"> {opensInANewTab}</span>
			</a>
		</HoverCard.Content>
	</HoverCard.Root>
{/snippet}

<div class="mx-auto flex max-w-sm flex-col gap-3 py-6 text-sm leading-relaxed">
	<p>
		{nextJsStreamsARouteIn}
		{@render citation(sources.streaming)}
	</p>
	<p>
		{wrapASlowPartOfThe}
		{@render citation(sources.suspense)}
		{serverComponentsHelpHereBecauseTheir}
		{@render citation(sources.serverComponents)}
	</p>
	<p>
		{aLoadingTsxFileDoesThe}
		{@render citation(sources.loading)}
		{itAllRunsOverChunkedTransfer}
		{@render citation(sources.chunked)}
	</p>
</div>
