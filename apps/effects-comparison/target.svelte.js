import Stage from "workbench/stage.svelte";
import { flushSync, mount, unmount } from "svelte";
import { connect, log } from "./pane.js";

let component, current;
const props = $state({ settings: null, log });
connect((settings, run) =>
	flushSync(() => {
		props.settings = settings;
		if (current === run) return;
		if (component) unmount(component);
		component = mount(Stage, { target: document.querySelector("main"), props });
		current = run;
	})
);
