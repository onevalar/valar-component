import Workbench from "workbench/workbench.svelte";
import { mount } from "svelte";
import Pair from "./Pair.svelte";
mount(Workbench, {
	target: document.querySelector("main"),
	props: { Preview: Pair, compare: true },
});
