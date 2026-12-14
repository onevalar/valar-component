import { mount } from "svelte";
import "./svelte.css";
import Graph from "./contribution-graph.svelte";
import Tree from "./file-tree.svelte";
const params = new URLSearchParams(location.search);
document.documentElement.lang = params.get("lang") === "zh" ? "zh-CN" : "en";
document.documentElement.classList.toggle("dark", params.get("theme") === "dark");
mount(params.get("example") === "file-tree" ? Tree : Graph, {
	props: { locale: document.documentElement.lang },
	target: document.getElementById("app")!,
});
