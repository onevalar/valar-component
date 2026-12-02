<script lang="ts">
	import ChevronUpIcon from "@lucide/svelte/icons/chevron-up";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<Sidebar.Provider>
	<Sidebar.Root>
		<Sidebar.Header />
		<Sidebar.Content />
		<Sidebar.Footer>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<DropdownMenu.Root>
						<DropdownMenu.Trigger>
							{#snippet child({ props })}
								<Sidebar.MenuButton
									{...props}
									class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
								>
									{chinese ? "用户名" : "Username"}
									<ChevronUpIcon class="ms-auto" />
								</Sidebar.MenuButton>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content side="top" class="w-(--bits-dropdown-menu-anchor-width)">
							<DropdownMenu.Item>
								<span>{chinese ? "账户" : "Account"}</span>
							</DropdownMenu.Item>
							<DropdownMenu.Item>
								<span>{chinese ? "账单" : "Billing"}</span>
							</DropdownMenu.Item>
							<DropdownMenu.Item>
								<span>{chinese ? "退出登录" : "Sign out"}</span>
							</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Footer>
	</Sidebar.Root>
	<Sidebar.Inset>
		<header class="flex h-12 items-center justify-between px-4">
			<Sidebar.Trigger label={chinese ? "切换侧边栏" : "Toggle sidebar"} />
		</header>
	</Sidebar.Inset>
</Sidebar.Provider>
