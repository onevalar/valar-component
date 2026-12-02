import { redirect } from "@sveltejs/kit";
import { localizeHref, toLocale } from "$lib/i18n/config.js";
import type { PageLoad } from "./$types.js";

export const load: PageLoad = ({ params }) => {
	redirect(302, localizeHref("/examples/dashboard", toLocale(params.lang)));
};
