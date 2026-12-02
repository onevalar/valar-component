<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { editorLabel } from "$lib/i18n/preview-labels.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import { Kbd } from "$lib/registry/ui/kbd/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const spokenLanguages = $derived([
		{ label: previewCopy("Auto", "自动识别"), value: "auto" },
		{ label: previewCopy("English", "英语"), value: "en" },
		{ label: previewCopy("Spanish", "西班牙语"), value: "es" },
		{ label: previewCopy("French", "法语"), value: "fr" },
		{ label: previewCopy("German", "德语"), value: "de" },
		{ label: previewCopy("Italian", "意大利语"), value: "it" },
		{ label: previewCopy("Portuguese", "葡萄牙语"), value: "pt" },
		{ label: previewCopy("Russian", "俄语"), value: "ru" },
		{ label: previewCopy("Chinese", "中文"), value: "zh" },
		{ label: previewCopy("Japanese", "日语"), value: "ja" },
		{ label: previewCopy("Korean", "韩语"), value: "ko" },
		{ label: previewCopy("Arabic", "阿拉伯语"), value: "ar" },
		{ label: previewCopy("Hindi", "印地语"), value: "hi" },
		{ label: previewCopy("Bengali", "孟加拉语"), value: "bn" },
		{ label: previewCopy("Telugu", "泰卢固语"), value: "te" },
		{ label: previewCopy("Marathi", "马拉地语"), value: "mr" },
		{ label: previewCopy("Kannada", "卡纳达语"), value: "kn" },
		{ label: previewCopy("Malayalam", "马拉雅拉姆语"), value: "ml" },
	]);

	const voices = [
		{ label: "Samantha", value: "samantha" },
		{ label: "Alex", value: "alex" },
		{ label: "Fred", value: "fred" },
		{ label: "Victoria", value: "victoria" },
		{ label: "Tom", value: "tom" },
		{ label: "Karen", value: "karen" },
		{ label: "Sam", value: "sam" },
		{ label: "Daniel", value: "daniel" },
	];

	const themes = $derived([
		{ label: previewCopy("Light", "浅色"), value: "light" },
		{ label: previewCopy("Dark", "深色"), value: "dark" },
		{ label: previewCopy("System", "跟随系统"), value: "system" },
	]);

	const accents = $derived([
		{ label: editorLabel("Default"), value: "default" },
		{ label: editorLabel("Red"), value: "red" },
		{ label: editorLabel("Blue"), value: "blue" },
		{ label: editorLabel("Green"), value: "green" },
		{ label: editorLabel("Purple"), value: "purple" },
		{ label: editorLabel("Pink"), value: "pink" },
	]);

	let tab = $state("general");
	let theme = $state("system");
	let accentColor = $state("default");
	let spokenLanguage = $state("en");
	let voice = $state("samantha");

	const themeLabel = $derived(themes.find((t) => t.value === theme)?.label ?? themes[2].label);
	const accentLabel = $derived(
		accents.find((a) => a.value === accentColor)?.label ?? accents[0].label
	);
	const spokenLanguageLabel = $derived(
		spokenLanguages.find((l) => l.value === spokenLanguage)?.label ?? spokenLanguages[1].label
	);
	const voiceLabel = $derived(voices.find((v) => v.value === voice)?.label ?? "Samantha");
</script>

<Example title="Chat Settings" class="items-center justify-center">
	<Dialog.Root>
		<Dialog.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" {...props}>{previewCopy("Chat Settings", "聊天设置")}</Button>
			{/snippet}
		</Dialog.Trigger>
		<Dialog.Content closeLabel={previewCopy("Close", "关闭")} class="min-w-md">
			<Dialog.Header>
				<Dialog.Title>{previewCopy("Chat Settings", "聊天设置")}</Dialog.Title>
				<Dialog.Description>
					{previewCopy(
						"Customize your chat settings: theme, accent color, spoken language, voice, personality, and custom instructions.",
						"自定义聊天的主题、强调色、口语语言、语音、个性以及指令。"
					)}
				</Dialog.Description>
			</Dialog.Header>
			<div class="flex flex-col gap-4">
				<NativeSelect.Root
					aria-label={previewCopy("Settings category", "设置类别")}
					bind:value={tab}
					class="w-full md:hidden"
				>
					<NativeSelect.Option value="general">{previewCopy("General", "常规")}</NativeSelect.Option
					>
					<NativeSelect.Option value="notifications"
						>{previewCopy("Notifications", "通知")}</NativeSelect.Option
					>
					<NativeSelect.Option value="personalization"
						>{previewCopy("Personalization", "个性化")}</NativeSelect.Option
					>
					<NativeSelect.Option value="security"
						>{previewCopy("Security", "安全")}</NativeSelect.Option
					>
				</NativeSelect.Root>
				<Tabs.Root bind:value={tab}>
					<Tabs.List class="hidden w-full md:flex">
						<Tabs.Trigger value="general">{previewCopy("General", "常规")}</Tabs.Trigger>
						<Tabs.Trigger value="notifications">{previewCopy("Notifications", "通知")}</Tabs.Trigger
						>
						<Tabs.Trigger value="personalization"
							>{previewCopy("Personalization", "个性化")}</Tabs.Trigger
						>
						<Tabs.Trigger value="security">{previewCopy("Security", "安全")}</Tabs.Trigger>
					</Tabs.List>
					<div
						class="border **:data-[slot=select-trigger]:min-w-[125px] style-valar:min-h-[460px] style-valar:rounded-lg style-valar:p-4"
					>
						<Tabs.Content value="general">
							<Field.Set>
								<Field.Group>
									<Field.Field orientation="horizontal">
										<Field.Label for="theme">{previewCopy("Theme", "主题")}</Field.Label>
										<Select.Root type="single" bind:value={theme}>
											<Select.Trigger id="theme">
												{themeLabel}
											</Select.Trigger>
											<Select.Content align="end">
												<Select.Group>
													{#each themes as themeItem (themeItem.value)}
														<Select.Item value={themeItem.value} label={themeItem.label}>
															{themeItem.label}
														</Select.Item>
													{/each}
												</Select.Group>
											</Select.Content>
										</Select.Root>
									</Field.Field>
									<Field.Separator />
									<Field.Field orientation="horizontal">
										<Field.Label for="accent-color"
											>{previewCopy("Accent Color", "强调色")}</Field.Label
										>
										<Select.Root type="single" bind:value={accentColor}>
											<Select.Trigger id="accent-color">
												{accentLabel}
											</Select.Trigger>
											<Select.Content align="end">
												<Select.Group>
													{#each accents as accent (accent.value)}
														<Select.Item value={accent.value} label={accent.label}>
															{accent.label}
														</Select.Item>
													{/each}
												</Select.Group>
											</Select.Content>
										</Select.Root>
									</Field.Field>
									<Field.Separator />
									<Field.Field orientation="responsive">
										<Field.Content>
											<Field.Label for="spoken-language"
												>{previewCopy("Spoken Language", "口语语言")}</Field.Label
											>
											<Field.Description>
												{previewCopy(
													"For best results, select the language you mainly speak. If it's not listed, it may still be supported via auto-detection.",
													"请选择你最常说的语言以获得更好的效果。如果列表中没有，也可以尝试自动识别。"
												)}
											</Field.Description>
										</Field.Content>
										<Select.Root type="single" bind:value={spokenLanguage}>
											<Select.Trigger id="spoken-language">
												{spokenLanguageLabel}
											</Select.Trigger>
											<Select.Content align="end">
												<Select.Group>
													{#each spokenLanguages as language (language.value)}
														<Select.Item value={language.value} label={language.label}>
															{language.label}
														</Select.Item>
													{/each}
												</Select.Group>
											</Select.Content>
										</Select.Root>
									</Field.Field>
									<Field.Separator />
									<Field.Field orientation="horizontal">
										<Field.Label for="voice">{previewCopy("Voice", "语音")}</Field.Label>
										<Select.Root type="single" bind:value={voice}>
											<Select.Trigger id="voice">
												{voiceLabel}
											</Select.Trigger>
											<Select.Content align="end">
												<Select.Group>
													{#each voices as voiceItem (voiceItem.value)}
														<Select.Item value={voiceItem.value} label={voiceItem.label}>
															{voiceItem.label}
														</Select.Item>
													{/each}
												</Select.Group>
											</Select.Content>
										</Select.Root>
									</Field.Field>
								</Field.Group>
							</Field.Set>
						</Tabs.Content>
						<Tabs.Content value="notifications">
							<Field.Group>
								<Field.Set>
									<Field.Label>{previewCopy("Responses", "回复")}</Field.Label>
									<Field.Description>
										{previewCopy(
											"Get notified when ChatGPT responds to requests that take time, like research or image generation.",
											"当 ChatGPT 完成研究、图片生成等耗时请求时通知你。"
										)}
									</Field.Description>
									<Field.Group data-slot="checkbox-group">
										<Field.Field orientation="horizontal">
											<Checkbox id="push" checked disabled />
											<Field.Label for="push" class="font-normal"
												>{previewCopy("Push notifications", "推送通知")}</Field.Label
											>
										</Field.Field>
									</Field.Group>
								</Field.Set>
								<Field.Separator />
								<Field.Set>
									<Field.Label>{previewCopy("Tasks", "任务")}</Field.Label>
									<Field.Description>
										{previewCopy(
											"Get notified when tasks you've created have updates.",
											"你创建的任务有更新时通知你。"
										)} <a href="#/">{previewCopy("Manage tasks", "管理任务")}</a>
									</Field.Description>
									<Field.Group data-slot="checkbox-group">
										<Field.Field orientation="horizontal">
											<Checkbox id="push-tasks" />
											<Field.Label for="push-tasks" class="font-normal">
												{previewCopy("Push notifications", "推送通知")}
											</Field.Label>
										</Field.Field>
										<Field.Field orientation="horizontal">
											<Checkbox id="email-tasks" />
											<Field.Label for="email-tasks" class="font-normal">
												{previewCopy("Email notifications", "邮件通知")}
											</Field.Label>
										</Field.Field>
									</Field.Group>
								</Field.Set>
							</Field.Group>
						</Tabs.Content>
						<Tabs.Content value="personalization">
							<Field.Group>
								<Field.Field orientation="responsive">
									<Field.Label for="nickname">{previewCopy("Nickname", "昵称")}</Field.Label>
									<InputGroup.Root>
										<InputGroup.Input
											id="nickname"
											placeholder="Broski"
											class="@md/field-group:max-w-[200px]"
										/>
										<InputGroup.Addon align="inline-end">
											<Tooltip.Root>
												<Tooltip.Trigger>
													{#snippet child({ props })}
														<InputGroup.Button
															aria-label={previewCopy("About your nickname", "关于昵称")}
															size="icon-xs"
															{...props}
														>
															<IconPlaceholder
																lucide="InfoIcon"
																tabler="IconInfoCircle"
																hugeicons="AlertCircleIcon"
																phosphor="InfoIcon"
																remixicon="RiInformationLine"
															/>
														</InputGroup.Button>
													{/snippet}
												</Tooltip.Trigger>
												<Tooltip.Content class="flex items-center gap-2">
													{previewCopy(
														"Used to identify you in the chat.",
														"用于在聊天中识别你的身份。"
													)}
													<Kbd>N</Kbd>
												</Tooltip.Content>
											</Tooltip.Root>
										</InputGroup.Addon>
									</InputGroup.Root>
								</Field.Field>
								<Field.Separator />
								<Field.Field
									orientation="responsive"
									class="@md/field-group:flex-col @2xl/field-group:flex-row"
								>
									<Field.Content>
										<Field.Label for="about">{previewCopy("More about you", "关于你")}</Field.Label>
										<Field.Description>
											{previewCopy(
												"Tell us more about yourself. This will be used to help us personalize your experience.",
												"介绍一下自己，方便我们根据你的偏好调整聊天体验。"
											)}
										</Field.Description>
									</Field.Content>
									<Textarea
										id="about"
										placeholder={previewCopy("I'm a software engineer...", "我是一名软件工程师……")}
										class="min-h-[120px] @md/field-group:min-w-full @2xl/field-group:min-w-[300px]"
									/>
								</Field.Field>
								<Field.Separator />
								<Field.Label>
									<Field.Field orientation="horizontal">
										<Field.Content>
											<Field.Label for="customization"
												>{previewCopy("Enable customizations", "启用个性化设置")}</Field.Label
											>
											<Field.Description>
												{previewCopy(
													"Enable customizations to make ChatGPT more personalized.",
													"启用自定义选项，让 ChatGPT 更符合你的偏好。"
												)}
											</Field.Description>
										</Field.Content>
										<Switch id="customization" checked />
									</Field.Field>
								</Field.Label>
							</Field.Group>
						</Tabs.Content>
						<Tabs.Content value="security">
							<Field.Group>
								<Field.Field orientation="horizontal">
									<Field.Content>
										<Field.Label for="2fa"
											>{previewCopy("Multi-factor authentication", "多因素认证")}</Field.Label
										>
										<Field.Description>
											{previewCopy(
												"Enable multi-factor authentication to secure your account. If you do not have a two-factor authentication device, you can use a one-time code sent to your email.",
												"启用多因素认证以保护账户。如果没有双重认证设备，可使用发送到邮箱的一次性验证码。"
											)}
										</Field.Description>
									</Field.Content>
									<Switch id="2fa" />
								</Field.Field>
								<Field.Separator />
								<Field.Field orientation="horizontal">
									<Field.Content>
										<Field.Title>{previewCopy("Log out", "退出登录")}</Field.Title>
										<Field.Description
											>{previewCopy(
												"Log out of your account on this device.",
												"在此设备上退出你的账户。"
											)}</Field.Description
										>
									</Field.Content>
									<Button variant="outline" size="sm">{previewCopy("Log Out", "退出登录")}</Button>
								</Field.Field>
								<Field.Separator />
								<Field.Field orientation="horizontal">
									<Field.Content>
										<Field.Title
											>{previewCopy("Log out of all devices", "退出所有设备")}</Field.Title
										>
										<Field.Description>
											{previewCopy(
												"This will log you out of all devices, including the current session. It may take up to 30 minutes for the changes to take effect.",
												"这会退出所有设备上的账户，包括当前会话。更改最多可能需要 30 分钟才能生效。"
											)}
										</Field.Description>
									</Field.Content>
									<Button variant="outline" size="sm"
										>{previewCopy("Log Out All", "全部退出")}</Button
									>
								</Field.Field>
							</Field.Group>
						</Tabs.Content>
					</div>
				</Tabs.Root>
			</div>
		</Dialog.Content>
	</Dialog.Root>
</Example>
