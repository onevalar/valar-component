import { Toggle } from "@valar/react-ui/toggle";
import { useState } from "react";

export default function ToggleExample({ chinese = false } = {}) {
	const [active, setActive] = useState(0);
	const [bold, setBold] = useState(false);
	const [italic, setItalic] = useState(false);

	return (
		<section aria-label="Toggle examples" className="grid max-w-sm gap-4 p-6 text-sm">
			<div className="flex flex-wrap items-center gap-2">
				<Toggle aria-label="Bold" pressed={bold} onPressedChange={setBold}>
					<span aria-hidden="true" className="font-bold">
						B
					</span>
				</Toggle>
				<Toggle
					variant="outline"
					size="sm"
					aria-label="Italic"
					pressed={italic}
					onPressedChange={setItalic}
				>
					<span aria-hidden="true" className="italic">
						I
					</span>
				</Toggle>
			</div>
			<p className={`${bold ? "font-bold" : ""} ${italic ? "italic" : ""}`}>
				Draft a project update.
			</p>
			<div role="group" aria-label={chinese ? "视图" : "Views"} className="flex flex-wrap gap-1">
				{(chinese ? ["列表", "网格", "列"] : ["List", "Grid", "Columns"]).map((label, i) => (
					<Toggle
						key={label}
						className="group"
						variant="outline"
						size="sm"
						aria-label={label}
						pressed={active === i}
						onPressedChange={(on) => setActive(on ? i : -1)}
					>
						<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor">
							<path
								d={
									[
										"M2 3h12M2 8h12M2 13h12",
										"M2 2h12v12H2zM8 2v12M2 8h12",
										"M2 2h12v12H2zM6 2v12M10 2v12",
									][i]
								}
							/>
						</svg>
						<span className="hidden group-hover:inline group-focus-visible:inline group-aria-pressed:inline">
							{label}
						</span>
					</Toggle>
				))}
			</div>
		</section>
	);
}
