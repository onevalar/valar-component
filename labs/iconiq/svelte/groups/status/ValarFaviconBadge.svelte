<script lang="ts">
	import {
		extractDomain,
		isLikelyDefaultFavicon,
		resolveFaviconCandidates,
	} from "../../../groups/status/data";

	let {
		website,
		label,
		faviconUrl,
		candidates,
		faviconSize = 64,
		resolveRemote = false,
		size = "md",
		onFaviconLoad,
		onFaviconError,
	}: {
		website: string;
		label?: string;
		faviconUrl?: string;
		candidates?: readonly string[];
		faviconSize?: 16 | 32 | 64 | 128;
		resolveRemote?: boolean;
		size?: "sm" | "md" | "lg";
		onFaviconLoad?: (url: string) => void;
		onFaviconError?: () => void;
	} = $props();

	const domain = $derived(extractDomain(website));
	const candidateList = $derived(
		resolveFaviconCandidates({ domain, faviconUrl, candidates, resolveRemote, faviconSize }),
	);
	const candidatesKey = $derived(candidateList.join("\0"));
	const iconPx = $derived(size === "sm" ? 14 : size === "lg" ? 18 : 16);
	const accessibleLabel = $derived(label ?? domain ?? website);

	let status = $state<"idle" | "loading" | "success" | "error">("idle");
	let candidateIndex = $state(0);
	let displayUrl = $state<string | null>(null);
	let imgEl = $state<HTMLImageElement | null>(null);
	let generation = 0;

	const probeUrl = $derived(candidateList[candidateIndex] ?? null);
	const isLoading = $derived(status === "loading" && Boolean(probeUrl));
	const isSuccess = $derived(status === "success" && Boolean(displayUrl));
	const imageSrc = $derived(isSuccess ? displayUrl : probeUrl);

	function handleFailure(gen: number) {
		if (gen !== generation || status !== "loading") return;
		const nextIdx = candidateIndex + 1;
		if (nextIdx < candidateList.length) {
			candidateIndex = nextIdx;
			return;
		}
		displayUrl = null;
		status = "error";
		onFaviconError?.();
	}

	function handleSuccess(img: HTMLImageElement, url: string, gen: number) {
		if (gen !== generation || status !== "loading") return;
		if (!faviconUrl?.trim() && isLikelyDefaultFavicon(url, img)) {
			handleFailure(gen);
			return;
		}
		displayUrl = url;
		status = "success";
		onFaviconLoad?.(url);
	}

	$effect(() => {
		void candidatesKey;
		void website;
		generation += 1;
		candidateIndex = 0;
		displayUrl = null;
		if (candidateList.length > 0) {
			status = "loading";
		} else {
			status = website.trim() ? "error" : "idle";
		}
	});

	$effect(() => {
		if (!isLoading || !probeUrl || !imgEl) return;
		if (!imgEl.complete) return;
		const gen = generation;
		if (imgEl.naturalWidth > 0) handleSuccess(imgEl, probeUrl, gen);
		else handleFailure(gen);
	});
</script>

<span class="vs-favicon" data-size={size} aria-busy={isLoading || undefined}>
	<span class="vs-favicon-ring" aria-hidden="true" data-favicon-status={status}>
		{#if (isLoading || isSuccess) && imageSrc}
			{#key `${candidatesKey}:${candidateIndex}`}
				<img
					bind:this={imgEl}
					class="vs-favicon-img"
					src={imageSrc}
					alt=""
					width={iconPx}
					height={iconPx}
					referrerpolicy="no-referrer"
					style="opacity: {isSuccess ? 1 : 0};"
					onload={(e) => {
						if (isLoading && imageSrc) {
							handleSuccess(e.currentTarget as HTMLImageElement, imageSrc, generation);
						}
					}}
					onerror={() => {
						if (isLoading) handleFailure(generation);
					}}
				/>
			{/key}
			{#if isLoading}
				<span aria-hidden="true" class="vs-favicon-loading"></span>
			{/if}
		{:else}
			<svg aria-hidden="true" width={iconPx} height={iconPx} viewBox="0 0 24 24" fill="none">
				<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" />
				<path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" stroke="currentColor" stroke-width="1.6" />
			</svg>
		{/if}
	</span>
	{#if label}
		<span class="vs-favicon-label">{label}</span>
	{:else}
		<span class="vs-sr-only">{accessibleLabel}</span>
	{/if}
</span>
