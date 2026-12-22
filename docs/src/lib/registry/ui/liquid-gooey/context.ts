import { createContext } from "svelte";
import type { ImageMeltRegistry } from "./image-melt.js";
import type { ObserveEngine } from "./observer.js";

export const [useGooeyContext, setGooeyContext] = createContext<{
	readonly group: HTMLDivElement | null;
	readonly portal: SVGGElement | undefined;
	readonly meltPortal: SVGGElement | undefined;
	readonly fill: string;
	engine: ObserveEngine;
	imageMelt: ImageMeltRegistry;
}>();
