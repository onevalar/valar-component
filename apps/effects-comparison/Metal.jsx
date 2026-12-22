import { useEffect, useRef } from "react";
import {
	MetalFx,
	MetalBadge,
	useMetalBend,
	getSharedPreset,
	setSharedPreset,
} from "upstream/metal-fx/src";
import { metalSettings, syncMetalPreset } from "workbench/metal";
import "workbench/metal.css";
export default function Metal({ settings }) {
	const ring = useRef(null),
		auto = useRef(null),
		inactive = useRef(null);
	const { theme, reduced, strength, preset } = metalSettings(settings);
	useMetalBend(reduced ? inactive : ring);
	useEffect(
		() => syncMetalPreset({ theme, reduced, strength, preset }, getSharedPreset, setSharedPreset),
		[theme, reduced, strength, preset]
	);
	return (
		<div className="fx-metal-demo" data-theme={theme}>
			<div className="mx-row">
				<div className="mx-chat">
					<textarea
						rows={1}
						spellCheck={false}
						placeholder="Build anything..."
						aria-label="Build anything..."
					/>
					<div className="mx-bottom">
						<div className="mx-plus">
							<svg aria-hidden="true" viewBox="0 0 24 24">
								<path d="M12 5v14M5 12h14" />
							</svg>
						</div>
						<div className="mx-spacer" />
						{["Agent", "Auto"].map((label) => (
							<div key={label} className="mx-chip" ref={label === "Auto" ? auto : null}>
								<span>{label}</span>
								<svg aria-hidden="true" viewBox="0 0 16 16">
									<path d="M5 7l3 3 3-3" />
								</svg>
							</div>
						))}
						<MetalFx
							ref={ring}
							theme={theme}
							preset={preset}
							paused={reduced}
							variant="circle"
							strength={strength * 0.9}
							reflectionTargets={reduced ? undefined : [auto]}
							innerShadow
						>
							<button type="button" aria-label="Send">
								<svg aria-hidden="true" viewBox="0 0 24 24">
									<path d="M12 19V5M5 12l7-7 7 7" />
								</svg>
							</button>
						</MetalFx>
					</div>
				</div>
			</div>
			<div className="mx-row mx-live">
				<span>Live mode</span>
				{reduced ? (
					<div className="mx-static">New</div>
				) : (
					<MetalBadge theme={theme} strength={strength}>
						New
					</MetalBadge>
				)}
			</div>
		</div>
	);
}
