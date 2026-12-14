import type { ImgHTMLAttributes } from "react";
export type ImageProps = ImgHTMLAttributes<HTMLImageElement> & {
	fill?: boolean;
	priority?: boolean;
	unoptimized?: boolean;
};
export default function Image({ fill, priority, unoptimized, style, ...props }: ImageProps) {
	return (
		<img
			{...props}
			style={
				fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } : style
			}
		/>
	);
}
