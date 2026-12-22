import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { BorderBeam } from "upstream/border-beam/src";
import { DistortionWave } from "upstream/distortion-waves/src";
import { ImageGeneration } from "upstream/img-fx/src";
import { ThinkingOrb } from "upstream/thinking-orbs/src";
import { fixture, transferRows, transferTime } from "workbench/fixtures.ts";
import Gooey from "./Gooey.jsx";
import Metal from "./Metal.jsx";
import Voices from "./Voices.jsx";
import "workbench/stage.css";
import { connect, log } from "./pane.js";

function Receipt({ sent, time }) {
	return (
		<div className="fx-receipt">
			<span className={sent ? "fx-badge sent" : "fx-badge"} aria-hidden="true">
				{sent ? "✓" : ""}
			</span>
			<span>
				{sent ? "Sent" : "Sending"} to <strong>Maya Chen</strong>
			</span>
			<span className="fx-amount">$1,250.00</span>
			<div className="fx-rows">
				{transferRows(sent, time).map(([label, detail]) => (
					<div key={label}>
						{label}
						<strong>{detail}</strong>
					</div>
				))}
			</div>
		</div>
	);
}

function Original({ settings }) {
	const [on, setOn] = useState(false);
	const source = useRef(null);
	const [time, setTime] = useState(transferTime);
	const [playing, setPlaying] = useState(false);
	const active = playing && !settings.reduced && !settings.value;
	const toggle = () => setOn(!on);
	const f = fixture(settings, on);
	switch (settings.name) {
		case "border-beam":
			return (
				<div className="fx-examples">
					<BorderBeam
						{...f.beam}
						onActivate={() => log("active")}
						onDeactivate={() => log("inactive")}
					>
						<button className="fx-prompt" aria-pressed={f.beam.active} onClick={toggle}>
							<span>Prompt</span>Generate a video of Porsche car racing in 1980
							<span className="fx-actions">
								<span>＋</span>
								<span>Generate</span>
							</span>
						</button>
					</BorderBeam>
					<div className="fx-tools">
						<BorderBeam {...f.beam} size="sm">
							<div className="fx-stop" aria-hidden="true" />
						</BorderBeam>
						<BorderBeam {...f.beam} size="line" borderRadius={20} duration={3.1}>
							<div className="fx-search">Search</div>
						</BorderBeam>
					</div>
					<BorderBeam {...f.beam}>
						<div className="fx-skeleton" aria-hidden="true">
							<span />
							<span />
							<span />
						</div>
					</BorderBeam>
				</div>
			);
		case "thinking-orbs":
			return (
				<div className={`fx-gallery fx-orbs ${settings.reduced || !settings.value ? "still" : ""}`}>
					{f.orbs.map(([state, label, size]) => (
						<div key={state} className={size === 64 ? "large" : ""}>
							<span>
								<ThinkingOrb
									{...f.orb}
									state={state}
									size={size}
									style={size === 64 ? { width: 56, height: 56 } : undefined}
								/>
								<span>{label}</span>
							</span>
						</div>
					))}
				</div>
			);
		case "liquid-gooey":
			return <Gooey settings={settings} />;
		case "voice-glow":
		case "voice-ring":
			return <Voices settings={settings} />;
		case "metal-fx":
			return <Metal settings={settings} />;
		case "img-fx":
			return (
				<div className="fx-gallery fx-photos">
					{f.presets.map((preset) => (
						<div key={preset}>
							<ImageGeneration {...f.image} preset={preset} onCycle={log}>
								<div className="fx-photo" />
							</ImageGeneration>
						</div>
					))}
				</div>
			);
		case "distortion-waves":
			return (
				<DistortionWave
					{...f.wave}
					source={source}
					className="fx-transfer"
					onFinish={(sent) => {
						setPlaying(false);
						log(sent);
					}}
					revealedContent={<Receipt sent time={time} />}
					overlay={
						<div className="fx-action">
							<BorderBeam
								size="pulse-outside"
								active={active}
								theme={settings.theme}
								borderRadius={24}
							>
								<BorderBeam
									active={active}
									theme={settings.theme === "dark" ? "light" : "dark"}
									duration={1.6}
									borderRadius={24}
								>
									<button
										className="fx-switch"
										ref={source}
										disabled={!!settings.value}
										onClick={() => {
											if (!on) setTime(transferTime());
											setPlaying(true);
											toggle();
										}}
									>
										{(settings.value ? settings.value >= 50 : on) ? "Done" : "Confirm"}
									</button>
								</BorderBeam>
							</BorderBeam>
						</div>
					}
				>
					<Receipt sent={false} time={time} />
				</DistortionWave>
			);
	}
}

const root = createRoot(document.querySelector("main"));
connect((settings, run) =>
	flushSync(() =>
		root.render(
			<div className="fx-stage" data-theme={settings.theme} data-scene={settings.name}>
				<Original key={run} settings={settings} />
			</div>
		)
	)
);
