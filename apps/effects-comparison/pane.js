const output = document.querySelector("output");
const frame = window.frameElement;
if (frame) {
	new ResizeObserver(([entry]) => {
		frame.style.height = `${Math.ceil(entry.contentRect.height)}px`;
	}).observe(document.body);
}
output.style.cssText =
	"display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:8px 12px;font:12px monospace";
let count = 0;
export function log(event) {
	output.textContent = `${++count} · ${JSON.stringify(event)}`;
	console.info(location.pathname, count, event);
}
window.addEventListener("error", (event) => {
	output.textContent = event.message;
	document.body.dataset.status = "error";
});
export function connect(render) {
	let current;
	window.setFixture = (settings, run) => {
		if (run !== current) {
			count = 0;
			output.textContent = "";
			current = run;
		}
		document.body.dataset.status = "rendering";
		document.body.style.background = settings.theme === "dark" ? "#101014" : "#f6f6f8";
		output.style.color = settings.theme === "dark" ? "#aaaab4" : "#61616e";
		render(settings, run);
		if (!document.querySelector(".fx-stage > *:not(style)")) throw Error("组件未挂载");
		document.body.dataset.status = "ready";
	};
}
