<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let isCreatingCodespace = $state(false);
</script>

<Card.Root>
	<Card.Content>
		<Tabs.Root value="codespaces">
			<Tabs.List class="w-full">
				<Tabs.Trigger value="codespaces">Codespaces</Tabs.Trigger>
				<Tabs.Trigger value="local">{previewCopy("Local", "本地")}</Tabs.Trigger>
			</Tabs.List>
			<Tabs.Content value="codespaces">
				<Item.Root size="sm" class="px-1 pt-2">
					<Item.Content>
						<Item.Title>Codespaces</Item.Title>
						<Item.Description
							>{previewCopy("Your workspaces in the cloud", "你的云端工作区")}</Item.Description
						>
					</Item.Content>
					<Item.Actions>
						<Tooltip.Root>
							<Tooltip.Trigger>
								{#snippet child({ props })}
									<Button variant="ghost" size="icon-sm" {...props}>
										<IconPlaceholder
											lucide="PlusIcon"
											tabler="IconPlus"
											hugeicons="PlusSignIcon"
											phosphor="PlusIcon"
											remixicon="RiAddLine"
										/>
									</Button>
								{/snippet}
							</Tooltip.Trigger>
							<Tooltip.Content side="bottom"
								>{previewCopy(
									"Create a codespace on main",
									"基于 main 创建 codespace"
								)}</Tooltip.Content
							>
						</Tooltip.Root>
						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								{#snippet child({ props })}
									<Button variant="ghost" size="icon-sm" {...props}>
										<IconPlaceholder
											lucide="MoreHorizontalIcon"
											tabler="IconDots"
											hugeicons="MoreHorizontalCircle01Icon"
											phosphor="DotsThreeOutlineIcon"
											remixicon="RiMoreLine"
										/>
									</Button>
								{/snippet}
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="end" class="w-56">
								<DropdownMenu.Group>
									<DropdownMenu.Item>
										<IconPlaceholder
											lucide="PlusIcon"
											tabler="IconPlus"
											hugeicons="PlusSignIcon"
											phosphor="PlusIcon"
											remixicon="RiAddLine"
										/>
										{previewCopy("New with options...", "自定义创建…")}
									</DropdownMenu.Item>
									<DropdownMenu.Item>
										<IconPlaceholder
											lucide="ContainerIcon"
											tabler="IconBox"
											hugeicons="CubeIcon"
											phosphor="CubeIcon"
											remixicon="RiBox1Line"
										/>
										{previewCopy("Configure dev container", "配置开发容器")}
									</DropdownMenu.Item>
									<DropdownMenu.Item>
										<IconPlaceholder
											lucide="ZapIcon"
											tabler="IconBolt"
											hugeicons="ZapIcon"
											phosphor="LightningIcon"
											remixicon="RiFlashlightLine"
										/>
										{previewCopy("Set up prebuilds", "设置预构建")}
									</DropdownMenu.Item>
								</DropdownMenu.Group>
								<DropdownMenu.Separator />
								<DropdownMenu.Group>
									<DropdownMenu.Item>
										<IconPlaceholder
											lucide="ServerIcon"
											tabler="IconServer"
											hugeicons="ServerStackIcon"
											phosphor="HardDrivesIcon"
											remixicon="RiHardDriveLine"
										/>
										{previewCopy("Manage codespaces", "管理 codespace")}
									</DropdownMenu.Item>
									<DropdownMenu.Item>
										<IconPlaceholder
											lucide="ShareIcon"
											tabler="IconShare2"
											hugeicons="Share03Icon"
											phosphor="ShareIcon"
											remixicon="RiShareLine"
										/>
										{previewCopy("Share deep link", "分享直达链接")}
									</DropdownMenu.Item>
									<DropdownMenu.Item>
										<IconPlaceholder
											lucide="InfoIcon"
											tabler="IconInfoCircle"
											hugeicons="AlertCircleIcon"
											phosphor="InfoIcon"
											remixicon="RiInformationLine"
										/>
										{previewCopy("What are codespaces?", "什么是 codespace？")}
									</DropdownMenu.Item>
								</DropdownMenu.Group>
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					</Item.Actions>
				</Item.Root>
				<Separator class="-mx-2 my-2 w-auto!" />
				<Empty.Root class="p-4">
					<Empty.Header>
						<Empty.Media variant="icon">
							<IconPlaceholder
								lucide="ServerIcon"
								tabler="IconServer"
								hugeicons="ServerStackIcon"
								phosphor="HardDrivesIcon"
								remixicon="RiHardDriveLine"
							/>
						</Empty.Media>
						<Empty.Title>{previewCopy("No codespaces", "暂无 codespace")}</Empty.Title>
						<Empty.Description>
							{previewCopy(
								"You don't have any codespaces with this repository checked out",
								"尚无检出此仓库的 codespace"
							)}
						</Empty.Description>
					</Empty.Header>
					<Empty.Content>
						<Button
							size="sm"
							disabled={isCreatingCodespace}
							onclick={() => {
								isCreatingCodespace = true;
								setTimeout(() => (isCreatingCodespace = false), 2000);
							}}
						>
							{#if isCreatingCodespace}
								<Spinner
									aria-label={previewCopy("Creating codespace", "正在创建 codespace")}
									data-icon="inline-start"
								/>
							{/if}
							{previewCopy("Create Codespace", "创建 codespace")}
						</Button>
						<a
							href="#learn-more"
							class="text-xs text-muted-foreground underline underline-offset-4"
						>
							{previewCopy("Learn more about codespaces", "了解更多关于 codespace 的信息")}
						</a>
					</Empty.Content>
				</Empty.Root>
				<Separator class="-mx-2 my-2 w-auto!" />
				<div class="p-1.5 text-xs text-muted-foreground">
					{previewCopy(
						"Codespace usage for this repository is paid for by",
						"此仓库的 codespace 使用费用由以下账户支付："
					)}
					<span class="font-medium">Valar</span>.
				</div>
			</Tabs.Content>
			<Tabs.Content value="local">
				<Item.Root size="sm" class="hidden p-0">
					<Item.Content>
						<Item.Title class="gap-2">
							<IconPlaceholder
								lucide="TerminalIcon"
								tabler="IconTerminal"
								hugeicons="ComputerTerminal01Icon"
								phosphor="TerminalIcon"
								remixicon="RiTerminalBoxLine"
								class="size-4"
							/>
							{previewCopy("Clone", "克隆")}
						</Item.Title>
					</Item.Content>
					<Item.Actions>
						<Tooltip.Root>
							<Tooltip.Trigger>
								{#snippet child({ props })}
									<Button variant="ghost" size="icon" {...props}>
										<IconPlaceholder
											lucide="InfoIcon"
											tabler="IconInfoCircle"
											hugeicons="AlertCircleIcon"
											phosphor="InfoIcon"
											remixicon="RiInformationLine"
										/>
									</Button>
								{/snippet}
							</Tooltip.Trigger>
							<Tooltip.Content side="left"
								>{previewCopy(
									"Which remote URL should I use?",
									"应该使用哪个远程地址？"
								)}</Tooltip.Content
							>
						</Tooltip.Root>
					</Item.Actions>
				</Item.Root>
				<Tabs.Root value="https">
					<Tabs.List variant="line" class="w-full justify-start border-b *:[button]:flex-0">
						<Tabs.Trigger value="https">HTTPS</Tabs.Trigger>
						<Tabs.Trigger value="ssh">SSH</Tabs.Trigger>
						<Tabs.Trigger value="cli">GitHub CLI</Tabs.Trigger>
					</Tabs.List>
					<div class="rounded-md border bg-muted/30 p-2">
						<Tabs.Content value="https">
							<Field.Field class="gap-2">
								<Field.Label for="https-url" class="sr-only">HTTPS URL</Field.Label>
								<InputGroup.Root>
									<InputGroup.Addon align="inline-end">
										<InputGroup.Button
											aria-label={previewCopy("Copy HTTPS URL", "复制 HTTPS 地址")}
											variant="ghost"
											size="icon-xs"
										>
											<IconPlaceholder
												lucide="CopyIcon"
												tabler="IconCopy"
												hugeicons="Copy01Icon"
												phosphor="CopyIcon"
												remixicon="RiFileCopyLine"
											/>
										</InputGroup.Button>
									</InputGroup.Addon>
									<InputGroup.Input
										id="https-url"
										value="https://github.com/onevalar/valar-svelte.git"
										readonly
									/>
								</InputGroup.Root>
								<Field.Description
									>{previewCopy(
										"Clone using the web URL.",
										"使用网页地址克隆仓库。"
									)}</Field.Description
								>
							</Field.Field>
						</Tabs.Content>
						<Tabs.Content value="ssh">
							<Field.Field class="gap-2">
								<Field.Label for="ssh-url" class="sr-only">SSH URL</Field.Label>
								<InputGroup.Root>
									<InputGroup.Addon align="inline-end">
										<InputGroup.Button
											aria-label={previewCopy("Copy SSH URL", "复制 SSH 地址")}
											variant="ghost"
											size="icon-xs"
										>
											<IconPlaceholder
												lucide="CopyIcon"
												tabler="IconCopy"
												hugeicons="Copy01Icon"
												phosphor="CopyIcon"
												remixicon="RiFileCopyLine"
											/>
										</InputGroup.Button>
									</InputGroup.Addon>
									<InputGroup.Input
										id="ssh-url"
										value="git@github.com:onevalar/valar-svelte.git"
										readonly
									/>
								</InputGroup.Root>
								<Field.Description
									>{previewCopy(
										"Use a password-protected SSH key.",
										"使用受密码保护的 SSH 密钥。"
									)}</Field.Description
								>
							</Field.Field>
						</Tabs.Content>
						<Tabs.Content value="cli">
							<Field.Field class="gap-2">
								<Field.Label for="cli-command" class="sr-only"
									>{previewCopy("CLI Command", "CLI 命令")}</Field.Label
								>
								<InputGroup.Root>
									<InputGroup.Addon align="inline-end">
										<InputGroup.Button
											aria-label={previewCopy("Copy CLI command", "复制 CLI 命令")}
											variant="ghost"
											size="icon-xs"
										>
											<IconPlaceholder
												lucide="CopyIcon"
												tabler="IconCopy"
												hugeicons="Copy01Icon"
												phosphor="CopyIcon"
												remixicon="RiFileCopyLine"
											/>
										</InputGroup.Button>
									</InputGroup.Addon>
									<InputGroup.Input
										id="cli-command"
										value="gh repo clone onevalar/valar-svelte"
										readonly
									/>
								</InputGroup.Root>
								<Field.Description>
									{previewCopy("Work fast with our official CLI.", "通过官方 CLI 快速操作。")}
									<a href="https://cli.github.com">{previewCopy("Learn more", "了解更多")}</a>
								</Field.Description>
							</Field.Field>
						</Tabs.Content>
					</div>
				</Tabs.Root>
				<Separator class="-mx-2 my-2 w-auto!" />
				<div class="flex flex-col">
					<Button variant="ghost" size="sm" class="justify-start gap-1.5">
						<IconPlaceholder
							lucide="MonitorIcon"
							tabler="IconDeviceDesktop"
							hugeicons="ComputerIcon"
							phosphor="MonitorIcon"
							remixicon="RiComputerLine"
							data-icon="inline-start"
						/>
						{previewCopy("Open with GitHub Desktop", "用 GitHub Desktop 打开")}
					</Button>
					<Button variant="ghost" size="sm" class="justify-start gap-1.5">
						<IconPlaceholder
							lucide="DownloadIcon"
							tabler="IconDownload"
							hugeicons="DownloadIcon"
							phosphor="DownloadIcon"
							remixicon="RiDownloadLine"
							data-icon="inline-start"
						/>
						{previewCopy("Download ZIP", "下载 ZIP")}
					</Button>
				</div>
			</Tabs.Content>
		</Tabs.Root>
	</Card.Content>
</Card.Root>
