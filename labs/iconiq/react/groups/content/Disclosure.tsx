import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@valar/react-ui/accordion";
import { Button } from "@valar/react-ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@valar/react-ui/collapsible";
import { Input } from "@valar/react-ui/input";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
	type AccordionEntry,
	type FaqEntry,
	getInitialFaqOpenId,
	matchesFaqQuery,
	resolveFaqOpenId,
	splitHighlight,
} from "../../../groups/content/data";

function ChevronIcon({ className }: { className: string }) {
	return (
		<svg
			aria-hidden="true"
			className={className}
			fill="none"
			stroke="currentColor"
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth="2"
			viewBox="0 0 24 24"
		>
			<path d="m6 9 6 6 6-6" />
		</svg>
	);
}

export interface IconiqAccordionProps {
	items: AccordionEntry[];
	multiple?: boolean;
	variant?: "default" | "quiet";
	defaultOpen?: string[];
	onValueChange?: (openIds: string[]) => void;
}

export function IconiqAccordion({
	items,
	multiple = false,
	variant = "default",
	defaultOpen = [],
	onValueChange,
}: IconiqAccordionProps) {
	const list = items.map((item) => (
		<AccordionItem className="vc-acc-item" key={item.id} value={item.id}>
			<AccordionTrigger className="vc-acc-trigger vc-focus">
				{variant === "quiet" ? <span aria-hidden="true" className="vc-acc-glyph" /> : null}
				<span>{item.title}</span>
				{variant === "default" ? <span aria-hidden="true" className="vc-acc-plus" /> : null}
			</AccordionTrigger>
			<AccordionContent className="vc-acc-copy">{item.content}</AccordionContent>
		</AccordionItem>
	));

	if (multiple) {
		return (
			<Accordion
				className="vc-acc"
				data-variant={variant}
				defaultValue={defaultOpen}
				onValueChange={(next) => onValueChange?.(next)}
				type="multiple"
			>
				{list}
			</Accordion>
		);
	}

	return (
		<Accordion
			className="vc-acc"
			collapsible
			data-variant={variant}
			defaultValue={defaultOpen[0] ?? ""}
			onValueChange={(next) => onValueChange?.(next ? [next] : [])}
			type="single"
		>
			{list}
		</Accordion>
	);
}

export interface IconiqCollapsibleProps {
	title: string;
	defaultOpen?: boolean;
	disabled?: boolean;
	onOpenChange?: (open: boolean) => void;
	children: React.ReactNode;
}

export function IconiqCollapsible({
	title,
	defaultOpen = false,
	disabled = false,
	onOpenChange,
	children,
}: IconiqCollapsibleProps) {
	const [open, setOpen] = useState(defaultOpen);

	return (
		<Collapsible
			className="vc-col"
			defaultOpen={defaultOpen}
			disabled={disabled}
			onOpenChange={(next) => {
				setOpen(next);
				onOpenChange?.(next);
			}}
		>
			<CollapsibleTrigger className="vc-col-trigger vc-focus">
				<span>{title}</span>
				<ChevronIcon className="vc-col-chevron" />
			</CollapsibleTrigger>
			<CollapsibleContent className="vc-col-panel" forceMount>
				<div className="vc-col-inner" inert={!open || undefined}>
					<div className="vc-col-body">{children}</div>
				</div>
			</CollapsibleContent>
		</Collapsible>
	);
}

export interface IconiqFaqProProps {
	items: FaqEntry[];
	value?: string | null;
	defaultValue?: string | null;
	defaultOpenId?: string;
	defaultOpenFirst?: boolean;
	filter?: (item: FaqEntry, query: string) => boolean;
	hideSearch?: boolean;
	searchPlaceholder?: string;
	emptyMessage?: string;
	noResultsMessage?: string;
	onOpenChange?: (openId: string | null) => void;
	onQueryChange?: (query: string) => void;
}

function HighlightedText({ text, query }: { text: string; query: string }) {
	const segments = splitHighlight(text, query);
	return (
		<>
			{segments.map((seg, i) =>
				seg.match ? (
					<mark className="vc-faq-mark" key={i}>
						{seg.text}
					</mark>
				) : (
					<span key={i}>{seg.text}</span>
				),
			)}
		</>
	);
}

export function IconiqFaqPro({
	items,
	value: valueProp,
	defaultValue,
	defaultOpenId,
	defaultOpenFirst = false,
	filter,
	hideSearch = false,
	searchPlaceholder = "搜索问答（如 token、键盘）…",
	emptyMessage = "暂无问答条目。",
	noResultsMessage = "没有匹配的问答。",
	onOpenChange,
	onQueryChange,
}: IconiqFaqProProps) {
	const inputRef = useRef<HTMLInputElement>(null);
	const wasSearchingRef = useRef(false);
	const isControlled = valueProp !== undefined;

	const [query, setQuery] = useState("");
	const [uncontrolledOpenId, setUncontrolledOpenId] = useState<string | null>(() =>
		getInitialFaqOpenId(items, defaultValue, defaultOpenId, defaultOpenFirst),
	);

	const openId = isControlled ? (valueProp ?? null) : uncontrolledOpenId;
	const normalized = query.trim();
	const searchActive = !hideSearch && normalized.length > 0;

	const matchItem = useCallback(
		(item: FaqEntry, searchQuery: string) =>
			filter ? filter(item, searchQuery) : matchesFaqQuery(item, searchQuery),
		[filter],
	);

	const visibleItems = useMemo(
		() => (searchActive ? items.filter((item) => matchItem(item, query)) : items),
		[items, matchItem, query, searchActive],
	);

	const accordionOpenId = useMemo(
		() => resolveFaqOpenId(openId, visibleItems, searchActive, isControlled),
		[isControlled, openId, searchActive, visibleItems],
	);

	useEffect(() => {
		if (isControlled || hideSearch) return;
		if (searchActive) {
			wasSearchingRef.current = true;
			if (accordionOpenId !== openId) {
				setUncontrolledOpenId(accordionOpenId);
				onOpenChange?.(accordionOpenId);
			}
			return;
		}
		if (wasSearchingRef.current) {
			wasSearchingRef.current = false;
			const restored = getInitialFaqOpenId(items, defaultValue, defaultOpenId, defaultOpenFirst);
			setUncontrolledOpenId(restored);
			onOpenChange?.(restored);
			return;
		}
		if (openId && !items.some((item) => item.id === openId && !item.disabled)) {
			setUncontrolledOpenId(null);
			onOpenChange?.(null);
		}
	}, [
		accordionOpenId,
		defaultOpenFirst,
		defaultOpenId,
		defaultValue,
		hideSearch,
		isControlled,
		items,
		onOpenChange,
		openId,
		searchActive,
	]);

	function updateQuery(next: string) {
		setQuery(next);
		onQueryChange?.(next);
	}

	function handleAccordionChange(next: string) {
		const resolved = next || null;
		if (!isControlled) {
			setUncontrolledOpenId(resolved);
		}
		onOpenChange?.(resolved);
	}

	return (
		<div className="vc-faq">
			{!hideSearch ? (
				<div className="vc-faq-search">
					<Input
						aria-label={searchPlaceholder}
						className="vc-faq-input vc-focus"
						onChange={(e) => updateQuery(e.target.value)}
						onKeyDown={(e) => {
							if (e.key === "Escape" && query) {
								e.preventDefault();
								updateQuery("");
							}
						}}
						placeholder={searchPlaceholder}
						ref={inputRef}
						type="search"
						value={query}
					/>
					{query ? (
						<Button
							aria-label="清空搜索"
							className="vc-faq-clear vc-focus"
							onClick={() => {
								updateQuery("");
								inputRef.current?.focus();
							}}
							size="icon-xs"
							type="button"
							variant="ghost"
						>
							×
						</Button>
					) : null}
				</div>
			) : null}

			<output aria-live="polite" className="vc-sr-only">
				{searchActive ? `共找到 ${visibleItems.length} 条匹配问答` : ""}
			</output>

			{visibleItems.length === 0 ? (
				<div className="vc-faq-empty">{searchActive ? noResultsMessage : emptyMessage}</div>
			) : (
				<Accordion
					aria-label="常见问题"
					className="vc-faq-list"
					collapsible
					onValueChange={handleAccordionChange}
					type="single"
					value={accordionOpenId ?? ""}
				>
					{visibleItems.map((item) => (
						<AccordionItem
							className="vc-faq-item"
							disabled={item.disabled}
							key={item.id}
							value={item.id}
						>
							<AccordionTrigger className="vc-faq-trigger vc-focus">
								<span>
									<HighlightedText query={query} text={item.question} />
								</span>
								<ChevronIcon className="vc-faq-chevron" />
							</AccordionTrigger>
							<AccordionContent className="vc-faq-answer-text">
								<HighlightedText query={query} text={item.answer} />
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			)}
		</div>
	);
}
