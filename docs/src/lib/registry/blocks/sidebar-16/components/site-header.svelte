<script lang="ts">
	import SidebarIcon from "@lucide/svelte/icons/sidebar";
	import * as Breadcrumb from "$lib/registry/ui/breadcrumb/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import SearchForm from "./search-form.svelte";

	let { chinese = false }: { chinese?: boolean } = $props();

	const sidebar = Sidebar.useSidebar();
</script>

<header class="sticky top-0 z-50 flex w-full items-center border-b bg-background">
	<div class="flex h-(--header-height) w-full items-center gap-2 px-4">
		<Button
			aria-label={chinese ? "切换侧边栏" : "Toggle sidebar"}
			variant="ghost"
			size="icon-sm"
			onclick={sidebar.toggle}
		>
			<SidebarIcon />
		</Button>
		<Separator orientation="vertical" class="me-2 data-vertical:h-4 data-vertical:self-auto" />
		<Breadcrumb.Root class="hidden sm:block">
			<Breadcrumb.List>
				<Breadcrumb.Item>
					<Breadcrumb.Link href="##"
						>{chinese ? "构建应用" : "Build Your Application"}</Breadcrumb.Link
					>
				</Breadcrumb.Item>
				<Breadcrumb.Separator />
				<Breadcrumb.Item>
					<Breadcrumb.Page>{chinese ? "数据获取" : "Data Fetching"}</Breadcrumb.Page>
				</Breadcrumb.Item>
			</Breadcrumb.List>
		</Breadcrumb.Root>
		<SearchForm {chinese} class="w-full sm:ms-auto sm:w-auto" />
	</div>
</header>
