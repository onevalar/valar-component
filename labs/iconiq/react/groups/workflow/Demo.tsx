import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentGroup,
	AttachmentMedia,
	AttachmentTitle,
} from "@valar/react-ui/attachment";
import { Button } from "@valar/react-ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@valar/react-ui/card";
import { Checkbox } from "@valar/react-ui/checkbox";
import { Input } from "@valar/react-ui/input";
import { NativeSelect, NativeSelectOption } from "@valar/react-ui/native-select";
import { Popover, PopoverContent, PopoverTrigger } from "@valar/react-ui/popover";
import { Progress } from "@valar/react-ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/react-ui/tabs";
import { Textarea } from "@valar/react-ui/textarea";
import { useMemo, useState } from "react";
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
import { BentoBuilder } from "./BentoBuilder";
import { FeedbackForm } from "./FeedbackForm";
import { FileUpload } from "./FileUpload";
import { SetupChecklist } from "./SetupChecklist";
import { TeamInvitation } from "./TeamInvitation";

function FeedbackRef() {
	const [text, setText] = useState("");
	const [open, setOpen] = useState(false);
	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button variant="outline" size="sm">
					反馈
				</Button>
			</PopoverTrigger>
			<PopoverContent style={{ width: 240 }}>
				<div className="wf-ref-stack">
					<Textarea
						aria-label="反馈内容"
						placeholder={FEEDBACK_PLACEHOLDER}
						value={text}
						onChange={(e) => setText(e.target.value)}
					/>
					<Button
						size="xs"
						disabled={!text.trim()}
						onClick={() => {
							log("submit", text.trim());
							setText("");
							setOpen(false);
						}}
					>
						发送
					</Button>
				</div>
			</PopoverContent>
		</Popover>
	);
}

function TeamRef() {
	const [members, setMembers] = useState(empty ? [] : INITIAL_MEMBERS);
	const [email, setEmail] = useState("");
	return (
		<Card size="sm" style={{ width: "100%" }}>
			<CardHeader>
				<CardTitle>团队成员</CardTitle>
				<CardDescription>现有 Card + Tabs 组合</CardDescription>
			</CardHeader>
			<CardContent>
				<Tabs defaultValue="invite">
					<TabsList>
						<TabsTrigger value="invite">邀请</TabsTrigger>
						<TabsTrigger value="pending">待处理</TabsTrigger>
					</TabsList>
					<TabsContent value="invite">
						<div className="wf-ref-stack" style={{ marginTop: 8 }}>
							<div className="wf-invite-row">
								<Input
									aria-label="邀请邮箱"
									placeholder="name@valar.dev"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
								/>
								<Button
									size="sm"
									onClick={() => {
										if (!email.trim()) return;
										log("invite", email.trim());
										setEmail("");
									}}
								>
									邀请
								</Button>
							</div>
							{members.map((m) => (
								<div key={m.id} className="wf-ref-row">
									<span className="wf-member-name">{m.name}</span>
									<NativeSelect
										aria-label={`${m.name} 角色`}
										value={m.role}
										onChange={(e) => {
											const next = e.target.value;
											setMembers((cur) =>
												cur.map((x) => (x.id === m.id ? { ...x, role: next } : x)),
											);
											log("role", `${m.id}:${next}`);
										}}
									>
										{TEAM_ROLES.map((r) => (
											<NativeSelectOption key={r} value={r}>
												{r}
											</NativeSelectOption>
										))}
									</NativeSelect>
								</div>
							))}
						</div>
					</TabsContent>
					<TabsContent value="pending">
						<p className="wf-desc" style={{ marginTop: 8 }}>
							{empty ? "暂无待处理邀请" : INITIAL_PENDING.map((p) => p.email).join("、")}
						</p>
					</TabsContent>
				</Tabs>
			</CardContent>
		</Card>
	);
}

function ChecklistRef() {
	const [done, setDone] = useState<string[]>(() => getInitialCompletedIds(scenario));
	const pct = Math.round((done.length / CHECKLIST_STEPS.length) * 100);
	return (
		<Card size="sm" style={{ width: "100%" }}>
			<CardHeader>
				<CardTitle>快速初始化</CardTitle>
				<CardDescription>完成进度 {pct}%</CardDescription>
			</CardHeader>
			<CardContent>
				<div className="wf-ref-stack">
					<Progress value={pct} aria-label="完成进度" />
					{CHECKLIST_STEPS.map((s) => {
						const checked = done.includes(s.id);
						return (
							<label key={s.id} className="wf-ref-row" style={{ justifyContent: "flex-start" }}>
								<Checkbox
									checked={checked}
									onCheckedChange={(v) => {
										const next = v ? [...done, s.id] : done.filter((x) => x !== s.id);
										setDone(next);
										log("toggle", `${s.id}:${v ? "完成" : "未完成"}`);
									}}
								/>
								<span className="wf-member-name">{s.title}</span>
							</label>
						);
					})}
				</div>
			</CardContent>
		</Card>
	);
}

function FileUploadRef() {
	const [files, setFiles] = useState<File[]>(() => createSeedFiles(scenario));
	return (
		<div className="wf-ref-stack">
			{files.length > 0 ? (
				<AttachmentGroup style={{ flexWrap: "wrap" }}>
					{files.map((f) => (
						<Attachment key={f.name} state={scenario === "error" ? "error" : "done"} size="sm">
							<AttachmentMedia>DOC</AttachmentMedia>
							<AttachmentContent>
								<AttachmentTitle>{f.name}</AttachmentTitle>
								<AttachmentDescription>{formatBytes(f.size)}</AttachmentDescription>
							</AttachmentContent>
							<AttachmentActions>
								<AttachmentAction
									aria-label={`Remove ${f.name}`}
									disabled={disabled}
									onClick={() => {
										setFiles((cur) => cur.filter((x) => x.name !== f.name));
										log("remove", f.name);
									}}
								>
									×
								</AttachmentAction>
							</AttachmentActions>
						</Attachment>
					))}
				</AttachmentGroup>
			) : (
				<p className="wf-empty-row">暂无附件</p>
			)}
		</div>
	);
}

function BentoRef() {
	const tiles = useMemo(() => buildDefaultBentoTiles(2).slice(0, 4), []);
	return (
		<div className="wf-ref-grid">
			{tiles.map((t) => (
				<Card key={t.id} size="sm">
					<CardHeader>
						<CardTitle>{t.label}</CardTitle>
						<CardDescription>
							{t.w} × {t.h}
						</CardDescription>
					</CardHeader>
				</Card>
			))}
		</div>
	);
}

export default function WorkflowReactDemo() {
	const feedbackSubmit = useMemo(() => createFeedbackSubmit(scenario === "error", log), []);
	const seedFiles = useMemo(() => createSeedFiles(scenario), []);
	const retryUploader = useMemo(
		() => (scenario === "error" ? createRetryableUploader(log) : undefined),
		[],
	);

	if (demo === "feedback") {
		return reference ? (
			<FeedbackRef />
		) : (
			<FeedbackForm
				label={FEEDBACK_LABEL}
				placeholder={FEEDBACK_PLACEHOLDER}
				onSubmit={feedbackSubmit}
			/>
		);
	}

	if (demo === "team-invitation") {
		return reference ? (
			<TeamRef />
		) : (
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
		);
	}

	if (demo === "setup-checklist") {
		return reference ? (
			<ChecklistRef />
		) : (
			<SetupChecklist
				title="快速初始化"
				description="按步骤完成工作区基础配置"
				steps={CHECKLIST_STEPS}
				defaultCompletedIds={getInitialCompletedIds(scenario)}
				onItemToggle={(id, done) => log("toggle", `${id}:${done ? "完成" : "未完成"}`)}
				onCompletedChange={(ids) => log("completed", ids.length)}
				onAction={() => log("action", "continue")}
			/>
		);
	}

	if (demo === "file-upload") {
		return reference ? (
			<FileUploadRef />
		) : (
			<FileUpload
				defaultValue={seedFiles}
				disabled={disabled}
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
		);
	}

	const cfg = getBentoConfig(scenario);
	return reference ? (
		<BentoRef />
	) : (
		<BentoBuilder
			cols={cfg.cols}
			rowHeight={cfg.rowHeight}
			gap={cfg.gap}
			cornerRadius={cfg.cornerRadius}
			onLayoutChange={(code) => {
				const count = (code.match(/hue:/g) || []).length;
				log("layout", `${count} tiles`);
			}}
		/>
	);
}
