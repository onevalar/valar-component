import { mount } from "svelte";
import "@fontsource-variable/geist";
import "./svelte.css";
import Demo from "./Demo.svelte";

const params = new URLSearchParams(location.search);
document.documentElement.classList.toggle("dark", params.get("theme") === "dark");
const target = document.getElementById("app")!;
const example = params.get("example");
if (example === "wheel-picker" || example === "autocomplete") {
	const fixture =
		example === "wheel-picker"
			? import("./WheelPickerExample.svelte")
			: import("./AutocompleteExample.svelte");
	void fixture.then(({ default: Example }) =>
		mount(Example, { target, props: { chinese: params.get("lang") === "zh" } })
	);
} else if (example === "rating" || example === "number-display") {
	void import(`./examples/${example}.svelte`).then(({ default: Example }) =>
		mount(Example, { target, props: { chinese: params.get("lang") === "zh" } })
	);
} else if (example === "icon-picker") {
	document.documentElement.lang = "en";
	void import("./IconPickerExample.svelte").then(({ default: Example }) =>
		mount(Example, { target })
	);
} else {
	mount(Demo, { target });
}
