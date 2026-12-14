<script lang="ts">
	import {
		Attachment,
		AttachmentAction,
		AttachmentActions,
		AttachmentContent,
		AttachmentDescription,
		AttachmentGroup,
		AttachmentMedia,
		AttachmentTitle,
	} from "@valar/svelte-ui/attachment";
	import { Button } from "@valar/svelte-ui/button";
	import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@valar/svelte-ui/card";
	import { Checkbox } from "@valar/svelte-ui/checkbox";
	import { Input } from "@valar/svelte-ui/input";
	import { NativeSelect, NativeSelectOption } from "@valar/svelte-ui/native-select";
	import { Popover, PopoverContent, PopoverTrigger } from "@valar/svelte-ui/popover";
	import { Progress } from "@valar/svelte-ui/progress";
	import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/svelte-ui/tabs";
	import { Textarea } from "@valar/svelte-ui/textarea";
	import { demo, disabled, empty, log, reference } from "../../../fixture";
	import {
		buildDefaultBentoTiles,
		CHECKLIST_STEPS,
		createFeedbackSubmit,
		createRetryableUploader,
		createSeedFiles,
		FEEDBACK_LABEL,
		FEEDBACK_PLACEHOLDER,
		formatBytes,
		getBentoConfig,
		getInitialCompletedIds,
		INITIAL_MEMBERS,
		INITIAL_PENDING,
		scenario,
		TEAM_ROLES,
	} from "../../../groups/workflow/data";
	import "../../../groups/workflow/workflow.css";
	import BentoBuilder from "./BentoBuilder.svelte";
	import FeedbackForm from "./FeedbackForm.svelte";
	import FileUpload from "./FileUpload.svelte";
	import SetupChecklist from "./SetupChecklist.svelte";
	import TeamInvitation from "./TeamInvitation.svelte";

	const feedbackSubmit = createFeedbackSubmit(scenario === "error", log);
	const seedFiles = createSeedFiles(scenario);
	const retryUploader = scenario === "error" ? createRetryableUploader(log) : undefined;
	const bentoCfg = getBentoConfig(scenario);

	// Reference states
	let refFbOpen = $state(false);
	let refFbText = $state("");
	let refMembers = $state(empty ? [] : INITIAL_MEMBERS.map((m) => ({ ...m })));
	let refEmail = $state("");
	let refTab = $state("invite");
	let refDone = $state<string[]>(getInitialCompletedIds(scenario));
	const refPct = $derived(Math.round((refDone.length / CHECKLIST_STEPS.length) * 100));
	let refFiles = $state<File[]>(createSeedFiles(scenario));
	const refBento = buildDefaultBentoTiles(2).slice(0, 4);

	function sendRefFeedback() {
		if (!refFbText.trim()) return;
		log("submit", refFbText.trim());
		refFbText = "";
		refFbOpen = false;
	}

	function sendRefInvite() {
		if (!refEmail.trim()) return;
		log("invite", refEmail.trim());
		refEmail = "";
	}

	function removeRefFile(name: string) {
		refFiles = refFiles.filter((f) => f.name !== name);
		log("remove", name);
	}
</script>

{#if demo === "feedback"}
	{#if reference}
		<Popover bind:open={refFbOpen}>
			<PopoverTrigger>
				{#snippet child({ props })}
					<Button {...props} variant="outline" size="sm">反馈</Button>
				{/snippet}
			</PopoverTrigger>
			<PopoverContent style="width: 240px">
				<div class="wf-ref-stack">
					<Textarea
						bind:value={refFbText}
						aria-label="反馈内容"
						placeholder={FEEDBACK_PLACEHOLDER}
					/>
					<Button size="xs" disabled={!refFbText.trim()} onclick={sendRefFeedback}>发送</Button>
				</div>
			</PopoverContent>
		</Popover>
	{:else}
		<FeedbackForm
			label={FEEDBACK_LABEL}
			placeholder={FEEDBACK_PLACEHOLDER}
			onSubmit={feedbackSubmit}
		/>
	{/if}
{:else if demo === "team-invitation"}
	{#if reference}
		<Card size="sm" style="width: 100%">
			<CardHeader>
				<CardTitle>团队成员</CardTitle>
				<CardDescription>现有 Card + Tabs 组合</CardDescription>
			</CardHeader>
			<CardContent>
				<Tabs bind:value={refTab}>
					<TabsList>
						<TabsTrigger value="invite">邀请</TabsTrigger>
						<TabsTrigger value="pending">待处理</TabsTrigger>
					</TabsList>
					<TabsContent value="invite">
						<div class="wf-ref-stack" style="margin-top: 8px">
							<div class="wf-invite-row">
								<Input bind:value={refEmail} aria-label="邀请邮箱" placeholder="name@valar.dev" />
								<Button size="sm" onclick={sendRefInvite}>邀请</Button>
							</div>
							{#each refMembers as m (m.id)}
								<div class="wf-ref-row">
									<span class="wf-member-name">{m.name}</span>
									<NativeSelect
										aria-label={`${m.name} 角色`}
										value={m.role}
										onchange={(e) => {
											const next = e.currentTarget.value;
											refMembers = refMembers.map((x) => (x.id === m.id ? { ...x, role: next } : x));
											log("role", `${m.id}:${next}`);
										}}
									>
										{#each TEAM_ROLES as r (r)}
											<NativeSelectOption value={r}>{r}</NativeSelectOption>
										{/each}
									</NativeSelect>
								</div>
							{/each}
						</div>
					</TabsContent>
					<TabsContent value="pending">
						<p class="wf-desc" style="margin-top: 8px">
							{empty ? "暂无待处理邀请" : INITIAL_PENDING.map((p) => p.email).join("、")}
						</p>
					</TabsContent>
				</Tabs>
			</CardContent>
		</Card>
	{:else}
		<TeamInvitation
			defaultVariant="invite"
			members={empty ? [] : INITIAL_MEMBERS}
			pendingInvites={empty ? [] : INITIAL_PENDING}
			roles={TEAM_ROLES}
			onVariantChange={(v) => log("tab", v)}
			onInvite={(email) => log("invite", email)}
			onRoleChange={(id, role) => log("role", `${id}:${role}`)}
			onRemove={(id) => log("remove", id)}
			onResend={(id) => log("resend", id)}
			onCancelInvite={(id) => log("cancel-invite", id)}
			onClose={() => log("close")}
		/>
	{/if}
{:else if demo === "setup-checklist"}
	{#if reference}
		<Card size="sm" style="width: 100%">
			<CardHeader>
				<CardTitle>快速初始化</CardTitle>
				<CardDescription>完成进度 {refPct}%</CardDescription>
			</CardHeader>
			<CardContent>
				<div class="wf-ref-stack">
					<Progress value={refPct} aria-label="完成进度" />
					{#each CHECKLIST_STEPS as s (s.id)}
						<label class="wf-ref-row" style="justify-content: flex-start">
							<Checkbox
								checked={refDone.includes(s.id)}
								onCheckedChange={(v) => {
									const isChecked = v === true;
									refDone = isChecked
										? [...refDone, s.id]
										: refDone.filter((x) => x !== s.id);
									log("toggle", `${s.id}:${isChecked ? "完成" : "未完成"}`);
								}}
							/>
							<span class="wf-member-name">{s.title}</span>
						</label>
					{/each}
				</div>
			</CardContent>
		</Card>
	{:else}
		<SetupChecklist
			title="快速初始化"
			description="按步骤完成工作区基础配置"
			steps={CHECKLIST_STEPS}
			defaultCompletedIds={getInitialCompletedIds(scenario)}
			onItemToggle={(id, done) => log("toggle", `${id}:${done ? "完成" : "未完成"}`)}
			onCompletedChange={(ids) => log("completed", ids.length)}
			onAction={() => log("action", "continue")}
		/>
	{/if}
{:else if demo === "file-upload"}
	{#if reference}
		<div class="wf-ref-stack">
			{#if refFiles.length > 0}
				<AttachmentGroup style="flex-wrap: wrap">
					{#each refFiles as f (f.name)}
						<Attachment state={scenario === "error" ? "error" : "done"} size="sm">
							<AttachmentMedia>DOC</AttachmentMedia>
							<AttachmentContent>
								<AttachmentTitle>{f.name}</AttachmentTitle>
								<AttachmentDescription>{formatBytes(f.size)}</AttachmentDescription>
							</AttachmentContent>
							<AttachmentActions>
								<AttachmentAction
									aria-label={`Remove ${f.name}`}
									{disabled}
									onclick={() => removeRefFile(f.name)}
								>
									×
								</AttachmentAction>
							</AttachmentActions>
						</Attachment>
					{/each}
				</AttachmentGroup>
			{:else}
				<p class="wf-empty-row">暂无附件</p>
			{/if}
		</div>
	{:else}
		<FileUpload
			defaultValue={seedFiles}
			{disabled}
			maxFiles={4}
			maxSize={2 * 1024 * 1024}
			preventDuplicates
			onUpload={retryUploader}
			simulateUpload={!retryUploader}
			onFilesChange={(files) => log("files", files.length)}
			onFileRemove={(file) => log("remove", file.name)}
			onReject={(_files, reason, message) => log("reject", `${reason}: ${message}`)}
			onUploadComplete={(files) => log("complete", files.length)}
		/>
	{/if}
{:else}
	{#if reference}
		<div class="wf-ref-grid">
			{#each refBento as t (t.id)}
				<Card size="sm">
					<CardHeader>
						<CardTitle>{t.label}</CardTitle>
						<CardDescription>{t.w} × {t.h}</CardDescription>
					</CardHeader>
				</Card>
			{/each}
		</div>
	{:else}
		<BentoBuilder
			cols={bentoCfg.cols}
			rowHeight={bentoCfg.rowHeight}
			gap={bentoCfg.gap}
			cornerRadius={bentoCfg.cornerRadius}
			onLayoutChange={(code) => {
				const count = (code.match(/hue:/g) || []).length;
				log("layout", `${count} tiles`);
			}}
		/>
	{/if}
{/if}
