import { useEffect, useRef, useState } from "react";
import { Liquid } from "upstream/liquid-gooey/src";
import { actions, bend, dragFolder, folderPath, gooey, move } from "workbench/gooey.ts";
import "workbench/gooey.css";

function Icon({ path }) {
	return (
		<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
			<path d={path} />
		</svg>
	);
}

export default function Gooey({ settings }) {
	const [open, setOpen] = useState(false);
	const [closed, setClosed] = useState(false);
	const trigger = useRef(null);
	const [value, setValue] = useState(settings.value);
	useEffect(() => setValue(settings.value), [settings.value]);
	const scene = gooey(settings, open);

	function toggle() {
		setClosed(open);
		if (open) trigger.current.focus();
		setOpen(!open);
	}

	return (
		<div className="fx-gooey" data-reduced={settings.reduced} data-theme={settings.theme}>
			<div className="gg-cell" data-open={open} data-closed={closed}>
				<Liquid className="gg-menu" fill={scene.fill} shadow={scene.shadow}>
					<Liquid.Item className="gg-slot gg-main">
						<button
							type="button"
							ref={trigger}
							aria-label={open ? "Close menu" : "Open menu"}
							aria-expanded={open}
							onClick={toggle}
						>
							<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
								<path d="M10 4V16M4 10H16" />
							</svg>
						</button>
					</Liquid.Item>
					{actions.map((action, i) => (
						<Liquid.Item
							key={action.label}
							className="gg-slot"
							x={open ? action.x : 0}
							y={open ? action.y : 0}
							transition={scene.transition}
							delay={open ? i * 40 : 0}
						>
							<button
								type="button"
								aria-label={action.label}
								disabled={!open}
								onClick={toggle}
								style={{ "--delay": `${120 + i * 40}ms` }}
							>
								<Icon path={action.path} />
							</button>
						</Liquid.Item>
					))}
				</Liquid>
			</div>
			<div className="gg-cell">
				<Liquid className="gg-slider" fill={scene.thumb} shadow={scene.shadow}>
					<input
						type="range"
						aria-label="Demo slider"
						min="0"
						max="100"
						value={value}
						onChange={(e) => setValue(e.target.valueAsNumber)}
					/>
					<Liquid.Item observe effect={settings.reduced ? "morph" : "move"} move={move}>
						<div className="gg-thumb" style={{ "--value": value / 100 }} />
					</Liquid.Item>
				</Liquid>
			</div>
			<div className="gg-cell">
				<Liquid className="gg-folder" fill={scene.fill} shadow={scene.shadow}>
					<Liquid.Item observe effect={settings.reduced ? "morph" : "bend"} bend={bend}>
						<div className="gg-card" ref={dragFolder}>
							<span>
								<Icon path={folderPath} />
							</span>
							<span>Gooey Project</span>
							<span>45 files</span>
						</div>
					</Liquid.Item>
				</Liquid>
			</div>
		</div>
	);
}
