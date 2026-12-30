import { cva, type VariantProps } from "class-variance-authority";

export { default as ButtonGroup } from "./ButtonGroup.vue";
export { default as ButtonGroupSeparator } from "./ButtonGroupSeparator.vue";
export { default as ButtonGroupText } from "./ButtonGroupText.vue";

export const buttonGroupVariants = cva(
	"cn-button-group group/button-group flex w-fit items-stretch [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
	{
		variants: {
			orientation: {
				horizontal: "cn-button-group-orientation-horizontal",
				vertical: "cn-button-group-orientation-vertical flex-col",
			},
			variant: { default: "", pill: "" },
		},
		compoundVariants: [
			{ variant: "pill", orientation: "horizontal", class: "cn-button-group-variant-pill" },
		],
		defaultVariants: { variant: "default", orientation: "horizontal" },
	}
);
export type ButtonGroupVariant = NonNullable<VariantProps<typeof buttonGroupVariants>["variant"]>;
export type ButtonGroupOrientation = NonNullable<
	VariantProps<typeof buttonGroupVariants>["orientation"]
>;
