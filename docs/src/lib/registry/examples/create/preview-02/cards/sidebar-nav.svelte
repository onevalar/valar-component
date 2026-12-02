<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
</script>

<div class="grid grid-cols-2 items-start gap-6">
	<Card.Root class="overflow-hidden py-0">
		<Sidebar.Provider class="min-h-0">
			<Sidebar.Root collapsible="none" class="w-full bg-transparent">
				<Sidebar.Content class="gap-0">
					<Sidebar.Group class="pb-1">
						<Sidebar.GroupLabel>{previewCopy("Overview", "概览")}</Sidebar.GroupLabel>
						<Sidebar.GroupContent>
							<Sidebar.Menu>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton isActive>
										<IconPlaceholder
											lucide="LayoutDashboardIcon"
											tabler="IconLayoutDashboard"
											hugeicons="DashboardSquare01Icon"
											phosphor="SquaresFourIcon"
											remixicon="RiDashboardLine"
										/>
										{previewCopy("Dashboard", "仪表盘")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="ArrowLeftRightIcon"
											tabler="IconArrowsLeftRight"
											hugeicons="ArrowDataTransferHorizontalIcon"
											phosphor="ArrowsLeftRightIcon"
											remixicon="RiArrowLeftRightLine"
										/>
										{previewCopy("Transactions", "交易记录")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="TrendingUpIcon"
											tabler="IconTrendingUp"
											hugeicons="AnalyticsUpIcon"
											phosphor="TrendUpIcon"
											remixicon="RiLineChartLine"
										/>
										{previewCopy("Investments", "投资")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="Building2Icon"
											tabler="IconBuildingBank"
											hugeicons="BankIcon"
											phosphor="BankIcon"
											remixicon="RiBankLine"
										/>
										{previewCopy("Accounts", "账户")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="PieChartIcon"
											tabler="IconChartPie"
											hugeicons="PieChartIcon"
											phosphor="ChartPieIcon"
											remixicon="RiPieChartLine"
										/>
										{previewCopy("Spending", "支出")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
							</Sidebar.Menu>
						</Sidebar.GroupContent>
					</Sidebar.Group>
					<Sidebar.Separator class="w-auto!" />
					<Sidebar.Group class="pt-1">
						<Sidebar.GroupLabel>{previewCopy("Planning", "规划")}</Sidebar.GroupLabel>
						<Sidebar.GroupContent>
							<Sidebar.Menu>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="TargetIcon"
											tabler="IconTarget"
											hugeicons="Target02Icon"
											phosphor="TargetIcon"
											remixicon="RiFocus3Line"
										/>
										{previewCopy("Goals", "目标")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="WalletIcon"
											tabler="IconWallet"
											hugeicons="Wallet01Icon"
											phosphor="WalletIcon"
											remixicon="RiWalletLine"
										/>
										{previewCopy("Budget", "预算")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="FileBarChartIcon"
											tabler="IconReportAnalytics"
											hugeicons="ChartBarLineIcon"
											phosphor="ChartBarIcon"
											remixicon="RiBarChartLine"
										/>
										{previewCopy("Reports", "报告")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="FileTextIcon"
											tabler="IconFileText"
											hugeicons="File02Icon"
											phosphor="FileTextIcon"
											remixicon="RiFileTextLine"
										/>
										{previewCopy("Documents", "文档")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
							</Sidebar.Menu>
						</Sidebar.GroupContent>
					</Sidebar.Group>
				</Sidebar.Content>
			</Sidebar.Root>
		</Sidebar.Provider>
	</Card.Root>
	<Card.Root class="overflow-hidden py-0">
		<Sidebar.Provider class="min-h-0">
			<Sidebar.Root collapsible="none" class="w-full bg-transparent">
				<Sidebar.Content class="gap-0">
					<Sidebar.Group class="pb-1">
						<Sidebar.GroupLabel>{previewCopy("Account", "账户")}</Sidebar.GroupLabel>
						<Sidebar.GroupContent>
							<Sidebar.Menu>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="UserIcon"
											tabler="IconUser"
											hugeicons="UserIcon"
											phosphor="UserIcon"
											remixicon="RiUserLine"
										/>
										{previewCopy("Profile", "个人资料")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton isActive>
										<IconPlaceholder
											lucide="CreditCardIcon"
											tabler="IconCreditCard"
											hugeicons="CreditCardIcon"
											phosphor="CreditCardIcon"
											remixicon="RiBankCardLine"
										/>
										{previewCopy("Billing", "账单")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="BellIcon"
											tabler="IconBell"
											hugeicons="Notification03Icon"
											phosphor="BellIcon"
											remixicon="RiBellLine"
										/>
										{previewCopy("Notifications", "通知")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="ShieldIcon"
											tabler="IconShield"
											hugeicons="ShieldIcon"
											phosphor="ShieldIcon"
											remixicon="RiShieldLine"
										/>
										{previewCopy("Security", "安全")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="PaintbrushIcon"
											tabler="IconPalette"
											hugeicons="PaintBoardIcon"
											phosphor="PaletteIcon"
											remixicon="RiPaletteLine"
										/>
										{previewCopy("Appearance", "外观")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
							</Sidebar.Menu>
						</Sidebar.GroupContent>
					</Sidebar.Group>
					<Sidebar.Separator class="w-auto!" />
					<Sidebar.Group class="pt-1">
						<Sidebar.GroupLabel>{previewCopy("Support", "支持")}</Sidebar.GroupLabel>
						<Sidebar.GroupContent>
							<Sidebar.Menu>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="CircleHelpIcon"
											tabler="IconHelp"
											hugeicons="HelpCircleIcon"
											phosphor="QuestionIcon"
											remixicon="RiQuestionLine"
										/>
										{previewCopy("Help Center", "帮助中心")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="MessageSquareIcon"
											tabler="IconMessage"
											hugeicons="Message01Icon"
											phosphor="ChatIcon"
											remixicon="RiChat1Line"
										/>
										{previewCopy("Contact Us", "联系我们")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="BookOpenIcon"
											tabler="IconBook"
											hugeicons="BookOpen02Icon"
											phosphor="BookOpenIcon"
											remixicon="RiBookOpenLine"
										/>
										{previewCopy("Documentation", "文档")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
								<Sidebar.MenuItem>
									<Sidebar.MenuButton>
										<IconPlaceholder
											lucide="ActivityIcon"
											tabler="IconActivity"
											hugeicons="ActivityIcon"
											phosphor="PulseIcon"
											remixicon="RiPulseLine"
										/>
										{previewCopy("Status", "状态")}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
							</Sidebar.Menu>
						</Sidebar.GroupContent>
					</Sidebar.Group>
				</Sidebar.Content>
			</Sidebar.Root>
		</Sidebar.Provider>
	</Card.Root>
</div>
