<!-- DialKit panel for a component editor, built from the spec's parameter list. -->
<script lang="ts">
	import LockIcon from "@lucide/svelte/icons/lock";
	import { createDialKit, DialRoot, type DialConfig } from "dialkit/svelte";
	import { untrack } from "svelte";
	import { wb } from "./copy.js";
	import { oklchToHex } from "./token-overrides.js";
	import type { TunerParameter, TunerValues } from "./tuner.js";

	let {
		group,
		parameters,
		initial,
		theme,
		testid,
		tokens = [],
		tokensHref,
		onchange,
	}: {
		group: string;
		parameters: readonly TunerParameter[];
		initial: TunerValues;
		theme: "light" | "dark";
		testid: string;
		tokens?: readonly { name: string; label: string; value: string }[];
		tokensHref?: string;
		onchange: (values: TunerValues) => void;
	} = $props();
	const start = untrack(() => initial);
	const config: DialConfig = {};
	for (const parameter of untrack(() => parameters)) {
		config[parameter.label] =
			parameter.kind === "select"
				? {
						type: "select",
						default: String(start[parameter.key]),
						options: parameter.options.map((option) => ({ ...option })),
					}
				: [Number(start[parameter.key]), parameter.min, parameter.max, parameter.step ?? 1];
	}
	const values = createDialKit(
		untrack(() => group),
		config
	);
	$effect(() => {
		onchange(
			Object.fromEntries(
				parameters.map((parameter) => {
					const value = values[parameter.label];
					if (parameter.kind === "select") return [parameter.key, String(value)];
					const step = parameter.step ?? 1;
					return [parameter.key, Math.round(Number(value) / step) * step];
				})
			)
		);
	});

	function isColorValue(value: string): boolean {
		return /^(oklch|#|rgb|hsl)/i.test(value.trim());
	}

	function formatTokenReadout(value: string): string {
		const trimmed = value.trim();
		if (isColorValue(trimmed)) {
			return oklchToHex(trimmed)?.toUpperCase() ?? trimmed;
		}
		if (/^\d+(?:\.\d+)?rem$/i.test(trimmed)) {
			const px = Math.round(Number.parseFloat(trimmed) * 16);
			return `${px}px`;
		}
		return trimmed;
	}
</script>

<div class="flex flex-col gap-5">
	<div data-testid={testid} data-valar-dials>
		<DialRoot
			mode="inline"
			{theme}
			productionEnabled
			valueInputLabel={(label) => wb(`${label}数值`, `${label} value`)}
		/>
	</div>

	{#if tokens.length > 0}
		<section
			class="dialkit-root border-t-[0.5px] border-border pt-4"
			data-mode="inline"
			data-theme={theme}
			aria-label={wb("全局规范（只读）", "Global tokens (read-only)")}
		>
			<div class="mb-2 flex items-center justify-between gap-2">
				<span class="text-xs font-medium text-muted-foreground">
					{wb("全局规范（只读）", "Global tokens (read-only)")}
				</span>
				{#if tokensHref}
					<a
						href={tokensHref}
						aria-label={wb("全局设计规范页", "global design guidelines page")}
						class="text-xs font-medium text-foreground/80 underline-offset-2 transition-colors hover:text-foreground hover:underline focus-visible:outline-1 focus-visible:outline-ring"
					>
						{wb("去全局调节 →", "Edit global →")}
					</a>
				{/if}
			</div>
			<div class="valar-readonly-dials">
				{#each tokens as token (token.name)}
					{@const isColor = isColorValue(token.value)}
					<div
						class="valar-readonly-row"
						aria-disabled="true"
						data-token-name={token.name}
						title={`${token.name}: ${token.value}`}
					>
						<span class="valar-readonly-label">{token.label}</span>
						<span class="valar-readonly-value">
							{#if isColor}
								<span
									class="valar-readonly-swatch"
									style:background={`var(${token.name})`}
									aria-hidden="true"
								></span>
							{/if}
							<span class="valar-readonly-text">{formatTokenReadout(token.value)}</span>
							<LockIcon class="size-3 shrink-0 opacity-45" aria-hidden="true" />
						</span>
					</div>
				{/each}
			</div>
		</section>
	{/if}
</div>

<style>
	[data-valar-dials] :global(.dialkit-panel-toolbar),
	[data-valar-dials] :global(.dialkit-versions-host) {
		display: none !important;
	}

	[data-valar-dials] :global(.dialkit-panel-inline) {
		background: transparent !important;
		border: 0 !important;
		border-radius: 0 !important;
		padding: 0 !important;
		box-shadow: none !important;
		backdrop-filter: none !important;
		-webkit-backdrop-filter: none !important;
	}

	[data-valar-dials] :global(.dialkit-panel-inline > .dialkit-folder-root > .dialkit-panel-header) {
		position: static !important;
		background: transparent !important;
		padding: 0 0 8px 0 !important;
		margin-bottom: 6px !important;
		border-bottom: none !important;
		cursor: default;
	}

	[data-valar-dials]
		:global(.dialkit-panel-inline > .dialkit-folder-root > .dialkit-panel-header::before) {
		display: none !important;
	}

	[data-valar-dials] :global(.dialkit-folder-header-top) {
		padding: 0 !important;
	}

	[data-valar-dials] :global(.dialkit-folder-title-root) {
		font-size: 12px !important;
		font-weight: 500 !important;
		color: var(--muted-foreground) !important;
		letter-spacing: 0 !important;
	}

	.valar-readonly-dials {
		display: flex;
		flex-direction: column;
		gap: var(--dial-row-gap, 6px);
	}

	.valar-readonly-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		height: var(--dial-row-height, 36px);
		padding: 0 10px;
		border-radius: var(--dial-radius, 8px);
		background: var(--dial-surface, rgba(0, 0, 0, 0.04));
		color: var(--dial-text-label, var(--muted-foreground));
		font-size: 13px;
		cursor: not-allowed;
		opacity: 0.82;
		user-select: none;
	}

	.valar-readonly-label {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.valar-readonly-value {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		flex-shrink: 0;
		color: var(--dial-text-secondary, var(--muted-foreground));
		font-size: 12px;
		font-variant-numeric: tabular-nums;
	}

	.valar-readonly-swatch {
		width: 14px;
		height: 14px;
		border-radius: 4px;
		border: 0.5px solid var(--dial-border, var(--border));
		flex-shrink: 0;
	}

	.valar-readonly-text {
		font-family: var(--font-mono, ui-monospace, monospace);
		font-size: 11.5px;
	}
</style>
