<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import Metadata from "$lib/components/metadata.svelte";
	import UiRenderer from "$lib/components/ui-renderer.svelte";
	import { getLocale } from "$lib/i18n/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { galleryExamples } from "./examples.js";

	const locale = $derived(getLocale());
	const zh = $derived(locale === "zh");
	const examples = $derived(galleryExamples(locale));
	const title = $derived(zh ? "积木样板" : "Building block gallery");
</script>

<Metadata
	{title}
	description={zh
		? "助手可以用来拼界面的全部组件。"
		: "Explore the components the assistant can use to build interfaces."}
/>

<div class="container-wrapper px-4 py-8 sm:px-6">
	<div class="mx-auto flex max-w-5xl flex-col gap-6">
		<header class="flex flex-col gap-1">
			<h1 class="text-3xl font-semibold tracking-tight">{title}</h1>
			<p class="text-muted-foreground">
				{zh
					? `助手用这 ${examples.length} 种积木拼界面，样式只能选这里提供的选项。`
					: `The assistant builds interfaces from these ${examples.length} components using the style options shown here.`}
			</p>
		</header>
		<ul class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] gap-4">
			{#each examples as { type, name, useWhen, result } (`${locale}-${type}`)}
				<li class="flex">
					<Card.Root class="w-full">
						<Card.Header>
							<Card.Title
								>{name}
								<span class="font-mono text-xs text-muted-foreground">{type}</span></Card.Title
							>
							<Card.Description>{useWhen}</Card.Description>
							{#if !result.ok}<Card.Action
									><Badge variant="destructive">{zh ? "示例无效" : "Invalid example"}</Badge
									></Card.Action
								>{/if}
						</Card.Header>
						<Card.Content>
							<div class="rounded-lg border bg-background p-4">
								{#if result.ok}
									<UiRenderer root={result.root} {locale} />
								{:else}
									<p class="text-sm">
										{zh
											? result.errors.join("；")
											: `The ${type} example does not match its schema.`}
									</p>
								{/if}
							</div>
						</Card.Content>
					</Card.Root>
				</li>
			{/each}
		</ul>
	</div>
</div>
