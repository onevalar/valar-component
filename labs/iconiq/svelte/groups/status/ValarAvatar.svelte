<script lang="ts">
	import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@valar/svelte-ui/avatar";
	import { getAvatarInitials } from "../../../groups/status/data";

	let {
		src,
		alt,
		name,
		fallback,
		size = "default",
		tooltip,
		badge,
		badgeLabel,
	}: {
		src?: string;
		alt?: string;
		name?: string;
		fallback?: string;
		size?: "sm" | "default" | "lg";
		tooltip?: string;
		badge?: "online" | "offline" | "busy" | "away";
		badgeLabel?: string;
	} = $props();

	let tipOpen = $state(false);
	const uid = $props.id();
	const initials = $derived(getAvatarInitials(fallback, name, alt));
	const hasTip = $derived(Boolean(tooltip?.trim()));
</script>

<span class="vs-avatar-wrap">
	<Avatar
		class="vs-avatar"
		{size}
		role="group"
		tabindex={hasTip ? 0 : undefined}
		aria-label={hasTip ? tooltip : name ?? alt}
		aria-describedby={hasTip && tipOpen ? `${uid}-tip` : undefined}
		onpointerenter={() => { if (hasTip) tipOpen = true; }}
		onpointerleave={() => (tipOpen = false)}
		onfocus={() => { if (hasTip) tipOpen = true; }}
		onblur={() => (tipOpen = false)}
		onkeydown={(e: KeyboardEvent) => { if (e.key === "Escape") tipOpen = false; }}
	>
		{#if src}
			<AvatarImage {src} alt={alt ?? name ?? "Avatar"} />
		{/if}
		<AvatarFallback aria-hidden={hasTip ? true : undefined}>{initials}</AvatarFallback>
		{#if badge}
			<AvatarBadge
				class="vs-avatar-badge"
				data-variant={badge}
				role="img"
				aria-label={badgeLabel ?? badge}
			/>
		{/if}
	</Avatar>
	{#if hasTip && tipOpen}
		<span class="vs-avatar-tooltip" role="tooltip" id={`${uid}-tip`}>{tooltip}</span>
	{/if}
</span>
