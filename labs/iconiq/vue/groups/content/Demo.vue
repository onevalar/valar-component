<script setup lang="ts">
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@valar/vue-ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@valar/vue-ui/avatar";
import { Badge } from "@valar/vue-ui/badge";
import { Button } from "@valar/vue-ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@valar/vue-ui/card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@valar/vue-ui/carousel";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@valar/vue-ui/collapsible";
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
import IconiqAccordion from "./IconiqAccordion.vue";
import IconiqCard from "./IconiqCard.vue";
import IconiqCarousel from "./IconiqCarousel.vue";
import IconiqCollapsible from "./IconiqCollapsible.vue";
import IconiqFaqPro from "./IconiqFaqPro.vue";
import IconiqInfiniteRibbon from "./IconiqInfiniteRibbon.vue";
import IconiqLogosCarousel from "./IconiqLogosCarousel.vue";
import IconiqTestimonials from "./IconiqTestimonials.vue";

const blur = currentCase === "strong-blur" ? 6 : currentCase === "no-blur" ? 0 : 4;
const dimOpacity = currentCase === "strong-blur" ? 0.16 : 0.25;
const faqList = empty ? [] : faqItems;
</script>

<template>
	<template v-if="reference">
		<div v-if="demo === 'accordion'" class="vc-stage">
			<Accordion
				:type="currentCase === 'multiple' ? 'multiple' : 'single'"
				collapsible
				@update:model-value="(v) => log('change', Array.isArray(v) ? v.join(',') || 'none' : v || 'none')"
			>
				<AccordionItem v-for="item in accordionItems" :key="item.id" :value="item.id">
					<AccordionTrigger>{{ item.title }}</AccordionTrigger>
					<AccordionContent>{{ item.content }}</AccordionContent>
				</AccordionItem>
			</Accordion>
		</div>

		<div v-else-if="demo === 'collapsible'" class="vc-stage">
			<Collapsible
				:default-open="currentCase === 'open'"
				:disabled="disabled"
				@update:open="(v) => log('open', v)"
			>
				<CollapsibleTrigger class="vc-col-trigger vc-focus">
					<span>{{ collapsibleItem.title }}</span>
				</CollapsibleTrigger>
				<CollapsibleContent class="vc-col-body">
					<span>{{ collapsibleItem.summary }}</span>
				</CollapsibleContent>
			</Collapsible>
		</div>

		<div v-else-if="demo === 'faq-pro'" class="vc-stage">
			<div v-if="faqList.length === 0" class="vc-faq-empty">暂无问答条目。</div>
			<Accordion
				v-else
				type="single"
				collapsible
				:default-value="faqList[0]?.id"
				@update:model-value="(v) => log('open', v || 'none')"
			>
				<AccordionItem
					v-for="item in faqList"
					:key="item.id"
					:disabled="item.disabled"
					:value="item.id"
				>
					<AccordionTrigger>{{ item.question }}</AccordionTrigger>
					<AccordionContent>{{ item.answer }}</AccordionContent>
				</AccordionItem>
			</Accordion>
		</div>

		<div v-else-if="demo === 'card'" class="vc-stage">
			<Card class="mx-auto w-full max-w-[340px]">
				<CardHeader>
					<CardTitle>{{ cardSample.title }}</CardTitle>
					<CardDescription>{{ cardSample.description }}</CardDescription>
					<CardAction>
						<Button size="sm" variant="outline" @click="log('action', cardSample.actionLabel)">
							{{ cardSample.actionLabel }}
						</Button>
					</CardAction>
				</CardHeader>
				<CardContent>
					<p class="text-xs leading-relaxed text-muted-foreground">{{ cardSample.body }}</p>
				</CardContent>
				<CardFooter class="justify-between text-xs text-muted-foreground">
					<span>{{ cardSample.meta }}</span>
					<span>{{ cardSample.badge }}</span>
				</CardFooter>
			</Card>
		</div>

		<div v-else-if="demo === 'carousel'" class="vc-stage" style="padding-inline: 38px">
			<Carousel :opts="{ loop: currentCase === 'loop' || currentCase === 'autoplay' }">
				<CarouselContent>
					<CarouselItem v-for="slide in carouselSlides" :key="slide.id">
						<Card>
							<CardHeader>
								<CardDescription>{{ slide.kicker }}</CardDescription>
								<CardTitle>{{ slide.title }}</CardTitle>
							</CardHeader>
							<CardContent>
								<p class="text-xs text-muted-foreground">{{ slide.caption }}</p>
							</CardContent>
						</Card>
					</CarouselItem>
				</CarouselContent>
				<CarouselPrevious />
				<CarouselNext />
			</Carousel>
		</div>

		<div v-else-if="demo === 'infiniteribbon'" class="vc-ref-wrap">
			<Badge
				v-for="item in ribbonItems"
				:key="item"
				:variant="currentCase === 'warning' ? 'destructive' : 'secondary'"
			>
				{{ item }}
			</Badge>
		</div>

		<div v-else-if="demo === 'logo-carousal'" class="vc-ref-grid">
			<Badge v-for="entry in logoEntries" :key="entry.id" class="justify-center py-2" variant="outline">
				{{ entry.mark }} {{ entry.name }}
			</Badge>
		</div>

		<div v-else class="vc-ref-stack">
			<Card v-for="item in testimonialItems" :key="item.id">
				<CardHeader class="py-2.5">
					<div class="flex items-center gap-2">
						<Avatar class="size-6">
							<AvatarImage v-if="item.avatar" :alt="item.name" :src="item.avatar" />
							<AvatarFallback>{{ getInitials(item.name) }}</AvatarFallback>
						</Avatar>
						<div>
							<CardTitle class="text-xs">{{ item.name }}</CardTitle>
							<CardDescription class="text-[11px]">{{ item.title }}</CardDescription>
						</div>
					</div>
				</CardHeader>
				<CardContent class="pt-0 pb-2.5 text-xs text-muted-foreground">
					{{ item.quote }}
				</CardContent>
			</Card>
		</div>
	</template>

	<div v-else-if="demo === 'accordion'" class="vc-stage">
		<IconiqAccordion
			:items="accordionItems"
			:multiple="currentCase === 'multiple'"
			:variant="currentCase === 'quiet' ? 'quiet' : 'default'"
			@value-change="(ids) => log('change', ids.join(',') || 'none')"
		/>
	</div>

	<div v-else-if="demo === 'collapsible'" class="vc-stage">
		<IconiqCollapsible
			:default-open="currentCase === 'open'"
			:disabled="disabled"
			:title="collapsibleItem.title"
			@open-change="(v) => log('open', v)"
		>
			<span>{{ collapsibleItem.summary }}</span>
			<ul class="vc-col-list">
				<li v-for="point in collapsibleItem.points" :key="point">{{ point }}</li>
			</ul>
		</IconiqCollapsible>
	</div>

	<div v-else-if="demo === 'faq-pro'" class="vc-stage">
		<IconiqFaqPro
			default-open-first
			:hide-search="currentCase === 'no-search'"
			:items="faqList"
			@open-change="(id) => log('open', id ?? 'none')"
			@query-change="(q) => log('query', q)"
		/>
	</div>

	<div v-else-if="demo === 'card'" class="vc-stage">
		<IconiqCard
			:action-label="cardSample.actionLabel"
			:badge="cardSample.badge"
			:body="cardSample.body"
			:description="cardSample.description"
			:image-alt="cardSample.title"
			:image-src="cardCoverSvg"
			:inset="currentCase !== 'flush'"
			:interactive="currentCase !== 'static'"
			:meta="cardSample.meta"
			:title="cardSample.title"
			@action="log('action', cardSample.actionLabel)"
			@hover-change="(h) => log('hover', h)"
		/>
	</div>

	<div v-else-if="demo === 'carousel'" class="vc-stage">
		<IconiqCarousel
			:autoplay-ms="currentCase === 'autoplay' ? 2200 : 0"
			:loop="currentCase === 'loop' || currentCase === 'autoplay'"
			:slides="carouselSlides"
			@select="(i) => log('slide', i + 1)"
		/>
	</div>

	<IconiqInfiniteRibbon
		v-else-if="demo === 'infiniteribbon'"
		:duration="12"
		:fade-edges="currentCase === 'fade'"
		:items="ribbonItems"
		:reverse="currentCase === 'reverse'"
		:variant="currentCase === 'warning' ? 'warning' : 'default'"
		@pause-change="(p) => log('pause', p)"
	/>

	<IconiqLogosCarousel
		v-else-if="demo === 'logo-carousal'"
		:column-count="currentCase === 'two-cols' ? 2 : 3"
		:direction="currentCase === 'rtl-stagger' ? 'rtl' : 'ltr'"
		:logos="logoEntries"
		@cycle="(step) => log('cycle', step)"
	/>

	<div v-else class="vc-stage">
		<IconiqTestimonials
			:blur="blur"
			:dim-opacity="dimOpacity"
			:items="testimonialItems"
			@active-change="(idx) => log('active', idx === null ? 'none' : idx + 1)"
		/>
	</div>
</template>
