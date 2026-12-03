import * as React from "react";
import { Button as SdkButton } from "@ui-sdk/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

const buttonVariants = cva(
	"cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
	{
		variants: {
			variant: {
				default: "cn-button-variant-default",
				outline: "cn-button-variant-outline",
				secondary: "cn-button-variant-secondary",
				ghost: "cn-button-variant-ghost",
				destructive: "cn-button-variant-destructive",
				link: "cn-button-variant-link",
			},
			size: {
				default: "cn-button-size-default",
				xs: "cn-button-size-xs",
				sm: "cn-button-size-sm",
				lg: "cn-button-size-lg",
				icon: "cn-button-size-icon",
				"icon-xs": "cn-button-size-icon-xs",
				"icon-sm": "cn-button-size-icon-sm",
				"icon-lg": "cn-button-size-icon-lg",
			},
			shape: {
				auto: "",
				pill: "not-in-data-[slot=button-group]:rounded-full",
				square: "",
			},
		},
		compoundVariants: [
			{
				shape: "auto",
				size: ["default", "xs", "sm", "lg"],
				class: "cn-button-shape-auto-text",
			},
		],
		defaultVariants: {
			variant: "default",
			size: "default",
			shape: "auto",
		},
	}
);

type ButtonProps = VariantProps<typeof buttonVariants> & { asChild?: boolean } & (
		| (React.ComponentProps<"button"> & { href?: never })
		| (React.ComponentProps<"a"> & { href: string; disabled?: boolean })
	);

function Button({
	className,
	variant = "default",
	size = "default",
	shape = "auto",
	asChild = false,
	...props
}: ButtonProps) {
	const classes = cn(
		buttonVariants({ variant, size, shape, className }),
		props.disabled && "opacity-50"
	);
	if (props.href !== undefined) {
		const { disabled, href, onClick, tabIndex, ...anchor } = props;
		return (
			<a
				data-slot="button"
				{...anchor}
				data-variant={variant}
				data-size={size}
				data-shape={shape}
				className={classes}
				href={disabled ? undefined : href}
				aria-disabled={disabled || undefined}
				role={disabled ? "link" : anchor.role}
				tabIndex={disabled ? -1 : tabIndex}
				onClick={
					disabled
						? (event) => {
								event.preventDefault();
							}
						: onClick
				}
			/>
		);
	}

	const { children, type = "button", onClick, ...button } = props;
	const Comp = asChild ? Slot.Root : "button";
	if (!asChild) {
		return (
			<SdkButton
				data-slot="button"
				data-variant={variant}
				data-size={size}
				data-shape={shape}
				className={classes}
				{...button}
				type={type}
				onClick={onClick && ((event) => onClick(event as React.MouseEvent<HTMLButtonElement>))}
			>
				{children}
			</SdkButton>
		);
	}

	// Slot normally lets child props win. Remove a disabled anchor's actual href
	// and click callback as well, so asChild cannot accidentally restore navigation.
	const anchorChild =
		React.isValidElement<React.ComponentProps<"a">>(children) &&
		(children.type === "a" || children.props.href !== undefined);
	const child =
		anchorChild && button.disabled
			? React.cloneElement(children, {
					href: undefined,
					"aria-disabled": true,
					role: "link",
					tabIndex: -1,
					onClick: (event) => {
						event.preventDefault();
					},
				})
			: children;

	return (
		<Comp
			data-slot="button"
			data-variant={variant}
			data-size={size}
			data-shape={shape}
			className={classes}
			{...button}
			disabled={anchorChild ? undefined : button.disabled}
			onClick={
				button.disabled
					? (event) => {
							event.preventDefault();
						}
					: onClick
			}
			type={props.type}
		>
			{child}
		</Comp>
	);
}

export { Button, buttonVariants };
export type { ButtonProps };
