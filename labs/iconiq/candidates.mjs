import { execFileSync } from "node:child_process";
import { cpSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Keep the comparison on one origin, outside the docs and consumer builds.
process.chdir(import.meta.dirname);
execFileSync(
	"pnpm",
	[
		"--dir",
		"../../apps/framework-comparison",
		"exec",
		"vite",
		"build",
		"--base",
		"./",
		"--outDir",
		resolve("dist/candidate/svelte"),
		"--emptyOutDir",
	],
	{ stdio: "inherit" }
);
for (const fw of ["react", "vue"]) {
	cpSync(`../../docs/static/framework-previews/${fw}`, `dist/candidate/${fw}`, { recursive: true });
}
const shell = readFileSync("dist/index.html", "utf8");
writeFileSync(
	"dist/index.html",
	shell.replace(
		'name="candidate-previews" content="disabled"',
		'name="candidate-previews" content="enabled"'
	)
);
