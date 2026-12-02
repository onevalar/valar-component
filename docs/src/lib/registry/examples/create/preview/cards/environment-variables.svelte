<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const envVars = [
		{ key: "DATABASE_URL", masked: true },
		{ key: "NEXT_PUBLIC_API", masked: false },
		{ key: "STRIPE_SECRET", masked: true },
	];
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Environment Variables", "环境变量")}</Card.Title>
		<Card.Description
			>{previewCopy("Production · 8 variables", "生产环境 · 8 个变量")}</Card.Description
		>
	</Card.Header>
	<Card.Content class="flex flex-col gap-2">
		{#each envVars as env, index (index)}
			<div
				class="flex items-center gap-2 rounded-md px-2.5 py-2 font-mono text-xs ring ring-border"
			>
				<span class="font-medium">{env.key}</span>
				<span class="ml-auto text-muted-foreground">
					{env.masked ? "••••••••" : "https://api.example.com"}
				</span>
			</div>
		{/each}
	</Card.Content>
	<Card.Footer>
		<Button variant="outline">{previewCopy("Edit", "编辑")}</Button>
		<Button class="ml-auto">{previewCopy("Deploy", "部署")}</Button>
	</Card.Footer>
</Card.Root>
