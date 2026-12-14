<script setup lang="ts">
import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentGroup,
	AttachmentMedia,
	AttachmentTitle,
} from "@valar/vue-ui/attachment";
import { Button } from "@valar/vue-ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@valar/vue-ui/card";
import { Checkbox } from "@valar/vue-ui/checkbox";
import { Input } from "@valar/vue-ui/input";
import { NativeSelect, NativeSelectOption } from "@valar/vue-ui/native-select";
import { Popover, PopoverContent, PopoverTrigger } from "@valar/vue-ui/popover";
import { Progress } from "@valar/vue-ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/vue-ui/tabs";
import { Textarea } from "@valar/vue-ui/textarea";
import { computed, ref } from "vue";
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
import BentoBuilder from "./BentoBuilder.vue";
import FeedbackForm from "./FeedbackForm.vue";
import FileUpload from "./FileUpload.vue";
import SetupChecklist from "./SetupChecklist.vue";
import TeamInvitation from "./TeamInvitation.vue";

const feedbackSubmit = createFeedbackSubmit(scenario === "error", log);
const seedFiles = createSeedFiles(scenario);
const retryUploader = scenario === "error" ? createRetryableUploader(log) : undefined;
const bentoCfg = getBentoConfig(scenario);

// Reference states
const refFbOpen = ref(false);
const refFbText = ref("");
const refMembers = ref(empty ? [] : INITIAL_MEMBERS.map((m) => ({ ...m })));
const refEmail = ref("");
const refDone = ref<string[]>(getInitialCompletedIds(scenario));
const refPct = computed(() => Math.round((refDone.value.length / CHECKLIST_STEPS.length) * 100));
const refFiles = ref<File[]>(createSeedFiles(scenario));
const refBento = buildDefaultBentoTiles(2).slice(0, 4);

function sendRefFeedback() {
	if (!refFbText.value.trim()) return;
	log("submit", refFbText.value.trim());
	refFbText.value = "";
	refFbOpen.value = false;
}

function sendRefInvite() {
	if (!refEmail.value.trim()) return;
	log("invite", refEmail.value.trim());
	refEmail.value = "";
}

function updateRefRole(id: string, next: unknown) {
	const role = String(next ?? "");
	refMembers.value = refMembers.value.map((m) => (m.id === id ? { ...m, role } : m));
	log("role", `${id}:${role}`);
}

function toggleRefStep(id: string, checked: unknown) {
	const isChecked = checked === true;
	refDone.value = isChecked
		? [...refDone.value, id]
		: refDone.value.filter((x) => x !== id);
	log("toggle", `${id}:${isChecked ? "完成" : "未完成"}`);
}

function removeRefFile(name: string) {
	refFiles.value = refFiles.value.filter((f) => f.name !== name);
	log("remove", name);
}
</script>

<template>
	<template v-if="demo === 'feedback'">
		<Popover v-if="reference" v-model:open="refFbOpen">
			<PopoverTrigger as-child>
				<Button variant="outline" size="sm">反馈</Button>
			</PopoverTrigger>
			<PopoverContent style="width: 240px">
				<div class="wf-ref-stack">
					<Textarea
						v-model="refFbText"
						aria-label="反馈内容"
						:placeholder="FEEDBACK_PLACEHOLDER"
					/>
					<Button size="xs" :disabled="!refFbText.trim()" @click="sendRefFeedback">发送</Button>
				</div>
			</PopoverContent>
		</Popover>
		<FeedbackForm
			v-else
			:label="FEEDBACK_LABEL"
			:placeholder="FEEDBACK_PLACEHOLDER"
			:on-submit="feedbackSubmit"
		/>
	</template>

	<template v-else-if="demo === 'team-invitation'">
		<Card v-if="reference" size="sm" style="width: 100%">
			<CardHeader>
				<CardTitle>团队成员</CardTitle>
				<CardDescription>现有 Card + Tabs 组合</CardDescription>
			</CardHeader>
			<CardContent>
				<Tabs default-value="invite">
					<TabsList>
						<TabsTrigger value="invite">邀请</TabsTrigger>
						<TabsTrigger value="pending">待处理</TabsTrigger>
					</TabsList>
					<TabsContent value="invite">
						<div class="wf-ref-stack" style="margin-top: 8px">
							<div class="wf-invite-row">
								<Input v-model="refEmail" aria-label="邀请邮箱" placeholder="name@valar.dev" />
								<Button size="sm" @click="sendRefInvite">邀请</Button>
							</div>
							<div v-for="m in refMembers" :key="m.id" class="wf-ref-row">
								<span class="wf-member-name">{{ m.name }}</span>
								<NativeSelect
									:aria-label="`${m.name} 角色`"
									:model-value="m.role"
									@update:model-value="(v) => updateRefRole(m.id, v)"
								>
									<NativeSelectOption v-for="r in TEAM_ROLES" :key="r" :value="r">
										{{ r }}
									</NativeSelectOption>
								</NativeSelect>
							</div>
						</div>
					</TabsContent>
					<TabsContent value="pending">
						<p class="wf-desc" style="margin-top: 8px">
							{{ empty ? "暂无待处理邀请" : INITIAL_PENDING.map((p) => p.email).join("、") }}
						</p>
					</TabsContent>
				</Tabs>
			</CardContent>
		</Card>
		<TeamInvitation
			v-else
			default-variant="invite"
			:members="empty ? [] : INITIAL_MEMBERS"
			:pending-invites="empty ? [] : INITIAL_PENDING"
			:roles="TEAM_ROLES"
			:on-variant-change="(v) => log('tab', v)"
			:on-invite="(email) => log('invite', email)"
			:on-role-change="(id, role) => log('role', `${id}:${role}`)"
			:on-remove="(id) => log('remove', id)"
			:on-resend="(id) => log('resend', id)"
			:on-cancel-invite="(id) => log('cancel-invite', id)"
			:on-close="() => log('close')"
		/>
	</template>

	<template v-else-if="demo === 'setup-checklist'">
		<Card v-if="reference" size="sm" style="width: 100%">
			<CardHeader>
				<CardTitle>快速初始化</CardTitle>
				<CardDescription>完成进度 {{ refPct }}%</CardDescription>
			</CardHeader>
			<CardContent>
				<div class="wf-ref-stack">
					<Progress :model-value="refPct" aria-label="完成进度" />
					<label
						v-for="s in CHECKLIST_STEPS"
						:key="s.id"
						class="wf-ref-row"
						style="justify-content: flex-start"
					>
						<Checkbox
							:model-value="refDone.includes(s.id)"
							@update:model-value="(v) => toggleRefStep(s.id, v)"
						/>
						<span class="wf-member-name">{{ s.title }}</span>
					</label>
				</div>
			</CardContent>
		</Card>
		<SetupChecklist
			v-else
			title="快速初始化"
			description="按步骤完成工作区基础配置"
			:steps="CHECKLIST_STEPS"
			:default-completed-ids="getInitialCompletedIds(scenario)"
			:on-item-toggle="(id, done) => log('toggle', `${id}:${done ? '完成' : '未完成'}`)"
			:on-completed-change="(ids) => log('completed', ids.length)"
			:on-action="() => log('action', 'continue')"
		/>
	</template>

	<template v-else-if="demo === 'file-upload'">
		<div v-if="reference" class="wf-ref-stack">
			<AttachmentGroup v-if="refFiles.length > 0" style="flex-wrap: wrap">
				<Attachment
					v-for="f in refFiles"
					:key="f.name"
					:state="scenario === 'error' ? 'error' : 'done'"
					size="sm"
				>
					<AttachmentMedia>DOC</AttachmentMedia>
					<AttachmentContent>
						<AttachmentTitle>{{ f.name }}</AttachmentTitle>
						<AttachmentDescription>{{ formatBytes(f.size) }}</AttachmentDescription>
					</AttachmentContent>
					<AttachmentActions>
						<AttachmentAction
							:aria-label="`Remove ${f.name}`"
							:disabled="disabled"
							@click="removeRefFile(f.name)"
						>
							×
						</AttachmentAction>
					</AttachmentActions>
				</Attachment>
			</AttachmentGroup>
			<p v-else class="wf-empty-row">暂无附件</p>
		</div>
		<FileUpload
			v-else
			:default-value="seedFiles"
			:disabled="disabled"
			:max-files="4"
			:max-size="2 * 1024 * 1024"
			prevent-duplicates
			:on-upload="retryUploader"
			:simulate-upload="!retryUploader"
			:on-files-change="(files) => log('files', files.length)"
			:on-file-remove="(file) => log('remove', file.name)"
			:on-reject="(_files, reason, message) => log('reject', `${reason}: ${message}`)"
			:on-upload-complete="(files) => log('complete', files.length)"
		/>
	</template>

	<template v-else>
		<div v-if="reference" class="wf-ref-grid">
			<Card v-for="t in refBento" :key="t.id" size="sm">
				<CardHeader>
					<CardTitle>{{ t.label }}</CardTitle>
					<CardDescription>{{ t.w }} × {{ t.h }}</CardDescription>
				</CardHeader>
			</Card>
		</div>
		<BentoBuilder
			v-else
			:cols="bentoCfg.cols"
			:row-height="bentoCfg.rowHeight"
			:gap="bentoCfg.gap"
			:corner-radius="bentoCfg.cornerRadius"
			:on-layout-change="
				(code) => {
					const count = (code.match(/hue:/g) || []).length;
					log('layout', `${count} tiles`);
				}
			"
		/>
	</template>
</template>
