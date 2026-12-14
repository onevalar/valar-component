// The comparison has no Next app. Keep local navigation inside the frame.
export const usePathname = () => location.pathname;
export const useRouter = () => ({
	push: (href: string) => history.pushState(null, "", href),
	replace: (href: string) => history.replaceState(null, "", href),
});
