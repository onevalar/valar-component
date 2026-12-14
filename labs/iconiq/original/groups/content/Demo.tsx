import { useEffect, useState } from "react";
import { demo, disabled, empty, log } from "../../../fixture";
import {
	accordionItems,
	cardCoverSvg,
	cardSample,
	carouselSlides,
	collapsibleItem,
	currentCase,
	faqItems,
	logoEntries,
	ribbonItems,
	testimonialItems,
} from "../../../groups/content/data";
import { Accordion } from "../../registry/accordion";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../registry/b-collapsible";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardImage,
	CardTitle,
} from "../../registry/card";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "../../registry/carousel";
import { FaqPro } from "../../registry/faq-pro";
import { InfiniteRibbon } from "../../registry/infiniteribbon";
import { LogosCarousel } from "../../registry/logo-carousal";
import { Testimonial, Testimonials } from "../../registry/testimonials";

function OriginalCarouselDemo() {
	const [api, setApi] = useState<CarouselApi>();
	const loop = currentCase === "loop" || currentCase === "autoplay";
	const autoplay = currentCase === "autoplay" ? 2200 : false;

	useEffect(() => {
		if (!api) return;
		const onSelect = () => log("slide", api.selectedScrollSnap() + 1);
		api.on("select", onSelect);
		return () => {
			api.off("select", onSelect);
		};
	}, [api]);

	return (
		<div className="w-full px-1 pb-10 sm:px-11 sm:pb-0">
			<Carousel
				aria-label="原版轮播"
				aspectRatio="16/9"
				autoplay={autoplay}
				navPlacement="responsive"
				opts={{ loop }}
				setApi={setApi}
			>
				<CarouselContent>
					{carouselSlides.map((slide) => (
						<CarouselItem key={slide.id}>
							<div className="flex h-full flex-col justify-center gap-1.5 bg-background px-4 py-4">
								<span className="text-[11px] font-semibold tracking-wider text-muted-foreground tabular-nums">
									{slide.kicker}
								</span>
								<h3 className="text-sm font-semibold text-foreground">{slide.title}</h3>
								<p className="text-xs leading-relaxed text-muted-foreground">{slide.caption}</p>
							</div>
						</CarouselItem>
					))}
				</CarouselContent>
				<CarouselPrevious />
				<CarouselNext />
			</Carousel>
		</div>
	);
}

export default function ContentOriginalDemo() {
	if (demo === "accordion") {
		return (
			<div className="w-full">
				<Accordion
					items={accordionItems}
					multiple={currentCase === "multiple"}
					variant={currentCase === "quiet" ? "quiet" : "default"}
				/>
			</div>
		);
	}

	if (demo === "collapsible") {
		return (
			<div className="w-full">
				<Collapsible
					defaultOpen={currentCase === "open"}
					disabled={disabled}
					onOpenChange={(open) => log("open", open)}
				>
					<CollapsibleTrigger>{collapsibleItem.title}</CollapsibleTrigger>
					<CollapsibleContent>
						<p>{collapsibleItem.summary}</p>
						<ul>
							{collapsibleItem.points.map((point) => (
								<li key={point}>{point}</li>
							))}
						</ul>
					</CollapsibleContent>
				</Collapsible>
			</div>
		);
	}

	if (demo === "faq-pro") {
		return (
			<div className="w-full">
				<FaqPro
					defaultOpenFirst
					emptyMessage="暂无问答条目。"
					hideSearch={currentCase === "no-search"}
					items={empty ? [] : faqItems}
					noResultsMessage="没有匹配的问答。"
					onOpenChange={(id) => log("open", id ?? "none")}
					onQueryChange={(q) => log("query", q)}
					searchPlaceholder="搜索问答（如 token、键盘）…"
				/>
			</div>
		);
	}

	if (demo === "card") {
		return (
			<div className="w-full max-w-[340px]">
				<Card
					interactive={currentCase !== "static"}
					onHoverEnd={() => log("hover", false)}
					onHoverStart={() => log("hover", true)}
				>
					<CardImage alt={cardSample.title} inset={currentCase !== "flush"} src={cardCoverSvg} />
					<CardHeader>
						<CardTitle>{cardSample.title}</CardTitle>
						<CardDescription>{cardSample.description}</CardDescription>
						<CardAction>
							<button
								className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent"
								onClick={() => log("action", cardSample.actionLabel)}
								type="button"
							>
								{cardSample.actionLabel}
							</button>
						</CardAction>
					</CardHeader>
					<CardContent>
						<p className="text-xs leading-relaxed text-muted-foreground">{cardSample.body}</p>
					</CardContent>
					<CardFooter className="justify-between py-2.5 text-xs">
						<span>{cardSample.meta}</span>
						<span>{cardSample.badge}</span>
					</CardFooter>
				</Card>
			</div>
		);
	}

	if (demo === "carousel") {
		return <OriginalCarouselDemo />;
	}

	if (demo === "infiniteribbon") {
		return (
			<div className="w-full">
				<InfiniteRibbon
					duration={12}
					fadeEdges={currentCase === "fade"}
					items={ribbonItems}
					pauseOnHover
					reverse={currentCase === "reverse"}
					variant={currentCase === "warning" ? "warning" : "default"}
				/>
			</div>
		);
	}

	if (demo === "logo-carousal") {
		return (
			<div className="w-full">
				<LogosCarousel
					className="gap-2"
					columnCount={currentCase === "two-cols" ? 2 : 3}
					direction={currentCase === "rtl-stagger" ? "rtl" : "ltr"}
				>
					{logoEntries.map((entry) => (
						<div
							className="flex items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 py-3 text-xs font-medium text-foreground"
							key={entry.id}
						>
							<span>{entry.mark}</span>
							<span>{entry.name}</span>
						</div>
					))}
				</LogosCarousel>
			</div>
		);
	}

	const blur = currentCase === "strong-blur" ? 6 : currentCase === "no-blur" ? 0 : 4;
	const dimOpacity = currentCase === "strong-blur" ? 0.16 : 0.25;
	return (
		<div className="w-full">
			<Testimonials
				blur={blur}
				className="text-left text-sm leading-[1.85] sm:text-[15px]"
				dimOpacity={dimOpacity}
				onActiveChange={(idx) => log("active", idx === null ? "none" : idx + 1)}
			>
				{testimonialItems.map((item) => (
					<Testimonial avatar={item.avatar} key={item.id} name={item.name} title={item.title}>
						{item.quote}
					</Testimonial>
				))}
			</Testimonials>
		</div>
	);
}
