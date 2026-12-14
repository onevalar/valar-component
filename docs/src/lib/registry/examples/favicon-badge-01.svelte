<script lang="ts">
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	let { chinese: zh = false }: { chinese?: boolean } = $props();
	let site = $state("https://valar.example/docs");
	function domain(value: string) {
		try {
			const url = new URL(value.includes("://") ? value : "https://" + value);
			return /^https?:$/.test(url.protocol) ? url.hostname : "";
		} catch {
			return "";
		}
	}
	const host = $derived(domain(site.trim()));
</script>

<section class="mx-auto grid w-full min-w-0 max-w-md gap-3 p-3 text-sm">
	<label class="grid gap-2">{zh ? "站点地址" : "Site address"}<Input bind:value={site} /></label>
	<div role="status" class="min-w-0">
		<Badge variant="outline" class="max-w-full gap-2">
			{#if host === "valar.example"}<svg
					aria-hidden="true"
					width="14"
					height="14"
					viewBox="0 0 16 16"
				>
					<path fill="currentColor" d="M0 2h5l3 7 3-7h5L8 16Z" />
				</svg>{/if}{#if host !== "valar.example"}<span aria-hidden="true">
					{host.charAt(0).toUpperCase() || "?"}
				</span>{/if}
			<span class="truncate">{host || (zh ? "地址无效" : "Invalid address")}</span>
		</Badge>
	</div>
</section>
