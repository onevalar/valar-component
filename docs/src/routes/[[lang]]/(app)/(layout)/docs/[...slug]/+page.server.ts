import { toLocale } from "$lib/i18n/config.js";
import { componentReview } from "$lib/server/component-review.js";
import type { PageServerLoad } from "./$types.js";

export const load: PageServerLoad = ({ params }) => ({
	review: params.slug.startsWith("components/")
		? componentReview(params.slug.slice("components/".length), toLocale(params.lang))
		: null,
});
