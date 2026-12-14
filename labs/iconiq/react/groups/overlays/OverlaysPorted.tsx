import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogMedia,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@valar/react-ui/alert-dialog";
import { Button } from "@valar/react-ui/button";
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuShortcut,
	ContextMenuTrigger,
} from "@valar/react-ui/context-menu";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@valar/react-ui/dialog";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@valar/react-ui/drawer";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@valar/react-ui/dropdown-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@valar/react-ui/hover-card";
import { Popover, PopoverContent, PopoverTrigger } from "@valar/react-ui/popover";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectSeparator,
	SelectTrigger,
	SelectValue,
} from "@valar/react-ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@valar/react-ui/tooltip";
import { Fragment, useCallback, useMemo, useState, type ReactNode } from "react";
import {
	isReducedMotion,
	type Align,
	type ContextItemData,
	type DropdownOptionData,
	type Side,
} from "../../../groups/overlays/data";

/* 1. AlertDialogPort */
export interface AlertDialogPortProps {
	triggerLabel: string;
	title: string;
	description: string;
	media?: ReactNode;
	actionLabel: string;
	cancelLabel?: string;
	actionVariant?: "default" | "destructive";
	closeOnActionClick?: boolean;
	disabled?: boolean;
	onOpenChange?: (open: boolean) => void;
	onAction?: () => void;
	onCancel?: () => void;
}

export function AlertDialogPort({
	triggerLabel,
	title,
	description,
	media,
	actionLabel,
	cancelLabel = "取消",
	actionVariant = "destructive",
	closeOnActionClick = true,
	disabled,
	onOpenChange,
	onAction,
	onCancel,
}: AlertDialogPortProps) {
	const [open, setOpen] = useState(false);

	const updateOpen = useCallback(
		(next: boolean) => {
			setOpen(next);
			onOpenChange?.(next);
		},
		[onOpenChange],
	);

	return (
		<AlertDialog open={open} onOpenChange={updateOpen}>
			<AlertDialogTrigger asChild>
				<Button
					variant={actionVariant === "destructive" ? "destructive" : "default"}
					disabled={disabled}
				>
					{triggerLabel}
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent
				appearance={actionVariant === "destructive" ? "danger" : "confirmation"}
				className="iq-ov-stagger"
			>
				<AlertDialogHeader>
					{media && (
						<AlertDialogMedia
							className="iq-ov-media"
							data-tone={actionVariant === "destructive" ? "destructive" : "neutral"}
						>
							{media}
						</AlertDialogMedia>
					)}
					<AlertDialogTitle>{title}</AlertDialogTitle>
					<AlertDialogDescription>{description}</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel onClick={() => onCancel?.()}>{cancelLabel}</AlertDialogCancel>
					<AlertDialogAction
						variant={actionVariant === "destructive" ? "destructive" : "default"}
						onClick={() => {
							const shouldClose = closeOnActionClick;
							onAction?.();
							if (shouldClose) updateOpen(false);
						}}
					>
						{actionLabel}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}

/* 2. ContextMenuPort */
export interface ContextMenuPortProps {
	items: ContextItemData[];
	onSelect?: (id: string) => void;
	children: ReactNode;
}

export function ContextMenuPort({ items, onSelect, children }: ContextMenuPortProps) {
	return (
		<ContextMenu>
			<ContextMenuTrigger
				className="iq-ov-zone"
				tabIndex={0}
				aria-label="右键触发区"
				disabled={!items.length}
			>
				{children}
			</ContextMenuTrigger>
			{items.length > 0 && (
				<ContextMenuContent>
					{items.map((item, i) => (
						<Fragment key={item.id}>
							<ContextMenuItem
								disabled={item.disabled}
								variant={item.destructive ? "destructive" : "default"}
								onSelect={() => onSelect?.(item.id)}
							>
								{item.label}
								{item.shortcut && <ContextMenuShortcut>{item.shortcut}</ContextMenuShortcut>}
							</ContextMenuItem>
							{item.separatorAfter && i < items.length - 1 && <ContextMenuSeparator />}
						</Fragment>
					))}
				</ContextMenuContent>
			)}
		</ContextMenu>
	);
}

/* 3. DialogPort */
export interface DialogPortProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	triggerLabel: string;
	title: string;
	description: string;
	disabled?: boolean;
	children: ReactNode;
}

export function DialogPort({
	open,
	onOpenChange,
	triggerLabel,
	title,
	description,
	disabled,
	children,
}: DialogPortProps) {
	return (
		<Dialog open={open} onOpenChange={(next) => onOpenChange(next)}>
			<DialogTrigger asChild>
				<Button disabled={disabled}>{triggerLabel}</Button>
			</DialogTrigger>
			<DialogContent className="iq-ov-stagger">
				<DialogHeader>
					<DialogTitle>{title}</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
				</DialogHeader>
				{children}
			</DialogContent>
		</Dialog>
	);
}

/* 4. DrawerPort */
export interface DrawerPortProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	direction?: "bottom" | "right";
	showCloseButton?: boolean;
	triggerLabel: string;
	title: string;
	description: string;
	disabled?: boolean;
	children: ReactNode;
	footer: ReactNode;
}

export function DrawerPort({
	open,
	onOpenChange,
	direction = "bottom",
	showCloseButton = false,
	triggerLabel,
	title,
	description,
	disabled,
	children,
	footer,
}: DrawerPortProps) {
	return (
		<Drawer
			open={open}
			onOpenChange={(next) => onOpenChange(next)}
			direction={direction}
			shouldScaleBackground={false}
		>
			<DrawerTrigger asChild>
				<Button disabled={disabled}>{triggerLabel}</Button>
			</DrawerTrigger>
			<DrawerContent className="iq-ov-drawer-content">
				{showCloseButton && (
					<DrawerClose className="iq-ov-close" aria-label="关闭">
						×
					</DrawerClose>
				)}
				<DrawerHeader className="iq-ov-drawer-header-row">
					<div className="iq-ov-media" data-tone="neutral">
						D
					</div>
					<div>
						<DrawerTitle>{title}</DrawerTitle>
						<DrawerDescription>{description}</DrawerDescription>
					</div>
				</DrawerHeader>
				<div className="iq-ov-drawer-body">{children}</div>
				<DrawerFooter className="iq-ov-drawer-footer-row">{footer}</DrawerFooter>
			</DrawerContent>
		</Drawer>
	);
}

/* 5. DropdownPort */
export interface DropdownPortProps {
	variant: "select" | "action";
	options: DropdownOptionData[];
	value?: string;
	placeholder?: string;
	disabled?: boolean;
	onOpenChange?: (open: boolean) => void;
	onValueChange?: (value: string) => void;
	onAction?: (value: string) => void;
}

export function DropdownPort({
	variant,
	options,
	value,
	placeholder = "选择状态",
	disabled,
	onOpenChange,
	onValueChange,
	onAction,
}: DropdownPortProps) {
	const groups = useMemo(() => Array.from(new Set(options.map((o) => o.group))), [options]);
	const selectItems = useMemo(
		() => options.map((o) => ({ value: o.value, label: o.label, disabled: o.disabled })),
		[options],
	);

	return (
		<div className="iq-ov-dropdown-wrap">
			{variant === "select" ? (
				<Select
					value={value}
					disabled={disabled}
					placeholder={placeholder}
					items={selectItems}
					onOpenChange={(next) => onOpenChange?.(next)}
					onValueChange={(next) => {
						if (next) onValueChange?.(next);
					}}
				>
					<SelectTrigger className="iq-ov-dropdown-trigger">
						<SelectValue placeholder={placeholder} />
					</SelectTrigger>
					<SelectContent
						side="bottom"
						align="start"
						sideOffset={4}
					>
						{groups.map((g, gi) => (
							<Fragment key={g}>
								{gi > 0 && <SelectSeparator />}
								<SelectGroup>
									<SelectLabel>{g}</SelectLabel>
									{options
										.filter((o) => o.group === g)
										.map((opt) => (
											<SelectItem
												key={opt.value}
												value={opt.value}
												label={opt.label}
												disabled={opt.disabled}
											>
												{opt.label}
											</SelectItem>
										))}
								</SelectGroup>
							</Fragment>
						))}
					</SelectContent>
				</Select>
			) : (
				<DropdownMenu onOpenChange={(next) => onOpenChange?.(next)}>
					<DropdownMenuTrigger asChild>
						<Button variant="outline" className="iq-ov-dropdown-trigger" disabled={disabled}>
							<span>{placeholder}</span>
							<span className="iq-ov-dropdown-chevron" aria-hidden="true">
								▾
							</span>
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent
						side="bottom"
						align="start"
						sideOffset={4}
					>
						{groups.map((g, gi) => (
							<Fragment key={g}>
								{gi > 0 && <DropdownMenuSeparator />}
								<DropdownMenuGroup>
									<DropdownMenuLabel>{g}</DropdownMenuLabel>
									{options
										.filter((o) => o.group === g)
										.map((opt) => (
											<DropdownMenuItem
												key={opt.value}
												disabled={opt.disabled}
												variant={opt.destructive ? "destructive" : "default"}
												onSelect={() => onAction?.(opt.value)}
											>
												{opt.label}
											</DropdownMenuItem>
										))}
								</DropdownMenuGroup>
							</Fragment>
						))}
					</DropdownMenuContent>
				</DropdownMenu>
			)}
		</div>
	);
}

/* 6. HoverCardPort */
export interface HoverCardPortProps {
	triggerLabel: string;
	side?: Side;
	openDelay?: number;
	closeDelay?: number;
	onOpenChange?: (open: boolean) => void;
	children: ReactNode;
}

export function HoverCardPort({
	triggerLabel,
	side = "bottom",
	openDelay = 80,
	closeDelay = 120,
	onOpenChange,
	children,
}: HoverCardPortProps) {
	const reduced = isReducedMotion();
	return (
		<HoverCard
			openDelay={reduced ? 0 : openDelay}
			closeDelay={reduced ? 0 : closeDelay}
			onOpenChange={(next) => onOpenChange?.(next)}
		>
			<HoverCardTrigger asChild>
				<Button variant="ghost">{triggerLabel}</Button>
			</HoverCardTrigger>
			<HoverCardContent role="dialog" side={side} sideOffset={8} className="iq-ov-card-content">
				{children}
			</HoverCardContent>
		</HoverCard>
	);
}

/* 7. PopoverPort */
export interface PopoverPortProps {
	triggerLabel: string;
	side?: Side;
	align?: Align;
	disabled?: boolean;
	onOpenChange?: (open: boolean) => void;
	children: ReactNode;
}

export function PopoverPort({
	triggerLabel,
	side = "bottom",
	align = "center",
	disabled,
	onOpenChange,
	children,
}: PopoverPortProps) {
	return (
		<Popover onOpenChange={(next) => onOpenChange?.(next)}>
			<PopoverTrigger asChild>
				<Button variant="outline" disabled={disabled}>
					{triggerLabel}
				</Button>
			</PopoverTrigger>
			<PopoverContent side={side} align={align} sideOffset={8} className="iq-ov-popover-content">
				{children}
			</PopoverContent>
		</Popover>
	);
}

/* 8. TooltipPort */
export interface TooltipPortProps {
	content: string;
	side?: Side;
	delay?: number;
	label: string;
	onClick?: () => void;
}

export function TooltipPort({
	content,
	side = "top",
	delay = 0.15,
	label,
	onClick,
}: TooltipPortProps) {
	const normalized = content.trim();
	if (!normalized) {
		return (
			<Button variant="outline" onClick={onClick}>
				{label}
			</Button>
		);
	}
	const delayMs = isReducedMotion() ? 0 : Math.max(0, Math.round(delay * 1000));
	return (
		<TooltipProvider delayDuration={delayMs}>
			<Tooltip delay={delayMs}>
				<TooltipTrigger asChild>
					<Button variant="outline" onClick={onClick}>
						{label}
					</Button>
				</TooltipTrigger>
				<TooltipContent side={side} sideOffset={8} arrowClasses="">
					{normalized}
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
}
