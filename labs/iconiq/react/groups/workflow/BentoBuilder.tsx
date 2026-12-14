import { Button } from "@valar/react-ui/button";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
	buildDefaultBentoTiles,
	clampSizeToAvoidOverlap,
	commitBentoMove,
	generateBentoCode,
	makeNextBentoTile,
	type BentoTile,
} from "../../../groups/workflow/data";

export type BentoBuilderProps = {
	cols?: number;
	rowHeight?: number;
	gap?: number;
	cornerRadius?: number;
	onLayoutChange?: (code: string) => void;
};

type ResizeState = {
	id: string;
	startX: number;
	startY: number;
	origW: number;
	origH: number;
};

export function BentoBuilder({
	cols = 4,
	rowHeight = 62,
	gap = 8,
	cornerRadius = 12,
	onLayoutChange,
}: BentoBuilderProps) {
	const [tiles, setTiles] = useState<BentoTile[]>(() => buildDefaultBentoTiles(cols));
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const [resize, setResize] = useState<ResizeState | null>(null);
	const [moving, setMoving] = useState<{ id: string; dx: number; dy: number } | null>(null);
	const moveStartRef = useRef<{ id: string; x: number; y: number } | null>(null);
	const gridRef = useRef<HTMLDivElement>(null);
	const nextIdxRef = useRef(7);
	const mountedRef = useRef(false);

	const rows = useMemo(() => Math.max(3, ...tiles.map((t) => t.y + t.h)), [tiles]);

	const cellSize = useCallback(() => {
		const w = gridRef.current?.clientWidth || 320;
		return { cellW: (w - gap * (cols - 1)) / cols, cellH: rowHeight };
	}, [cols, gap, rowHeight]);

	useEffect(() => {
		if (!mountedRef.current) {
			mountedRef.current = true;
			return;
		}
		onLayoutChange?.(generateBentoCode(tiles, cols, rowHeight, gap, cornerRadius));
	}, [tiles, cols, rowHeight, gap, cornerRadius, onLayoutChange]);

	const addTile = () => {
		const tile = makeNextBentoTile(tiles, nextIdxRef.current++);
		setTiles((cur) => [...cur, tile]);
		setSelectedId(tile.id);
	};

	const removeTile = (id: string) => {
		setTiles((cur) => cur.filter((t) => t.id !== id));
		setSelectedId((cur) => (cur === id ? null : cur));
	};

	const renameTile = (id: string, label: string) => {
		setTiles((cur) => cur.map((t) => (t.id === id ? { ...t, label } : t)));
	};

	return (
		<div className="wf-shell">
			<div className="wf-bento-toolbar">
				<Button size="xs" variant="outline" onClick={addTile} aria-label="Add tile">
					+ 新增卡片
				</Button>
				<span className="wf-pill-badge">
					{tiles.length} 卡片 · {cols} 列
				</span>
			</div>

			{tiles.length > 0 ? (
				<div
					ref={gridRef}
					className="wf-bento-grid"
					style={{
						gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
						gridAutoRows: `${rowHeight}px`,
						gap: `${gap}px`,
						minHeight: rows * rowHeight + Math.max(0, rows - 1) * gap,
					}}
					onClick={(e) => {
						if (e.target === e.currentTarget) setSelectedId(null);
					}}
					onPointerMove={(e) => {
						if (!resize) return;
						const { cellW, cellH } = cellSize();
						const dx = Math.round((e.clientX - resize.startX) / (cellW + gap));
						const dy = Math.round((e.clientY - resize.startY) / (cellH + gap));
						setTiles((prev) => {
							const tile = prev.find((t) => t.id === resize.id);
							if (!tile) return prev;
							const others = prev.filter((t) => t.id !== resize.id);
							const wantedW = Math.max(1, Math.min(cols - tile.x, resize.origW + dx));
							const wantedH = Math.max(1, resize.origH + dy);
							const { w, h } = clampSizeToAvoidOverlap(others, tile.x, tile.y, wantedW, wantedH);
							return prev.map((t) => (t.id === resize.id ? { ...t, w, h } : t));
						});
					}}
					onPointerUp={() => setResize(null)}
					onPointerCancel={() => setResize(null)}
				>
					{tiles.map((tile) => {
						const isSelected = selectedId === tile.id;
						const isMoving = moving?.id === tile.id;
						const isResizing = resize?.id === tile.id;
						return (
							<div
								key={tile.id}
								className="wf-bento-tile wf-focusable"
								data-selected={isSelected ? "true" : "false"}
								data-active={isMoving || isResizing ? "true" : "false"}
								style={{
									gridColumn: `${tile.x + 1} / span ${tile.w}`,
									gridRow: `${tile.y + 1} / span ${tile.h}`,
									borderRadius: `${cornerRadius}px`,
									transform: isMoving
										? `translate3d(${moving.dx}px, ${moving.dy}px, 0)`
										: undefined,
								}}
								onPointerDown={(e) => {
									const target = e.target as HTMLElement;
									if (target.dataset.resize || target.dataset.noDrag) return;
									e.preventDefault();
									e.currentTarget.setPointerCapture(e.pointerId);
									moveStartRef.current = { id: tile.id, x: e.clientX, y: e.clientY };
									setMoving({ id: tile.id, dx: 0, dy: 0 });
								}}
								onPointerMove={(e) => {
									if (!moveStartRef.current || moveStartRef.current.id !== tile.id) return;
									setMoving({
										id: tile.id,
										dx: e.clientX - moveStartRef.current.x,
										dy: e.clientY - moveStartRef.current.y,
									});
								}}
								onPointerUp={() => {
									const start = moveStartRef.current;
									moveStartRef.current = null;
									if (!start || !moving || moving.id !== tile.id) {
										setMoving(null);
										return;
									}
									const { cellW, cellH } = cellSize();
									const dx = Math.round(moving.dx / (cellW + gap));
									const dy = Math.round(moving.dy / (cellH + gap));
									const isTap = Math.abs(moving.dx) < 6 && Math.abs(moving.dy) < 6;
									setMoving(null);
									if (dx !== 0 || dy !== 0) {
										const nx = Math.max(0, Math.min(cols - tile.w, tile.x + dx));
										const ny = Math.max(0, tile.y + dy);
										setTiles((prev) => commitBentoMove(prev, tile.id, nx, ny));
									} else if (isTap) {
										setSelectedId((cur) => (cur === tile.id ? null : tile.id));
									}
								}}
								onPointerCancel={() => {
									moveStartRef.current = null;
									setMoving(null);
								}}
							>
								<span
									className="wf-bento-accent"
									style={{ background: `oklch(0.62 0.16 ${tile.hue})` }}
								/>
								<button
									type="button"
									className="wf-bento-remove wf-focusable"
									aria-label={`Remove ${tile.label}`}
									data-no-drag="true"
									onPointerDown={(e) => e.stopPropagation()}
									onClick={(e) => {
										e.stopPropagation();
										removeTile(tile.id);
									}}
								>
									<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
										<path d="M18 6 6 18M6 6l12 12" />
									</svg>
								</button>

								{isSelected ? (
									<input
										className="wf-bento-rename"
										aria-label="Tile name"
										data-no-drag="true"
										value={tile.label}
										onPointerDown={(e) => e.stopPropagation()}
										onClick={(e) => e.stopPropagation()}
										onChange={(e) => renameTile(tile.id, e.target.value)}
									/>
								) : (
									<span className="wf-bento-label">{tile.label}</span>
								)}

								<span className="wf-bento-size">
									{tile.w} × {tile.h}
								</span>

								<div
									className="wf-bento-resize"
									data-resize="true"
									title="Drag to resize"
									onPointerDown={(e) => {
										e.preventDefault();
										e.stopPropagation();
										(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
										setResize({
											id: tile.id,
											startX: e.clientX,
											startY: e.clientY,
											origW: tile.w,
											origH: tile.h,
										});
									}}
								>
									<svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" data-resize="true">
										<path d="M9 1 L1 9 M9 5 L5 9" stroke="currentColor" strokeWidth="1.2" fill="none" />
									</svg>
								</div>
							</div>
						);
					})}
				</div>
			) : (
				<div className="wf-bento-empty">画布为空，点击“+ 新增卡片”添加布局项。</div>
			)}
		</div>
	);
}
