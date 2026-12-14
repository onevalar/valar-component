import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@valar/react-ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@valar/react-ui/avatar";
import { Badge } from "@valar/react-ui/badge";
import { Button } from "@valar/react-ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@valar/react-ui/card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@valar/react-ui/carousel";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@valar/react-ui/collapsible";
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
import { IconiqAccordion, IconiqCollapsible, IconiqFaqPro } from "./Disclosure";
import {
	IconiqCard,
	IconiqCarousel,
	IconiqInfiniteRibbon,
	IconiqLogosCarousel,
	IconiqTestimonials,
} from "./Showcase";

function ReferenceDemo() {
	if (demo === "accordion") {
		if (currentCase === "multiple") {
			return (
				<div className="vc-stage">
					<Accordion onValueChange={(v) => log("change", v)} type="multiple">
						{accordionItems.map((item) => (
							<AccordionItem key={item.id} value={item.id}>
								<AccordionTrigger>{item.title}</AccordionTrigger>
								<AccordionContent>{item.content}</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</div>
			);
		}
		return (
			<div className="vc-stage">
				<Accordion collapsible onValueChange={(v) => log("change", v || "none")} type="single">
					{accordionItems.map((item) => (
						<AccordionItem key={item.id} value={item.id}>
							<AccordionTrigger>{item.title}</AccordionTrigger>
							<AccordionContent>{item.content}</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		);
	}

	if (demo === "collapsible") {
		return (
			<div className="vc-stage">
				<Collapsible
					defaultOpen={currentCase === "open"}
					disabled={disabled}
					onOpenChange={(v) => log("open", v)}
				>
					<CollapsibleTrigger className="vc-col-trigger vc-focus">
						<span>{collapsibleItem.title}</span>
					</CollapsibleTrigger>
					<CollapsibleContent className="vc-col-body">
						<span>{collapsibleItem.summary}</span>
					</CollapsibleContent>
				</Collapsible>
			</div>
		);
	}

	if (demo === "faq-pro") {
		const list = empty ? [] : faqItems;
		return (
			<div className="vc-stage">
				{list.length === 0 ? (
					<div className="vc-faq-empty">暂无问答条目。</div>
				) : (
					<Accordion
						collapsible
						defaultValue={list[0]?.id}
						onValueChange={(v) => log("open", v || "none")}
						type="single"
					>
						{list.map((item) => (
							<AccordionItem disabled={item.disabled} key={item.id} value={item.id}>
								<AccordionTrigger>{item.question}</AccordionTrigger>
								<AccordionContent>{item.answer}</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				)}
			</div>
		);
	}

	if (demo === "card") {
		return (
			<div className="vc-stage">
				<Card className="mx-auto w-full max-w-[340px]">
					<CardHeader>
						<CardTitle>{cardSample.title}</CardTitle>
						<CardDescription>{cardSample.description}</CardDescription>
						<CardAction>
							<Button onClick={() => log("action", cardSample.actionLabel)} size="sm" variant="outline">
								{cardSample.actionLabel}
							</Button>
						</CardAction>
					</CardHeader>
					<CardContent>
						<p className="text-xs leading-relaxed text-muted-foreground">{cardSample.body}</p>
					</CardContent>
					<CardFooter className="justify-between text-xs text-muted-foreground">
						<span>{cardSample.meta}</span>
						<span>{cardSample.badge}</span>
					</CardFooter>
				</Card>
			</div>
		);
	}

	if (demo === "carousel") {
		return (
			<div className="vc-stage" style={{ paddingInline: 38 }}>
				<Carousel opts={{ loop: currentCase === "loop" || currentCase === "autoplay" }}>
					<CarouselContent>
						{carouselSlides.map((slide) => (
							<CarouselItem key={slide.id}>
								<Card>
									<CardHeader>
										<CardDescription>{slide.kicker}</CardDescription>
										<CardTitle>{slide.title}</CardTitle>
									</CardHeader>
									<CardContent>
										<p className="text-xs text-muted-foreground">{slide.caption}</p>
									</CardContent>
								</Card>
							</CarouselItem>
						))}
					</CarouselContent>
					<CarouselPrevious />
					<CarouselNext />
				</Carousel>
			</div>
		);
	}

	if (demo === "infiniteribbon") {
		return (
			<div className="vc-ref-wrap">
				{ribbonItems.map((item) => (
					<Badge key={item} variant={currentCase === "warning" ? "destructive" : "secondary"}>
						{item}
					</Badge>
				))}
			</div>
		);
	}

	if (demo === "logo-carousal") {
		return (
			<div className="vc-ref-grid">
				{logoEntries.map((entry) => (
					<Badge className="justify-center py-2" key={entry.id} variant="outline">
						{entry.mark} {entry.name}
					</Badge>
				))}
			</div>
		);
	}

	return (
		<div className="vc-ref-stack">
			{testimonialItems.map((item) => (
				<Card key={item.id}>
					<CardHeader className="py-2.5">
						<div className="flex items-center gap-2">
							<Avatar className="size-6">
								{item.avatar ? <AvatarImage alt={item.name} src={item.avatar} /> : null}
								<AvatarFallback>{getInitials(item.name)}</AvatarFallback>
							</Avatar>
							<div>
								<CardTitle className="text-xs">{item.name}</CardTitle>
								<CardDescription className="text-[11px]">{item.title}</CardDescription>
							</div>
						</div>
					</CardHeader>
					<CardContent className="pt-0 pb-2.5 text-xs text-muted-foreground">
						{item.quote}
					</CardContent>
				</Card>
			))}
		</div>
	);
}

export default function ContentReactDemo() {
	if (reference) return <ReferenceDemo />;

	if (demo === "accordion") {
		return (
			<div className="vc-stage">
				<IconiqAccordion
					items={accordionItems}
					multiple={currentCase === "multiple"}
					onValueChange={(ids) => log("change", ids.join(",") || "none")}
					variant={currentCase === "quiet" ? "quiet" : "default"}
				/>
			</div>
		);
	}

	if (demo === "collapsible") {
		return (
			<div className="vc-stage">
				<IconiqCollapsible
					defaultOpen={currentCase === "open"}
					disabled={disabled}
					onOpenChange={(v) => log("open", v)}
					title={collapsibleItem.title}
				>
					<span>{collapsibleItem.summary}</span>
					<ul className="vc-col-list">
						{collapsibleItem.points.map((point) => (
							<li key={point}>{point}</li>
						))}
					</ul>
				</IconiqCollapsible>
			</div>
		);
	}

	if (demo === "faq-pro") {
		return (
			<div className="vc-stage">
				<IconiqFaqPro
					defaultOpenFirst
					hideSearch={currentCase === "no-search"}
					items={empty ? [] : faqItems}
					onOpenChange={(id) => log("open", id ?? "none")}
					onQueryChange={(q) => log("query", q)}
				/>
			</div>
		);
	}

	if (demo === "card") {
		return (
			<div className="vc-stage">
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
		);
	}

	if (demo === "carousel") {
		return (
			<div className="vc-stage">
				<IconiqCarousel
					autoplayMs={currentCase === "autoplay" ? 2200 : 0}
					loop={currentCase === "loop" || currentCase === "autoplay"}
					onSelect={(i) => log("slide", i + 1)}
					slides={carouselSlides}
				/>
			</div>
		);
	}

	if (demo === "infiniteribbon") {
		return (
			<IconiqInfiniteRibbon
				duration={12}
				fadeEdges={currentCase === "fade"}
				items={ribbonItems}
				onPauseChange={(p) => log("pause", p)}
				reverse={currentCase === "reverse"}
				variant={currentCase === "warning" ? "warning" : "default"}
			/>
		);
	}

	if (demo === "logo-carousal") {
		return (
			<IconiqLogosCarousel
				columnCount={currentCase === "two-cols" ? 2 : 3}
				direction={currentCase === "rtl-stagger" ? "rtl" : "ltr"}
				logos={logoEntries}
				onCycle={(step) => log("cycle", step)}
			/>
		);
	}

	const blur = currentCase === "strong-blur" ? 6 : currentCase === "no-blur" ? 0 : 4;
	const dimOpacity = currentCase === "strong-blur" ? 0.16 : 0.25;
	return (
		<div className="vc-stage">
			<IconiqTestimonials
				blur={blur}
				dimOpacity={dimOpacity}
				items={testimonialItems}
				onActiveChange={(idx) => log("active", idx === null ? "none" : idx + 1)}
			/>
		</div>
	);
}
