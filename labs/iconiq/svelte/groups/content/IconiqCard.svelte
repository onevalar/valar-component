<script lang="ts">
	import { Button } from "@valar/svelte-ui/button";
	import {
		Card,
		CardAction,
		CardContent,
		CardDescription,
		CardFooter,
		CardHeader,
		CardTitle,
	} from "@valar/svelte-ui/card";

	let {
		imageSrc,
		imageAlt,
		inset = true,
		interactive = true,
		title,
		description,
		body,
		meta,
		badge,
		actionLabel,
		onHoverChange,
		onAction,
	}: {
		imageSrc: string;
		imageAlt: string;
		inset?: boolean;
		interactive?: boolean;
		title: string;
		description: string;
		body: string;
		meta: string;
		badge: string;
		actionLabel: string;
		onHoverChange?: (hovering: boolean) => void;
		onAction?: () => void;
	} = $props();
</script>

<Card
	class="vc-card"
	data-interactive={interactive}
	onmouseenter={() => interactive && onHoverChange?.(true)}
	onmouseleave={() => interactive && onHoverChange?.(false)}
>
	<div class="vc-card-media" data-inset={inset}>
		<div class="vc-card-media-frame">
			<img alt={imageAlt} src={imageSrc} />
		</div>
	</div>
	<CardHeader class="vc-card-header">
		<CardTitle class="vc-card-title">{title}</CardTitle>
		<CardDescription class="vc-card-desc">{description}</CardDescription>
		<CardAction class="vc-card-action">
			<Button onclick={onAction} size="sm" variant="outline">{actionLabel}</Button>
		</CardAction>
	</CardHeader>
	<CardContent class="vc-card-body">{body}</CardContent>
	<CardFooter class="vc-card-footer">
		<span>{meta}</span>
		<span>{badge}</span>
	</CardFooter>
</Card>
