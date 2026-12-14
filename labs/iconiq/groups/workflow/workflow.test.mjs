import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	buildDefaultBentoTiles,
	clampSizeToAvoidOverlap,
	commitBentoMove,
	createRetryableUploader,
	formatBytes,
	matchesAccept,
	tilesExactlyFill,
	validateIncomingFiles,
} from "./data.ts";

describe("workflow pure logic", () => {
	it("bento: moves into empty cell, swaps identical tiles, and group-swaps matching footprints", () => {
		const tiles = [
			{ id: "a", x: 0, y: 0, w: 2, h: 1, hue: 10, label: "Wide" },
			{ id: "b", x: 0, y: 1, w: 1, h: 1, hue: 20, label: "Left" },
			{ id: "c", x: 1, y: 1, w: 1, h: 1, hue: 30, label: "Right" },
			{ id: "d", x: 2, y: 0, w: 2, h: 1, hue: 40, label: "Wide2" },
		];

		// Identical swap: a (0,0 2x1) <-> d (2,0 2x1)
		const swapped = commitBentoMove(tiles, "a", 2, 0);
		assert.deepEqual(
			swapped.find((t) => t.id === "a"),
			{ ...tiles[0], x: 2, y: 0 },
		);
		assert.deepEqual(
			swapped.find((t) => t.id === "d"),
			{ ...tiles[3], x: 0, y: 0 },
		);

		// Group swap: a (0,0 2x1) <-> b (0,1 1x1) + c (1,1 1x1)
		assert.equal(tilesExactlyFill([tiles[1], tiles[2]], { x: 0, y: 1, w: 2, h: 1 }), true);
		const grouped = commitBentoMove(tiles, "a", 0, 1);
		assert.deepEqual(
			grouped.find((t) => t.id === "a"),
			{ ...tiles[0], x: 0, y: 1 },
		);
		assert.deepEqual(
			grouped.find((t) => t.id === "b"),
			{ ...tiles[1], x: 0, y: 0 },
		);
		assert.deepEqual(
			grouped.find((t) => t.id === "c"),
			{ ...tiles[2], x: 1, y: 0 },
		);

		// Partial mismatch overlap rejected (2x1 dropped on single 1x1 at x=1, y=1)
		const rejected = commitBentoMove(tiles, "a", 1, 1);
		assert.deepEqual(rejected, tiles);
	});

	it("bento: clamps resize dimensions to avoid overlap and wraps default tiles to cols", () => {
		const others = [{ id: "o", x: 2, y: 0, w: 1, h: 1 }];
		const clamped = clampSizeToAvoidOverlap(others, 0, 0, 4, 2);
		assert.deepEqual(clamped, { w: 2, h: 2 });

		const dense = buildDefaultBentoTiles(3);
		assert.ok(dense.every((t) => t.x + t.w <= 3));
	});

	it("file-upload: validates accept, maxSize, maxFiles, duplicates, and custom rules", () => {
		const png = new File(["abc"], "photo.png", { type: "image/png", lastModified: 1 });
		const txt = new File(["hello"], "notes.txt", { type: "text/plain", lastModified: 2 });
		const big = new File([new Uint8Array(2048)], "big.png", { type: "image/png", lastModified: 3 });

		assert.equal(matchesAccept(png, "image/*,.pdf"), true);
		assert.equal(matchesAccept(txt, "image/*,.pdf"), false);
		assert.equal(formatBytes(1536), "1.5 KB");

		const res = validateIncomingFiles({
			accept: "image/*",
			currentCount: 0,
			files: [png, png, txt, big],
			maxFiles: 2,
			maxSize: 1024,
			multiple: true,
			preventDuplicates: true,
			existingSignatures: new Set(),
		});
		assert.equal(res.accepted.length, 1);
		assert.equal(res.accepted[0].name, "photo.png");
		assert.equal(res.rejected.length, 3);
	});

	it("file-upload: createRetryableUploader aborts cleanly on signal and succeeds on retry", async () => {
		const logs = [];
		const uploader = createRetryableUploader((event, arg) => logs.push(`${event}:${arg}`));
		const file = new File(["abc"], "abort-test.pdf", { type: "application/pdf" });

		// Abort first attempt mid-flight: must reject with AbortError and not log upload-error
		const ac = new AbortController();
		const progress = [];
		const first = uploader(file, {
			signal: ac.signal,
			setProgress: (p) => progress.push(p),
		});
		ac.abort();
		await assert.rejects(first, { name: "AbortError" });
		assert.deepEqual(logs, []);

		// Second attempt (count === 2) succeeds cleanly
		await uploader(file, { setProgress: (p) => progress.push(p) });
		assert.equal(progress.at(-1), 100);
		assert.deepEqual(logs, ["upload-ok:abort-test.pdf"]);
	});
});
