<script lang="ts">
	import { Button } from "@valar/svelte-ui/button";
	import { untrack } from "svelte";
	import {
		buildDefaultBentoTiles,
		clampSizeToAvoidOverlap,
		commitBentoMove,
		generateBentoCode,
		makeNextBentoTile,
		type BentoTile,
	} from "../../../groups/workflow/data";

	let {
		cols = 4,
		rowHeight = 62,
		gap = 8,
		cornerRadius = 12,
		onLayoutChange,
	}: {
		cols?: number;
		rowHeight?: number;
		gap?: number;
		cornerRadius?: number;
		onLayoutChange?: (code: string) => void;
	} = $props();

	type ResizeState = {
		id: string;
		startX: number;
		startY: number;
		origW: number;
		origH: number;
	};

	let tiles = $state<BentoTile[]>(untrack(() => buildDefaultBentoTiles(cols)));
	let selectedId = $state<string | null>(null);
	let resize = $state<ResizeState | null>(null);
	let moving = $state<{ id: string; dx: number; dy: number } | null>(null);
	let gridEl = $state<HTMLDivElement | null>(null);
	let moveStart: { id: string; x: number; y: number } | null = null;
	let nextIdx = 7;
	let initialized = false;

	const rows = $derived(Math.max(3, ...tiles.map((t) => t.y + t.h)));

	function cellSize() {
		const w = gridEl?.clientWidth || 320;
		return { cellW: (w - gap * (cols - 1)) / cols, cellH: rowHeight };
	}

	$effect(() => {
		const cur = tiles;
		if (!initialized) {
			initialized = true;
			return;
		}
		onLayoutChange?.(generateBentoCode(cur, cols, rowHeight, gap, cornerRadius));
	});

	function addTile() {
		const tile = makeNextBentoTile(tiles, nextIdx++);
		tiles = [...tiles, tile];
		selectedId = tile.id;
	}

	function removeTile(id: string) {
		tiles = tiles.filter((t) => t.id !== id);
		if (selectedId === id) selectedId = null;
	}

	function renameTile(id: string, label: string) {
		tiles = tiles.map((t) => (t.id === id ? { ...t, label } : t));
	}

	function onTilePointerDown(e: PointerEvent, tile: BentoTile) {
		const target = e.target as HTMLElement;
		if (target.dataset.resize || target.dataset.noDrag) return;
		e.preventDefault();
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
		moveStart = { id: tile.id, x: e.clientX, y: e.clientY };
		moving = { id: tile.id, dx: 0, dy: 0 };
	}

	function onTilePointerMove(e: PointerEvent, tile: BentoTile) {
		if (!moveStart || moveStart.id !== tile.id) return;
		moving = {
			id: tile.id,
			dx: e.clientX - moveStart.x,
			dy: e.clientY - moveStart.y,
		};
	}

	function onTilePointerUp(tile: BentoTile) {
		const start = moveStart;
		moveStart = null;
		if (!start || !moving || moving.id !== tile.id) {
			moving = null;
			return;
		}
		const { cellW, cellH } = cellSize();
		const dx = Math.round(moving.dx / (cellW + gap));
		const dy = Math.round(moving.dy / (cellH + gap));
		const isTap = Math.abs(moving.dx) < 6 && Math.abs(moving.dy) < 6;
		moving = null;
		if (dx !== 0 || dy !== 0) {
			const nx = Math.max(0, Math.min(cols - tile.w, tile.x + dx));
			const ny = Math.max(0, tile.y + dy);
			tiles = commitBentoMove(tiles, tile.id, nx, ny);
		} else if (isTap) {
			selectedId = selectedId === tile.id ? null : tile.id;
		}
	}

	function onGridPointerMove(e: PointerEvent) {
		if (!resize) return;
		const { cellW, cellH } = cellSize();
		const dx = Math.round((e.clientX - resize.startX) / (cellW + gap));
		const dy = Math.round((e.clientY - resize.startY) / (cellH + gap));
		const tile = tiles.find((t) => t.id === resize!.id);
		if (!tile) return;
		const others = tiles.filter((t) => t.id !== resize!.id);
		const wantedW = Math.max(1, Math.min(cols - tile.x, resize.origW + dx));
		const wantedH = Math.max(1, resize.origH + dy);
		const { w, h } = clampSizeToAvoidOverlap(others, tile.x, tile.y, wantedW, wantedH);
		tiles = tiles.map((t) => (t.id === resize!.id ? { ...t, w, h } : t));
	}
</script>

<div class="wf-shell">
	<div class="wf-bento-toolbar">
		<Button size="xs" variant="outline" aria-label="Add tile" onclick={addTile}>+ 新增卡片</Button>
		<span class="wf-pill-badge">{tiles.length} 卡片 · {cols} 列</span>
	</div>

	{#if tiles.length > 0}
		<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
		<div
			bind:this={gridEl}
			role="application"
			aria-label="Bento 布局画布"
			class="wf-bento-grid"
			style={`grid-template-columns: repeat(${cols}, minmax(0, 1fr)); grid-auto-rows: ${rowHeight}px; gap: ${gap}px; min-height: ${rows * rowHeight + Math.max(0, rows - 1) * gap}px;`}
			onclick={(e) => {
				if (e.target === e.currentTarget) selectedId = null;
			}}
			onkeydown={(e) => {
				if (e.key === "Escape") selectedId = null;
			}}
			onpointermove={onGridPointerMove}
			onpointerup={() => (resize = null)}
			onpointercancel={() => (resize = null)}
		>
			{#each tiles as tile (tile.id)}
				{@const isSelected = selectedId === tile.id}
				{@const isMoving = moving?.id === tile.id}
				{@const isResizing = resize?.id === tile.id}
				<div
					role="group"
					aria-label={tile.label}
					class="wf-bento-tile wf-focusable"
					data-selected={isSelected ? "true" : "false"}
					data-active={isMoving || isResizing ? "true" : "false"}
					style={`grid-column: ${tile.x + 1} / span ${tile.w}; grid-row: ${tile.y + 1} / span ${tile.h}; border-radius: ${cornerRadius}px;${isMoving && moving ? ` transform: translate3d(${moving.dx}px, ${moving.dy}px, 0);` : ""}`}
					onpointerdown={(e) => onTilePointerDown(e, tile)}
					onpointermove={(e) => onTilePointerMove(e, tile)}
					onpointerup={() => onTilePointerUp(tile)}
					onpointercancel={() => {
						moveStart = null;
						moving = null;
					}}
				>
					<span
						class="wf-bento-accent"
						style={`background: oklch(0.62 0.16 ${tile.hue});`}
					></span>
					<button
						type="button"
						class="wf-bento-remove wf-focusable"
						aria-label={`Remove ${tile.label}`}
						data-no-drag="true"
						onpointerdown={(e) => e.stopPropagation()}
						onclick={(e) => {
							e.stopPropagation();
							removeTile(tile.id);
						}}
					>
						<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M18 6 6 18M6 6l12 12" />
						</svg>
					</button>

					{#if isSelected}
						<input
							class="wf-bento-rename"
							aria-label="Tile name"
							data-no-drag="true"
							value={tile.label}
							onpointerdown={(e) => e.stopPropagation()}
							onclick={(e) => e.stopPropagation()}
							oninput={(e) => renameTile(tile.id, e.currentTarget.value)}
						/>
					{:else}
						<span class="wf-bento-label">{tile.label}</span>
					{/if}

					<span class="wf-bento-size">{tile.w} × {tile.h}</span>

					<div
						role="separator"
						aria-label={`Resize ${tile.label}`}
						class="wf-bento-resize"
						data-resize="true"
						title="Drag to resize"
						onpointerdown={(e) => {
							e.preventDefault();
							e.stopPropagation();
							e.currentTarget.setPointerCapture(e.pointerId);
							resize = {
								id: tile.id,
								startX: e.clientX,
								startY: e.clientY,
								origW: tile.w,
								origH: tile.h,
							};
						}}
					>
						<svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" data-resize="true">
							<path d="M9 1 L1 9 M9 5 L5 9" stroke="currentColor" stroke-width="1.2" fill="none" />
						</svg>
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<div class="wf-bento-empty">画布为空，点击“+ 新增卡片”添加布局项。</div>
	{/if}
</div>
