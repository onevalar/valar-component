import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

const resolve = (path) => fileURLToPath(new URL(path, import.meta.url));
export default defineConfig({
	plugins: [svelte()],
	resolve: {
		alias: {
			upstream: resolve("../../.amp/in/orb-backup/upstream/packages"),
			workbench: resolve("../../docs/src/lib/features/workbench/effects"),
		},
		dedupe: ["react", "react-dom", "three", "svelte", "@paper-design/shaders"],
	},
	esbuild: { jsx: "automatic" },
	build: { rollupOptions: { input: ["index.html", "original.html", "target.html"] } },
});
