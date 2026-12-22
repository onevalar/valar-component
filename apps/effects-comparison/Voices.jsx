import { useMemo, useState } from "react";
import { VoiceBeam } from "upstream/voice-glow/src";
import { VoiceRing } from "upstream/voice-ring/src";
import { dictation, prompt, voiceScene } from "workbench/voices.ts";
import "workbench/voices.css";

function Actions() {
	return (
		<>
			<span className="fv-action">
				<svg
					width="100%"
					height="100%"
					viewBox="0 0 20 20"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.6"
					strokeLinecap="round"
				>
					<rect x="7" y="2" width="6" height="10" rx="3" />
					<path d="M4 9a6 6 0 0 0 12 0M10 15v3M7 18h6" />
				</svg>
			</span>
			<span className="fv-action fv-cross" />
		</>
	);
}

export default function Voices({ settings }) {
	const scene = voiceScene(settings);
	const [text, setText] = useState("");
	const onLevel = useMemo(() => dictation(setText), []);
	if (settings.name === "voice-ring") {
		return (
			<div className="fv-demo" data-reduced={settings.reduced}>
				<div className="fv-rings">
					{scene.rings.map(({ label, props }) => (
						<div className="fv-ring" key={label}>
							<VoiceRing {...props} />
							<span>{label}</span>
						</div>
					))}
				</div>
			</div>
		);
	}
	return (
		<div className="fv-demo" data-reduced={settings.reduced}>
			<div className="fv-mobile">
				<VoiceBeam {...scene.phone} onLevel={onLevel}>
					<div className="fv-screen" role="img" aria-label="Simulated phone dictation">
						<p data-live={settings.reduced || !!text}>
							{settings.reduced
								? prompt
								: text
									? text.split(" ").map((word, i) => (
											<span key={i}>
												{i ? " " : ""}
												{word}
											</span>
										))
									: "How can I help you?"}
						</p>
						<div className="fv-row" aria-hidden="true">
							<span className="fv-agent">Agent (auto)</span>
							<Actions />
						</div>
					</div>
				</VoiceBeam>
			</div>
			<div className="fv-chat">
				<VoiceBeam {...scene.chat}>
					<div className="fv-input">
						<input
							type="text"
							aria-label="Message"
							autoComplete="off"
							spellCheck={false}
							placeholder="Listening..."
						/>
						<div className="fv-row" aria-hidden="true">
							<span className="fv-action fv-plus" />
							<span className="fv-agent">Agent</span>
							<Actions />
						</div>
					</div>
				</VoiceBeam>
			</div>
		</div>
	);
}
