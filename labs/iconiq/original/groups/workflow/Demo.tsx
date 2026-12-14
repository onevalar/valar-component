import { Clock, Folder, Rocket, Shield, UserMinus, UserPlus, Users } from "lucide-react";
import { useMemo, useRef } from "react";
import { demo, disabled, empty, log } from "../../../fixture";
import {
	CHECKLIST_STEPS,
	createFeedbackSubmit,
	createRetryableUploader,
	createSeedFiles,
	FEEDBACK_LABEL,
	FEEDBACK_PLACEHOLDER,
	getBentoConfig,
	getInitialCompletedIds,
	INITIAL_MEMBERS,
	INITIAL_PENDING,
	scenario,
	TEAM_ROLES,
} from "../../../groups/workflow/data";
import { BentoBuilder } from "../../registry/bento-builder";
import { FeedbackForm } from "../../registry/feedback";
import { FileUpload } from "../../registry/file-upload";
import {
	SetupChecklist,
	SetupChecklistAction,
	SetupChecklistCard,
	SetupChecklistDescription,
	SetupChecklistHeader,
	SetupChecklistItem,
	SetupChecklistList,
	SetupChecklistProgress,
	SetupChecklistTitle,
} from "../../registry/setup-checklist";
import {
	TeamInvitation,
	TeamInvitationCard,
	TeamInvitationDescription,
	TeamInvitationHeader,
	TeamInvitationInviteField,
	TeamInvitationMemberList,
	TeamInvitationPanel,
	TeamInvitationPanels,
	TeamInvitationPendingList,
	TeamInvitationRoleGroups,
	TeamInvitationTab,
	TeamInvitationTabs,
	TeamInvitationTitle,
} from "../../registry/team-invitation";

function StepIcon({ kind }: { kind: "workspace" | "invite" | "deploy" }) {
	if (kind === "workspace") return <Folder />;
	if (kind === "invite") return <Users />;
	return <Rocket />;
}

export default function WorkflowOriginalDemo() {
	const feedbackSubmit = useMemo(() => createFeedbackSubmit(scenario === "error", log), []);
	const seedFiles = useMemo(() => createSeedFiles(scenario), []);
	const retryUploader = useMemo(
		() => (scenario === "error" ? createRetryableUploader(log) : undefined),
		[],
	);
	const bentoInitialized = useRef(false);

	if (demo === "feedback") {
		return (
			<FeedbackForm
				label={FEEDBACK_LABEL}
				placeholder={FEEDBACK_PLACEHOLDER}
				onSubmit={feedbackSubmit}
			/>
		);
	}

	if (demo === "team-invitation") {
		return (
			<div style={{ width: "100%", maxWidth: 420 }}>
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
				>
					<TeamInvitationCard>
						<TeamInvitationHeader icon={<Users />}>
							<TeamInvitationTitle>团队成员</TeamInvitationTitle>
							<TeamInvitationDescription>邀请协作者并管理角色权限</TeamInvitationDescription>
						</TeamInvitationHeader>
						<TeamInvitationTabs>
							<TeamInvitationTab value="invite" icon={<UserPlus />}>
								邀请
							</TeamInvitationTab>
							<TeamInvitationTab value="roles" icon={<Shield />}>
								角色
							</TeamInvitationTab>
							<TeamInvitationTab value="pending" icon={<Clock />}>
								待处理
							</TeamInvitationTab>
							<TeamInvitationTab value="remove" icon={<UserMinus />}>
								移除
							</TeamInvitationTab>
						</TeamInvitationTabs>
						<TeamInvitationPanels>
							<TeamInvitationPanel value="invite">
								<TeamInvitationInviteField
									label="通过邮箱邀请"
									placeholder="name@valar.dev"
									buttonLabel="邀请"
								/>
								<TeamInvitationMemberList
									label="当前成员"
									action="role"
									emptyMessage="暂无团队成员"
								/>
							</TeamInvitationPanel>
							<TeamInvitationPanel value="roles">
								<TeamInvitationRoleGroups emptyMessage="该角色暂无成员" />
							</TeamInvitationPanel>
							<TeamInvitationPanel value="pending">
								<TeamInvitationPendingList
									label="待接受邀请"
									emptyMessage="暂无待处理邀请"
								/>
							</TeamInvitationPanel>
							<TeamInvitationPanel value="remove">
								<TeamInvitationMemberList
									label="管理成员"
									action="remove"
									emptyMessage="暂无可移除成员"
								/>
							</TeamInvitationPanel>
						</TeamInvitationPanels>
					</TeamInvitationCard>
				</TeamInvitation>
			</div>
		);
	}

	if (demo === "setup-checklist") {
		return (
			<div style={{ width: "100%", maxWidth: 420 }}>
				<SetupChecklist
					defaultCompletedIds={getInitialCompletedIds(scenario)}
					onItemToggle={(id, done) => log("toggle", `${id}:${done ? "完成" : "未完成"}`)}
					onCompletedChange={(ids) => log("completed", ids.length)}
				>
					<SetupChecklistCard>
						<SetupChecklistHeader>
							<SetupChecklistTitle>快速初始化</SetupChecklistTitle>
							<SetupChecklistDescription>按步骤完成工作区基础配置</SetupChecklistDescription>
						</SetupChecklistHeader>
						<SetupChecklistList>
							{CHECKLIST_STEPS.map((step) => (
								<SetupChecklistItem
									key={step.id}
									id={step.id}
									title={step.title}
									description={step.description}
									icon={<StepIcon kind={step.icon} />}
								/>
							))}
						</SetupChecklistList>
						<SetupChecklistAction>
							<button
								type="button"
								className="rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium text-background"
								onClick={() => log("action", "continue")}
							>
								继续配置
							</button>
						</SetupChecklistAction>
					</SetupChecklistCard>
					<SetupChecklistProgress>完成进度</SetupChecklistProgress>
				</SetupChecklist>
			</div>
		);
	}

	if (demo === "file-upload") {
		return (
			<div style={{ width: "100%", maxWidth: 420 }}>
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
			</div>
		);
	}

	const cfg = getBentoConfig(scenario);
	return (
		<div style={{ width: "100%" }}>
			<BentoBuilder
				cols={cfg.cols}
				rowHeight={cfg.rowHeight}
				gap={cfg.gap}
				cornerRadius={cfg.cornerRadius}
				className="p-0 sm:p-0"
				onLayoutChange={(code) => {
					if (!bentoInitialized.current) {
						bentoInitialized.current = true;
						return;
					}
					const count = (code.match(/hue:/g) || []).length;
					log("layout", `${count} tiles`);
				}}
			/>
		</div>
	);
}
