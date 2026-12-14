<script setup lang="ts">
import { Avatar, AvatarFallback } from "@valar/vue-ui/avatar";
import { Badge } from "@valar/vue-ui/badge";
import { Button } from "@valar/vue-ui/button";
import { Card } from "@valar/vue-ui/card";
import { Input } from "@valar/vue-ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@valar/vue-ui/select";
import { Separator } from "@valar/vue-ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/vue-ui/tabs";
import { computed, ref } from "vue";
import { isComposing } from "../../../keyboard";
import {
	initialsOf,
	type PendingInvite,
	type TeamMember,
} from "../../../groups/workflow/data";

const props = withDefaults(
	defineProps<{
		defaultVariant?: string;
		members?: TeamMember[];
		pendingInvites?: PendingInvite[];
		roles?: string[];
		onVariantChange?: (variant: string) => void;
		onInvite?: (email: string) => void;
		onRoleChange?: (id: string, role: string) => void;
		onRemove?: (id: string) => void;
		onResend?: (id: string) => void;
		onCancelInvite?: (id: string) => void;
		onClose?: () => void;
	}>(),
	{
		defaultVariant: "invite",
		members: () => [],
		pendingInvites: () => [],
		roles: () => [],
	},
);

const TABS = [
	{ value: "invite", label: "邀请" },
	{ value: "roles", label: "角色" },
	{ value: "pending", label: "待处理" },
	{ value: "remove", label: "移除" },
] as const;

const variant = ref(props.defaultVariant);
const members = ref<TeamMember[]>(props.members.map((m) => ({ ...m })));
const pending = ref<PendingInvite[]>(props.pendingInvites.map((p) => ({ ...p })));
const email = ref("");
let inviteSeq = 0;

const roleItems = computed(() => props.roles.map((r) => ({ value: r, label: r })));

function selectTab(next: string | number) {
	const value = String(next);
	variant.value = value;
	props.onVariantChange?.(value);
}

function invite() {
	const trimmed = email.value.trim();
	if (!trimmed) return;
	inviteSeq += 1;
	pending.value = [
		...pending.value,
		{ id: `invite-${inviteSeq}`, email: trimmed, sentAt: "Just now" },
	];
	props.onInvite?.(trimmed);
	email.value = "";
}

function changeRole(id: string, role: unknown) {
	if (typeof role !== "string" || !role) return;
	members.value = members.value.map((m) => (m.id === id ? { ...m, role } : m));
	props.onRoleChange?.(id, role);
}

function removeMember(id: string) {
	members.value = members.value.filter((m) => m.id !== id);
	props.onRemove?.(id);
}

function cancelInvite(id: string) {
	pending.value = pending.value.filter((p) => p.id !== id);
	props.onCancelInvite?.(id);
}
</script>

<template>
	<Card size="sm" class="wf-card" role="region" aria-label="团队成员管理">
		<div class="wf-card-header">
			<span class="wf-icon-tile" aria-hidden="true">
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
					<circle cx="9" cy="7" r="4" />
					<path d="M22 21v-2a4 4 0 0 0-3-3.87" />
					<path d="M16 3.13a4 4 0 0 1 0 7.75" />
				</svg>
			</span>
			<div style="flex: 1; min-width: 0">
				<h2 class="wf-title">团队成员</h2>
				<p class="wf-desc">邀请协作者并管理角色权限</p>
			</div>
			<Button v-if="onClose" variant="ghost" size="icon-xs" aria-label="Close" @click="onClose?.()">
				<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M18 6 6 18M6 6l12 12" />
				</svg>
			</Button>
		</div>

		<Separator />

		<Tabs :model-value="variant" @update:model-value="selectTab">
			<TabsList class="wf-tabs" aria-label="成员管理视图">
				<TabsTrigger v-for="t in TABS" :key="t.value" :value="t.value" class="wf-tab">
					<svg v-if="t.value === 'invite'" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
						<circle cx="9" cy="7" r="4" />
						<path d="M19 8v6M22 11h-6" />
					</svg>
					<svg v-else-if="t.value === 'roles'" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
					</svg>
					<svg v-else-if="t.value === 'pending'" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<circle cx="12" cy="12" r="10" />
						<path d="M12 6v6l4 2" />
					</svg>
					<svg v-else aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
						<circle cx="9" cy="7" r="4" />
						<path d="M22 11h-6" />
					</svg>
					<span v-if="variant === t.value">{{ t.label }}</span>
					<span v-else class="wf-sr-only">{{ t.label }}</span>
				</TabsTrigger>
			</TabsList>

			<TabsContent value="invite" class="wf-tab-panel">
				<div class="wf-shell">
					<div>
						<h3 class="wf-section-label">通过邮箱邀请</h3>
						<div class="wf-invite-row">
							<div class="wf-invite-input-box">
								<svg class="wf-invite-icon" aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
									<rect width="20" height="16" x="2" y="4" rx="2" />
									<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
								</svg>
								<Input
									v-model="email"
									type="email"
									class="wf-invite-input"
									aria-label="邀请邮箱"
									placeholder="name@valar.dev"
									@keydown="
										(e: KeyboardEvent) => {
											if (e.key === 'Enter' && !isComposing(e)) {
												e.preventDefault();
												invite();
											}
										}
									"
								/>
							</div>
							<Button size="sm" @click="invite">邀请</Button>
						</div>
					</div>
					<div>
						<h3 class="wf-section-label">当前成员</h3>
						<ul class="wf-list">
							<template v-if="members.length > 0">
								<li v-for="m in members" :key="m.id" class="wf-member-row">
									<Avatar size="sm" class="wf-avatar">
										<AvatarFallback>{{ initialsOf(m.name) }}</AvatarFallback>
									</Avatar>
									<span class="wf-member-meta">
										<span class="wf-member-name">{{ m.name }}</span>
										<span class="wf-member-email">{{ m.email }}</span>
									</span>
									<Select
										:model-value="m.role"
										:items="roleItems"
										@update:model-value="(next) => changeRole(m.id, next)"
									>
										<SelectTrigger size="sm" class="wf-role-trigger" :aria-label="`${m.name} 角色`">
											<SelectValue />
										</SelectTrigger>
										<SelectContent side="bottom" align="end" :side-offset="4">
											<SelectItem v-for="option in roles" :key="option" :value="option">
												{{ option }}
											</SelectItem>
										</SelectContent>
									</Select>
								</li>
							</template>
							<li v-else class="wf-empty-row">暂无团队成员</li>
						</ul>
					</div>
				</div>
			</TabsContent>

			<TabsContent value="roles" class="wf-tab-panel">
				<div class="wf-shell">
					<div v-for="r in roles" :key="r" class="wf-group-block">
						<div class="wf-group-head">
							<h3 class="wf-section-label" style="margin: 0">{{ r }}</h3>
							<Badge variant="secondary">{{ members.filter((m) => m.role === r).length }}</Badge>
						</div>
						<ul class="wf-list">
							<template v-if="members.some((m) => m.role === r)">
								<li v-for="m in members.filter((x) => x.role === r)" :key="m.id" class="wf-member-row">
									<Avatar size="sm" class="wf-avatar">
										<AvatarFallback>{{ initialsOf(m.name) }}</AvatarFallback>
									</Avatar>
									<span class="wf-member-meta">
										<span class="wf-member-name">{{ m.name }}</span>
										<span class="wf-member-email">{{ m.email }}</span>
									</span>
									<Select
										:model-value="m.role"
										:items="roleItems"
										@update:model-value="(next) => changeRole(m.id, next)"
									>
										<SelectTrigger size="sm" class="wf-role-trigger" :aria-label="`${m.name} 角色`">
											<SelectValue />
										</SelectTrigger>
										<SelectContent side="bottom" align="end" :side-offset="4">
											<SelectItem v-for="option in roles" :key="option" :value="option">
												{{ option }}
											</SelectItem>
										</SelectContent>
									</Select>
								</li>
							</template>
							<li v-else class="wf-empty-row">该角色暂无成员</li>
						</ul>
					</div>
				</div>
			</TabsContent>

			<TabsContent value="pending" class="wf-tab-panel">
				<div>
					<h3 class="wf-section-label">待接受邀请</h3>
					<ul class="wf-list">
						<template v-if="pending.length > 0">
							<li v-for="item in pending" :key="item.id" class="wf-member-row">
								<Avatar size="sm" class="wf-avatar" aria-hidden="true">
									<AvatarFallback>
										<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
											<circle cx="12" cy="12" r="10" />
											<path d="M12 6v6l4 2" />
										</svg>
									</AvatarFallback>
								</Avatar>
								<span class="wf-member-meta">
									<span class="wf-member-name">{{ item.email }}</span>
									<span v-if="item.sentAt" class="wf-member-email">{{ item.sentAt }}</span>
								</span>
								<Button
									variant="ghost"
									size="icon-xs"
									:aria-label="`Resend invite to ${item.email}`"
									@click="onResend?.(item.id)"
								>
									<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
										<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
										<path d="M21 3v5h-5" />
									</svg>
								</Button>
								<Button
									variant="ghost"
									size="icon-xs"
									class="wf-danger-btn"
									:aria-label="`Cancel invite to ${item.email}`"
									@click="cancelInvite(item.id)"
								>
									<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
										<path d="M18 6 6 18M6 6l12 12" />
									</svg>
								</Button>
							</li>
						</template>
						<li v-else class="wf-empty-row">暂无待处理邀请</li>
					</ul>
				</div>
			</TabsContent>

			<TabsContent value="remove" class="wf-tab-panel">
				<div>
					<h3 class="wf-section-label">管理成员</h3>
					<ul class="wf-list">
						<template v-if="members.length > 0">
							<li v-for="m in members" :key="m.id" class="wf-member-row">
								<Avatar size="sm" class="wf-avatar">
									<AvatarFallback>{{ initialsOf(m.name) }}</AvatarFallback>
								</Avatar>
								<span class="wf-member-meta">
									<span class="wf-member-name">{{ m.name }}</span>
									<span class="wf-member-email">{{ m.email }}</span>
								</span>
								<Badge variant="secondary">{{ m.role }}</Badge>
								<Button
									variant="ghost"
									size="icon-xs"
									class="wf-danger-btn"
									:aria-label="`Remove ${m.name}`"
									@click="removeMember(m.id)"
								>
									<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
										<path d="M18 6 6 18M6 6l12 12" />
									</svg>
								</Button>
							</li>
						</template>
						<li v-else class="wf-empty-row">暂无可移除成员</li>
					</ul>
				</div>
			</TabsContent>
		</Tabs>
	</Card>
</template>
