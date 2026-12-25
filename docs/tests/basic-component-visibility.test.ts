import { expect, it } from "vitest";
import {
	isPublishedBasicComponent,
	isUnpublishedBasicComponentHref,
} from "../src/lib/basic-component-visibility.js";
import { componentReview } from "../src/lib/server/component-review.js";

it("describes the review record for every public guide without external product wording", () => {
	const files = Object.keys(import.meta.glob("/content/components/*.md"));
	const slugs = files
		.map((path) => path.split("/").pop()!.slice(0, -3))
		.filter(isPublishedBasicComponent);
	for (const slug of slugs) {
		for (const locale of ["en", "zh"] as const) {
			expect(componentReview(slug, locale)?.body, `${locale}/${slug}`).toBeTruthy();
			expect(componentReview(slug, locale)?.body, `${locale}/${slug}`).not.toContain("Linear");
		}
	}
	expect(componentReview("button", "zh")?.body).toContain("Settings → Teams");
	expect(componentReview("attachment", "zh")?.body).toContain("Valar 对话场景");
	expect(componentReview("drawer", "zh")?.body).toContain("按 Valar 规范验收");
	expect(componentReview("slider", "zh")?.body).toContain("Valar 扩展组件");
	expect(componentReview("issue-detail", "zh")).toBeNull();
});

it("keeps unreviewed and advanced entries out of basic discovery and localized search", () => {
	for (const [slug, published] of [
		["button", true],
		["number-display", true],
		["rating", true],
		["wheel-picker", true],
		["autocomplete", true],
		["file-tree", true],
		["contribution-graph", true],
		["new-draft", false],
		["issue-composer", false],
		["bubble", false],
		["attachment", false],
	] as const) {
		expect(isPublishedBasicComponent(slug)).toBe(published);
		for (const prefix of ["", "/zh"]) {
			expect(isUnpublishedBasicComponentHref(`${prefix}/docs/components/${slug}#usage`)).toBe(
				!published
			);
		}
	}
	expect(isUnpublishedBasicComponentHref("/zh/docs/forms")).toBe(false);
});
