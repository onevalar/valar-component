<script lang="ts">
	import { Badge } from "@valar/svelte-ui/badge";
	import {
		Trace,
		TraceCollapsible,
		TraceCollapsibleContent,
		TraceCollapsibleTrigger,
		TraceDescription,
		TraceLine,
		TraceTitle,
	} from "@valar/svelte-ui/trace";
	import type { ReasoningStepItem } from "../../../groups/chat/chat-data";

	interface Props {
		title?: string;
		steps: ReasoningStepItem[];
		duration?: number;
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
	}

	let {
		title = "Reasoning",
		steps,
		duration,
		open = $bindable(false),
		onOpenChange,
	}: Props = $props();

	let detailOpen = $state<Record<string, boolean>>({});
	let elapsed = $state(0);
	let startTime: number | null = null;

	const visibleSteps = $derived(steps.filter((s) => s.status !== "pending"));
	const activeStep = $derived(visibleSteps.find((s) => s.status === "active"));
	const hasActive = $derived(activeStep !== undefined);
	const shownDuration = $derived(duration ?? elapsed);

	$effect(() => {
		if (duration !== undefined || !hasActive) return;
		if (startTime === null) startTime = Date.now();
		const base = startTime;
		const tick = () => (elapsed = Math.round((Date.now() - base) / 1000));
		tick();
		const timer = window.setInterval(tick, 1000);
		return () => window.clearInterval(timer);
	});
</script>

<Trace class="vchat-rs" data-open={open}>
	<TraceCollapsible
		bind:open
		onOpenChange={(next) => {
			onOpenChange?.(next);
		}}
	>
		<TraceCollapsibleTrigger class="vchat-rs-trigger">
			<span class="vchat-rs-trigger-body">
				<TraceLine status={hasActive ? "running" : undefined} class="vchat-rs-title-row">
					<TraceTitle class="vchat-rs-title">{title}</TraceTitle>
					{#if shownDuration > 0}
						<TraceDescription class="vchat-rs-duration">{shownDuration}s</TraceDescription>
					{/if}
				</TraceLine>
				{#if !open && activeStep}
					{#key activeStep.id}
						<span class="vchat-rs-preview">{activeStep.label}</span>
					{/key}
				{/if}
			</span>
		</TraceCollapsibleTrigger>

		<TraceCollapsibleContent class="vchat-rs-panel">
			<ul class="vchat-rs-list">
				{#each visibleSteps as step (step.id)}
					<li class="vchat-rs-item">
						<div class="vchat-rs-rail">
							<div class="vchat-rs-glyph">
								{#if step.status === "done"}
									<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
										<path d="M20 6 9 17l-5-5" />
									</svg>
								{:else}
									<span class="vchat-rs-dot"></span>
								{/if}
							</div>
							<span class="vchat-rs-connector" data-done={step.status === "done"} aria-hidden="true"></span>
						</div>
						<div class="vchat-rs-step-body">
							<p class="vchat-rs-step-label" data-active={step.status === "active"}>{step.label}</p>
							{#if step.description}<p class="vchat-rs-step-desc">{step.description}</p>{/if}
							{#if step.details}
								<TraceCollapsible
									open={detailOpen[step.id] ?? false}
									onOpenChange={(next) => (detailOpen = { ...detailOpen, [step.id]: next })}
								>
									<TraceCollapsibleTrigger class="vchat-rs-detail-btn">
										<span>{step.details.summary}</span>
									</TraceCollapsibleTrigger>
									<TraceCollapsibleContent class="vchat-rs-detail-panel">
										<div class="vchat-rs-detail-lines">
											{#each step.details.lines as line (line)}
												<span>{line}</span>
											{/each}
										</div>
									</TraceCollapsibleContent>
								</TraceCollapsible>
							{/if}
							{#if step.sources?.length}
								<div class="vchat-rs-sources">
									{#each step.sources as src (src.label)}
										<Badge
											variant="outline"
											class="vchat-rs-source"
											href={src.href}
											target={src.href ? "_blank" : undefined}
											rel={src.href ? "noreferrer noopener" : undefined}
										>
											{src.label}
										</Badge>
									{/each}
								</div>
							{/if}
							{#if step.image}
								<figure class="vchat-rs-figure">
									<img src={step.image.src} alt={step.image.alt} width="220" height="84" />
									<figcaption>{step.image.caption}</figcaption>
								</figure>
							{/if}
						</div>
					</li>
				{/each}
			</ul>
		</TraceCollapsibleContent>
	</TraceCollapsible>
</Trace>
