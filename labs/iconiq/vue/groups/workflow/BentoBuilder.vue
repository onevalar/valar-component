<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { computed, ref, watch } from "vue";
import {
	buildDefaultBentoTiles,
	clampSizeToAvoidOverlap,
	commitBentoMove,
	generateBentoCode,
	makeNextBentoTile,
	type BentoTile,
} from "../../../groups/workflow/data";

const props = withDefaults(
	defineProps<{
		cols?: number;
		rowHeight?: number;
		gap?: number;
		cornerRadius?: number;
		onLayoutChange?: (code: string) => void;
	}>(),
	{
		cols: 4,
		rowHeight: 62,
		gap: 8,
		cornerRadius: 12,
	},
);

type ResizeState = {
	id: string;
	startX: number;
	startY: number;
	origW: number;
	origH: number;
};

const tiles = ref<BentoTile[]>(buildDefaultBentoTiles(props.cols));
const selectedId = ref<string | null>(null);
const resize = ref<ResizeState | null>(null);
const moving = ref<{ id: string; dx: number; dy: number } | null>(null);
const gridRef = ref<HTMLDivElement | null>(null);
let moveStart: { id: string; x: number; y: number } | null = null;
let nextIdx = 7;

const rows = computed(() => Math.max(3, ...tiles.value.map((t) => t.y + t.h)));

function cellSize() {
	const w = gridRef.value?.clientWidth || 320;
	return { cellW: (w - props.gap * (props.cols - 1)) / props.cols, cellH: props.rowHeight };
}

watch(tiles, (cur) => {
	props.onLayoutChange?.(
		generateBentoCode(cur, props.cols, props.rowHeight, props.gap, props.cornerRadius),
	);
});

function addTile() {
	const tile = makeNextBentoTile(tiles.value, nextIdx++);
	tiles.value = [...tiles.value, tile];
	selectedId.value = tile.id;
}

function removeTile(id: string) {
	tiles.value = tiles.value.filter((t) => t.id !== id);
	if (selectedId.value === id) selectedId.value = null;
}

function renameTile(id: string, label: string) {
	tiles.value = tiles.value.map((t) => (t.id === id ? { ...t, label } : t));
}

function onTilePointerDown(e: PointerEvent, tile: BentoTile) {
	const target = e.target as HTMLElement;
	if (target.dataset.resize || target.dataset.noDrag) return;
	e.preventDefault();
	(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	moveStart = { id: tile.id, x: e.clientX, y: e.clientY };
	moving.value = { id: tile.id, dx: 0, dy: 0 };
}

function onTilePointerMove(e: PointerEvent, tile: BentoTile) {
	if (!moveStart || moveStart.id !== tile.id) return;
	moving.value = {
		id: tile.id,
		dx: e.clientX - moveStart.x,
		dy: e.clientY - moveStart.y,
	};
}

function onTilePointerUp(tile: BentoTile) {
	const start = moveStart;
	moveStart = null;
	if (!start || !moving.value || moving.value.id !== tile.id) {
		moving.value = null;
		return;
	}
	const { cellW, cellH } = cellSize();
	const dx = Math.round(moving.value.dx / (cellW + props.gap));
	const dy = Math.round(moving.value.dy / (cellH + props.gap));
	const isTap = Math.abs(moving.value.dx) < 6 && Math.abs(moving.value.dy) < 6;
	moving.value = null;
	if (dx !== 0 || dy !== 0) {
		const nx = Math.max(0, Math.min(props.cols - tile.w, tile.x + dx));
		const ny = Math.max(0, tile.y + dy);
		tiles.value = commitBentoMove(tiles.value, tile.id, nx, ny);
	} else if (isTap) {
		selectedId.value = selectedId.value === tile.id ? null : tile.id;
	}
}

function onGridPointerMove(e: PointerEvent) {
	const r = resize.value;
	if (!r) return;
	const { cellW, cellH } = cellSize();
	const dx = Math.round((e.clientX - r.startX) / (cellW + props.gap));
	const dy = Math.round((e.clientY - r.startY) / (cellH + props.gap));
	const tile = tiles.value.find((t) => t.id === r.id);
	if (!tile) return;
	const others = tiles.value.filter((t) => t.id !== r.id);
	const wantedW = Math.max(1, Math.min(props.cols - tile.x, r.origW + dx));
	const wantedH = Math.max(1, r.origH + dy);
	const { w, h } = clampSizeToAvoidOverlap(others, tile.x, tile.y, wantedW, wantedH);
	tiles.value = tiles.value.map((t) => (t.id === r.id ? { ...t, w, h } : t));
}

function onResizeStart(e: PointerEvent, tile: BentoTile) {
	e.preventDefault();
	e.stopPropagation();
	(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	resize.value = {
		id: tile.id,
		startX: e.clientX,
		startY: e.clientY,
		origW: tile.w,
		origH: tile.h,
	};
}
</script>

<template>
	<div class="wf-shell">
		<div class="wf-bento-toolbar">
			<Button size="xs" variant="outline" aria-label="Add tile" @click="addTile">+ 新增卡片</Button>
			<span class="wf-pill-badge">{{ tiles.length }} 卡片 · {{ cols }} 列</span>
		</div>

		<div
			v-if="tiles.length > 0"
			ref="gridRef"
			class="wf-bento-grid"
			:style="{
				gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
				gridAutoRows: `${rowHeight}px`,
				gap: `${gap}px`,
				minHeight: `${rows * rowHeight + Math.max(0, rows - 1) * gap}px`,
			}"
			@click="
				(e) => {
					if (e.target === e.currentTarget) selectedId = null;
				}
			"
			@pointermove="onGridPointerMove"
			@pointerup="resize = null"
			@pointercancel="resize = null"
		>
			<div
				v-for="tile in tiles"
				:key="tile.id"
				class="wf-bento-tile wf-focusable"
				:data-selected="selectedId === tile.id ? 'true' : 'false'"
				:data-active="moving?.id === tile.id || resize?.id === tile.id ? 'true' : 'false'"
				:style="{
					gridColumn: `${tile.x + 1} / span ${tile.w}`,
					gridRow: `${tile.y + 1} / span ${tile.h}`,
					borderRadius: `${cornerRadius}px`,
					transform:
						moving?.id === tile.id
							? `translate3d(${moving.dx}px, ${moving.dy}px, 0)`
							: undefined,
				}"
				@pointerdown="(e) => onTilePointerDown(e, tile)"
				@pointermove="(e) => onTilePointerMove(e, tile)"
				@pointerup="() => onTilePointerUp(tile)"
				@pointercancel="
					() => {
						moveStart = null;
						moving = null;
					}
				"
			>
				<span
					class="wf-bento-accent"
					:style="{ background: `oklch(0.62 0.16 ${tile.hue})` }"
				/>
				<button
					type="button"
					class="wf-bento-remove wf-focusable"
					:aria-label="`Remove ${tile.label}`"
					data-no-drag="true"
					@pointerdown.stop
					@click.stop="removeTile(tile.id)"
				>
					<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M18 6 6 18M6 6l12 12" />
					</svg>
				</button>

				<input
					v-if="selectedId === tile.id"
					class="wf-bento-rename"
					aria-label="Tile name"
					data-no-drag="true"
					:value="tile.label"
					@pointerdown.stop
					@click.stop
					@input="(e) => renameTile(tile.id, (e.target as HTMLInputElement).value)"
				/>
				<span v-else class="wf-bento-label">{{ tile.label }}</span>

				<span class="wf-bento-size">{{ tile.w }} × {{ tile.h }}</span>

				<div
					class="wf-bento-resize"
					data-resize="true"
					title="Drag to resize"
					@pointerdown="(e) => onResizeStart(e, tile)"
				>
					<svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" data-resize="true">
						<path d="M9 1 L1 9 M9 5 L5 9" stroke="currentColor" stroke-width="1.2" fill="none" />
					</svg>
				</div>
			</div>
		</div>
		<div v-else class="wf-bento-empty">画布为空，点击“+ 新增卡片”添加布局项。</div>
	</div>
</template>
