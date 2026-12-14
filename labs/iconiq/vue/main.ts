import { createApp, type Component } from "vue";
import Demo from "./Demo.vue";
import { group, ready } from "../fixture";
import "./style.css";
const groups = import.meta.glob<{ default: Component }>("./groups/*/Demo.vue");
async function start() {
	const App = group ? (await groups[`./groups/${group}/Demo.vue`]()).default : Demo;
	createApp(App).mount("main");
	if (group) ready();
}
start();
