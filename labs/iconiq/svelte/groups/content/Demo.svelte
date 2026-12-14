<script lang="ts">
	import {
		Accordion,
		AccordionContent,
		AccordionItem,
		AccordionTrigger,
	} from "@valar/svelte-ui/accordion";
	import { Avatar, AvatarFallback, AvatarImage } from "@valar/svelte-ui/avatar";
	import { Badge } from "@valar/svelte-ui/badge";
	import { Button } from "@valar/svelte-ui/button";
	import {
		Card,
		CardAction,
		CardContent,
		CardDescription,
		CardFooter,
		CardHeader,
		CardTitle,
	} from "@valar/svelte-ui/card";
	import {
		Carousel,
		CarouselContent,
		CarouselItem,
		CarouselNext,
		CarouselPrevious,
	} from "@valar/svelte-ui/carousel";
	import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@valar/svelte-ui/collapsible";
	import { demo, disabled, empty, log, reference } from "../../../fixture";
	import "../../../groups/content/content.css";
	import {
		accordionItems,
		cardCoverSvg,
		cardSample,
		carouselSlides,
		collapsibleItem,
		currentCase,
		faqItems,
		getInitials,
		logoEntries,
		ribbonItems,
		testimonialItems,
	} from "../../../groups/content/data";
	import IconiqAccordion from "./IconiqAccordion.svelte";
	import IconiqCard from "./IconiqCard.svelte";
	import IconiqCarousel from "./IconiqCarousel.svelte";
	import IconiqCollapsible from "./IconiqCollapsible.svelte";
	import IconiqFaqPro from "./IconiqFaqPro.svelte";
	import IconiqInfiniteRibbon from "./IconiqInfiniteRibbon.svelte";
	import IconiqLogosCarousel from "./IconiqLogosCarousel.svelte";
	import IconiqTestimonials from "./IconiqTestimonials.svelte";

	const blur = currentCase === "strong-blur" ? 6 : currentCase === "no-blur" ? 0 : 4;
	const dimOpacity = currentCase === "strong-blur" ? 0.16 : 0.25;
	const faqList = empty ? [] : faqItems;
</script>

{#if reference}
	{#if demo === "accordion"}
		<div class="vc-stage">
			{#if currentCase === "multiple"}
				<Accordion onValueChange={(v) => log("change", v.join(",") || "none")} type="multiple">
					{#each accordionItems as item (item.id)}
						<AccordionItem value={item.id}>
							<AccordionTrigger>{item.title}</AccordionTrigger>
							<AccordionContent>{item.content}</AccordionContent>
						</AccordionItem>
					{/each}
				</Accordion>
			{:else}
				<Accordion onValueChange={(v) => log("change", v || "none")} type="single">
					{#each accordionItems as item (item.id)}
						<AccordionItem value={item.id}>
							<AccordionTrigger>{item.title}</AccordionTrigger>
							<AccordionContent>{item.content}</AccordionContent>
						</AccordionItem>
					{/each}
				</Accordion>
			{/if}
		</div>
	{:else if demo === "collapsible"}
		<div class="vc-stage">
			<Collapsible
				defaultOpen={currentCase === "open"}
				{disabled}
				onOpenChange={(v) => log("open", v)}
			>
				<CollapsibleTrigger class="vc-col-trigger vc-focus">
					<span>{collapsibleItem.title}</span>
				</CollapsibleTrigger>
				<CollapsibleContent class="vc-col-body">
					<span>{collapsibleItem.summary}</span>
				</CollapsibleContent>
			</Collapsible>
		</div>
	{:else if demo === "faq-pro"}
		<div class="vc-stage">
			{#if faqList.length === 0}
				<div class="vc-faq-empty">暂无问答条目。</div>
			{:else}
				<Accordion
					defaultValue={faqList[0]?.id}
					onValueChange={(v) => log("open", v || "none")}
					type="single"
				>
					{#each faqList as item (item.id)}
						<AccordionItem disabled={item.disabled} value={item.id}>
							<AccordionTrigger>{item.question}</AccordionTrigger>
							<AccordionContent>{item.answer}</AccordionContent>
						</AccordionItem>
					{/each}
				</Accordion>
			{/if}
		</div>
	{:else if demo === "card"}
		<div class="vc-stage">
			<Card class="mx-auto w-full max-w-[340px]">
				<CardHeader>
					<CardTitle>{cardSample.title}</CardTitle>
					<CardDescription>{cardSample.description}</CardDescription>
					<CardAction>
						<Button onclick={() => log("action", cardSample.actionLabel)} size="sm" variant="outline">
							{cardSample.actionLabel}
						</Button>
					</CardAction>
				</CardHeader>
				<CardContent>
					<p class="text-xs leading-relaxed text-muted-foreground">{cardSample.body}</p>
				</CardContent>
				<CardFooter class="justify-between text-xs text-muted-foreground">
					<span>{cardSample.meta}</span>
					<span>{cardSample.badge}</span>
				</CardFooter>
			</Card>
		</div>
	{:else if demo === "carousel"}
		<div class="vc-stage" style="padding-inline:38px">
			<Carousel opts={{ loop: currentCase === "loop" || currentCase === "autoplay" }}>
				<CarouselContent>
					{#each carouselSlides as slide (slide.id)}
						<CarouselItem>
							<Card>
								<CardHeader>
									<CardDescription>{slide.kicker}</CardDescription>
									<CardTitle>{slide.title}</CardTitle>
								</CardHeader>
								<CardContent>
									<p class="text-xs text-muted-foreground">{slide.caption}</p>
								</CardContent>
							</Card>
						</CarouselItem>
					{/each}
				</CarouselContent>
				<CarouselPrevious />
				<CarouselNext />
			</Carousel>
		</div>
	{:else if demo === "infiniteribbon"}
		<div class="vc-ref-wrap">
			{#each ribbonItems as item (item)}
				<Badge variant={currentCase === "warning" ? "destructive" : "secondary"}>{item}</Badge>
			{/each}
		</div>
	{:else if demo === "logo-carousal"}
		<div class="vc-ref-grid">
			{#each logoEntries as entry (entry.id)}
				<Badge class="justify-center py-2" variant="outline">{entry.mark} {entry.name}</Badge>
			{/each}
		</div>
	{:else}
		<div class="vc-ref-stack">
			{#each testimonialItems as item (item.id)}
				<Card>
					<CardHeader class="py-2.5">
						<div class="flex items-center gap-2">
							<Avatar class="size-6">
								{#if item.avatar}
									<AvatarImage alt={item.name} src={item.avatar} />
								{/if}
								<AvatarFallback>{getInitials(item.name)}</AvatarFallback>
							</Avatar>
							<div>
								<CardTitle class="text-xs">{item.name}</CardTitle>
								<CardDescription class="text-[11px]">{item.title}</CardDescription>
							</div>
						</div>
					</CardHeader>
					<CardContent class="pt-0 pb-2.5 text-xs text-muted-foreground">
						{item.quote}
					</CardContent>
				</Card>
			{/each}
		</div>
	{/if}
{:else if demo === "accordion"}
	<div class="vc-stage">
		<IconiqAccordion
			items={accordionItems}
			multiple={currentCase === "multiple"}
			onValueChange={(ids) => log("change", ids.join(",") || "none")}
			variant={currentCase === "quiet" ? "quiet" : "default"}
		/>
	</div>
{:else if demo === "collapsible"}
	<div class="vc-stage">
		<IconiqCollapsible
			defaultOpen={currentCase === "open"}
			{disabled}
			onOpenChange={(v) => log("open", v)}
			title={collapsibleItem.title}
		>
			<span>{collapsibleItem.summary}</span>
			<ul class="vc-col-list">
				{#each collapsibleItem.points as point (point)}
					<li>{point}</li>
				{/each}
			</ul>
		</IconiqCollapsible>
	</div>
{:else if demo === "faq-pro"}
	<div class="vc-stage">
		<IconiqFaqPro
			defaultOpenFirst
			hideSearch={currentCase === "no-search"}
			items={faqList}
			onOpenChange={(id) => log("open", id ?? "none")}
			onQueryChange={(q) => log("query", q)}
		/>
	</div>
{:else if demo === "card"}
	<div class="vc-stage">
		<IconiqCard
			actionLabel={cardSample.actionLabel}
			badge={cardSample.badge}
			body={cardSample.body}
			description={cardSample.description}
			imageAlt={cardSample.title}
			imageSrc={cardCoverSvg}
			inset={currentCase !== "flush"}
			interactive={currentCase !== "static"}
			meta={cardSample.meta}
			onAction={() => log("action", cardSample.actionLabel)}
			onHoverChange={(h) => log("hover", h)}
			title={cardSample.title}
		/>
	</div>
{:else if demo === "carousel"}
	<div class="vc-stage">
		<IconiqCarousel
			autoplayMs={currentCase === "autoplay" ? 2200 : 0}
			loop={currentCase === "loop" || currentCase === "autoplay"}
			onSelect={(i) => log("slide", i + 1)}
			slides={carouselSlides}
		/>
	</div>
{:else if demo === "infiniteribbon"}
	<IconiqInfiniteRibbon
		duration={12}
		fadeEdges={currentCase === "fade"}
		items={ribbonItems}
		onPauseChange={(p) => log("pause", p)}
		reverse={currentCase === "reverse"}
		variant={currentCase === "warning" ? "warning" : "default"}
	/>
{:else if demo === "logo-carousal"}
	<IconiqLogosCarousel
		columnCount={currentCase === "two-cols" ? 2 : 3}
		direction={currentCase === "rtl-stagger" ? "rtl" : "ltr"}
		logos={logoEntries}
		onCycle={(step) => log("cycle", step)}
	/>
{:else}
	<div class="vc-stage">
		<IconiqTestimonials
			{blur}
			{dimOpacity}
			items={testimonialItems}
			onActiveChange={(idx) => log("active", idx === null ? "none" : idx + 1)}
		/>
	</div>
{/if}
