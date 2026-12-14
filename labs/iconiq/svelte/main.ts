import { mount, tick } from "svelte";
import Demo from "./Demo.svelte";
import { group, ready } from "../fixture";
import "./style.css";
const groups = import.meta.glob<{ default: typeof Demo }>("./groups/*/Demo.svelte");
async function start() {
	const App = group ? (await groups[`./groups/${group}/Demo.svelte`]()).default : Demo;
	mount(App, { target: document.querySelector("main")! });
	await tick();
	if (group) ready();
}
start();
