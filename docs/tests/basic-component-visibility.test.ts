import { expect, it } from "vitest";
import {
	isPublishedBasicComponent,
	isUnpublishedBasicComponentHref,
} from "../src/lib/basic-component-visibility.js";

it("keeps unreviewed and advanced entries out of basic discovery and localized search", () => {
	for (const [slug, published] of [
		["button", true],
		["new-draft", false],
		["issue-composer", false],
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
