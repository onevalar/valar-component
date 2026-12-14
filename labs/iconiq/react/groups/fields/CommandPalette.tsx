import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Input as ValarInput } from "@valar/react-ui/input";
import { Kbd as ValarKbd } from "@valar/react-ui/kbd";
import { commandKey, firstEnabledIndex, paletteShortcut } from "../../../groups/fields/command-keys";
import {
	ASYNC_COMMAND_RESULTS,
	groupByKey,
	matchesFuzzyQuery,
	type CommandItemData,
} from "../../../groups/fields/data";

export interface CommandPaletteProps {
	items: CommandItemData[];
	defaultOpen?: boolean;
	placeholder?: string;
	emptyMessage?: string;
	onOpenChange?: (open: boolean) => void;
	onSelect?: (item: CommandItemData) => void;
	onNavigate?: (href: string, item: CommandItemData) => void;
}

export function CommandPalette({
	items,
	defaultOpen = false,
	placeholder = "搜索命令或输入 val…",
	emptyMessage = "未找到匹配命令",
	onOpenChange,
	onSelect,
	onNavigate,
}: CommandPaletteProps) {
	const id = useId();
	const listId = `${id}-list`;
	const inputRef = useRef<HTMLInputElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);

	const [open, setOpen] = useState(defaultOpen);
	const [query, setQuery] = useState("");
	const [recent, setRecent] = useState<CommandItemData[]>([]);
	const [asyncItems, setAsyncItems] = useState<CommandItemData[]>([]);
	const [loading, setLoading] = useState(false);
	const [activeIndex, setActiveIndex] = useState(0);

	function setOpenState(next: boolean) {
		if (next) setActiveIndex(0);
		setOpen(next);
		onOpenChange?.(next);
		if (!next) {
			setQuery("");
			requestAnimationFrame(() => triggerRef.current?.focus());
		}
	}

	useEffect(() => {
		const onKey = (e: globalThis.KeyboardEvent) => {
			paletteShortcut(e, inputRef.current, setOpenState);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [onOpenChange]);

	useEffect(() => {
		if (open) requestAnimationFrame(() => inputRef.current?.focus());
	}, [open]);

	useEffect(() => {
		if (!open || !query.trim() || items.length === 0) {
			setAsyncItems([]);
			setLoading(false);
			return;
		}
		setLoading(true);
		const timer = setTimeout(() => {
			const found = ASYNC_COMMAND_RESULTS.filter((r) =>
				matchesFuzzyQuery(query, r.label, r.description, ...(r.keywords ?? []))
			);
			setAsyncItems(found);
			setLoading(false);
		}, 120);
		return () => clearTimeout(timer);
	}, [open, query, items.length]);

	const sections = useMemo(() => {
		const result: Array<{ group: string; items: CommandItemData[] }> = [];
		const q = query.trim();
		if (!q && recent.length) {
			result.push({ group: "最近使用", items: recent });
		}
		const matched = items.filter((item) =>
			(q || !recent.some((r) => r.id === item.id)) &&
			matchesFuzzyQuery(q, item.label, item.description, item.group, ...(item.keywords ?? []))
		);
		for (const g of groupByKey(matched, (i) => i.group)) {
			result.push({ group: g.group ?? "命令", items: g.items });
		}
		if (asyncItems.length) {
			result.push({ group: "检索结果", items: asyncItems });
		}
		return result;
	}, [items, query, recent, asyncItems]);

	const flat = useMemo(() => sections.flatMap((s) => s.items), [sections]);

	useEffect(() => {
		setActiveIndex((prev) => {
			const item = flat[prev];
			if (item && !item.disabled) return prev;
			return firstEnabledIndex(flat);
		});
	}, [flat]);

	function runItem(item: CommandItemData) {
		if (item.disabled) return;
		setRecent((prev) => [item, ...prev.filter((r) => r.id !== item.id)].slice(0, 3));
		if (item.href) onNavigate?.(item.href, item);
		onSelect?.(item);
		setOpenState(false);
	}

	function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
		if (!loading) setActiveIndex(commandKey(e.nativeEvent, flat, activeIndex, listId, runItem));
	}

	return (
		<div className="vlf-stage" style={{ alignItems: "center" }}>
			<button
				ref={triggerRef}
				type="button"
				className="vlf-trigger"
				style={{ maxWidth: 260 }}
				aria-haspopup="dialog"
				aria-expanded={open}
				onClick={() => setOpenState(true)}
			>
				<span>打开命令面板</span>
				<ValarKbd appearance="compact">⌘K</ValarKbd>
			</button>

			{open ? (
				<div
					className="vlf-cmd-backdrop"
					onMouseDown={(e) => {
						if (e.target === e.currentTarget) setOpenState(false);
					}}
				>
					<div className="vlf-cmd-dialog" role="dialog" aria-modal="true" aria-label="命令面板">
						<div className="vlf-cmd-head">
							<ValarInput
								ref={inputRef}
								type="text"
								role="combobox"
								aria-label="搜索命令"
								aria-autocomplete="list"
								aria-haspopup="listbox"
								aria-expanded="true"
								aria-controls={listId}
								aria-activedescendant={
									activeIndex >= 0 && flat[activeIndex] && !flat[activeIndex].disabled
										? `${listId}-opt-${activeIndex}`
										: undefined
								}
								className="vlf-input"
								placeholder={placeholder}
								value={query}
								onChange={(e) => {
									setQuery(e.target.value);
									setActiveIndex(0);
								}}
								onKeyDown={onKeyDown}
							/>
							<button
								type="button"
								className="vlf-icon-btn"
								aria-label="关闭命令面板"
								onClick={() => setOpenState(false)}
							>
								×
							</button>
						</div>

						<div
							className="vlf-list"
							id={listId}
							role="listbox"
							aria-label="命令列表"
							aria-busy={loading || undefined}
						>
							{loading ? (
								<div className="vlf-empty" role="status">
									检索中…
								</div>
							) : null}
							{!loading && flat.length === 0 ? (
								<div className="vlf-empty" role="status">
									{emptyMessage}
								</div>
							) : null}
							{!loading
								? sections.map((sec) => (
										<div key={sec.group} role="group" aria-label={sec.group}>
											<div className="vlf-group-label">{sec.group}</div>
											{sec.items.map((item) => {
												const idx = flat.indexOf(item);
												const isActive = idx === activeIndex && !item.disabled;
												return (
													<div
														key={`${sec.group}-${item.id}`}
														id={`${listId}-opt-${idx}`}
														role="option"
														aria-selected={isActive}
														aria-disabled={item.disabled || undefined}
														className="vlf-option"
														data-active={isActive ? "true" : undefined}
														onMouseMove={() => !item.disabled && setActiveIndex(idx)}
														onMouseDown={(e) => {
															e.preventDefault();
															runItem(item);
														}}
													>
														<div className="vlf-option-main">
															<span>{item.label}</span>
															{item.description ? (
																<span className="vlf-option-desc">{item.description}</span>
															) : null}
														</div>
														{item.shortcut ? (
															<ValarKbd appearance="compact">{item.shortcut}</ValarKbd>
														) : null}
													</div>
												);
											})}
										</div>
									))
								: null}
						</div>

						<div className="vlf-cmd-foot">
							<span className="vlf-cmd-hint">
								<ValarKbd appearance="compact">↑↓</ValarKbd>移动
							</span>
							<span className="vlf-cmd-hint">
								<ValarKbd appearance="compact">↵</ValarKbd>执行
							</span>
							<span className="vlf-cmd-hint">
								<ValarKbd appearance="compact">esc</ValarKbd>关闭
							</span>
						</div>
					</div>
				</div>
			) : null}
		</div>
	);
}
