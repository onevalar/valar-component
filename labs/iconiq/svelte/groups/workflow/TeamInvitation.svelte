<script lang="ts">
	import { Avatar, AvatarFallback } from "@valar/svelte-ui/avatar";
	import { Badge } from "@valar/svelte-ui/badge";
	import { Button } from "@valar/svelte-ui/button";
	import { Card } from "@valar/svelte-ui/card";
	import { Input } from "@valar/svelte-ui/input";
	import {
		Select,
		SelectContent,
		SelectItem,
		SelectTrigger,
		SelectValue,
	} from "@valar/svelte-ui/select";
	import { Separator } from "@valar/svelte-ui/separator";
	import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/svelte-ui/tabs";
	import { isComposing } from "../../../keyboard";
	import {
		initialsOf,
		type PendingInvite,
		type TeamMember,
	} from "../../../groups/workflow/data";

	let {
		defaultVariant = "invite",
		members: seedMembers = [],
		pendingInvites: seedPending = [],
		roles = [],
		onVariantChange,
		onInvite,
		onRoleChange,
		onRemove,
		onResend,
		onCancelInvite,
		onClose,
	}: {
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
	} = $props();

	const TABS = [
		{ value: "invite", label: "邀请" },
		{ value: "roles", label: "角色" },
		{ value: "pending", label: "待处理" },
		{ value: "remove", label: "移除" },
	] as const;

	let variantOverride = $state<string | null>(null);
	let membersOverride = $state<TeamMember[] | null>(null);
	let pendingOverride = $state<PendingInvite[] | null>(null);
	let email = $state("");
	let inviteSeq = 0;

	const variant = $derived(variantOverride ?? defaultVariant);
	const members = $derived(membersOverride ?? seedMembers);
	const pending = $derived(pendingOverride ?? seedPending);

	function selectTab(next: string) {
		variantOverride = next;
		onVariantChange?.(next);
	}

	function invite() {
		const trimmed = email.trim();
		if (!trimmed) return;
		inviteSeq += 1;
		pendingOverride = [
			...pending,
			{ id: `invite-${inviteSeq}`, email: trimmed, sentAt: "Just now" },
		];
		onInvite?.(trimmed);
		email = "";
	}

	function changeRole(id: string, role: string) {
		membersOverride = members.map((m) => (m.id === id ? { ...m, role } : m));
		onRoleChange?.(id, role);
	}

	function removeMember(id: string) {
		membersOverride = members.filter((m) => m.id !== id);
		onRemove?.(id);
	}

	function cancelInvite(id: string) {
		pendingOverride = pending.filter((p) => p.id !== id);
		onCancelInvite?.(id);
	}
</script>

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
		{#if onClose}
			<Button variant="ghost" size="icon-xs" aria-label="Close" onclick={onClose}>
				<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M18 6 6 18M6 6l12 12" />
				</svg>
			</Button>
		{/if}
	</div>

	<Separator />

	<Tabs value={variant} onValueChange={selectTab}>
		<TabsList class="wf-tabs" aria-label="成员管理视图">
			{#each TABS as t (t.value)}
				{@const active = variant === t.value}
				<TabsTrigger value={t.value} class="wf-tab">
					{#if t.value === "invite"}
						<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
							<circle cx="9" cy="7" r="4" />
							<path d="M19 8v6M22 11h-6" />
						</svg>
					{:else if t.value === "roles"}
						<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
						</svg>
					{:else if t.value === "pending"}
						<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<circle cx="12" cy="12" r="10" />
							<path d="M12 6v6l4 2" />
						</svg>
					{:else}
						<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
							<circle cx="9" cy="7" r="4" />
							<path d="M22 11h-6" />
						</svg>
					{/if}
					{#if active}
						<span>{t.label}</span>
					{:else}
						<span class="wf-sr-only">{t.label}</span>
					{/if}
				</TabsTrigger>
			{/each}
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
								bind:value={email}
								type="email"
								class="wf-invite-input"
								aria-label="邀请邮箱"
								placeholder="name@valar.dev"
								onkeydown={(e) => {
									if (e.key === "Enter" && !isComposing(e)) {
										e.preventDefault();
										invite();
									}
								}}
							/>
						</div>
						<Button size="sm" onclick={invite}>邀请</Button>
					</div>
				</div>
				<div>
					<h3 class="wf-section-label">当前成员</h3>
					<ul class="wf-list">
						{#if members.length > 0}
							{#each members as m (m.id)}
								<li class="wf-member-row">
									<Avatar size="sm" class="wf-avatar">
										<AvatarFallback>{initialsOf(m.name)}</AvatarFallback>
									</Avatar>
									<span class="wf-member-meta">
										<span class="wf-member-name">{m.name}</span>
										<span class="wf-member-email">{m.email}</span>
									</span>
									<Select
										type="single"
										value={m.role}
										onValueChange={(next) => {
											if (next) changeRole(m.id, next);
										}}
									>
										<SelectTrigger size="sm" class="wf-role-trigger" aria-label={`${m.name} 角色`}>
											<SelectValue>{m.role}</SelectValue>
										</SelectTrigger>
										<SelectContent>
											{#each roles as option (option)}
												<SelectItem value={option} label={option}>{option}</SelectItem>
											{/each}
										</SelectContent>
									</Select>
								</li>
							{/each}
						{:else}
							<li class="wf-empty-row">暂无团队成员</li>
						{/if}
					</ul>
				</div>
			</div>
		</TabsContent>

		<TabsContent value="roles" class="wf-tab-panel">
			<div class="wf-shell">
				{#each roles as r (r)}
					{@const group = members.filter((m) => m.role === r)}
					<div class="wf-group-block">
						<div class="wf-group-head">
							<h3 class="wf-section-label" style="margin: 0">{r}</h3>
							<Badge variant="secondary">{group.length}</Badge>
						</div>
						<ul class="wf-list">
							{#if group.length > 0}
								{#each group as m (m.id)}
									<li class="wf-member-row">
										<Avatar size="sm" class="wf-avatar">
											<AvatarFallback>{initialsOf(m.name)}</AvatarFallback>
										</Avatar>
										<span class="wf-member-meta">
											<span class="wf-member-name">{m.name}</span>
											<span class="wf-member-email">{m.email}</span>
										</span>
										<Select
											type="single"
											value={m.role}
											onValueChange={(next) => {
												if (next) changeRole(m.id, next);
											}}
										>
											<SelectTrigger size="sm" class="wf-role-trigger" aria-label={`${m.name} 角色`}>
												<SelectValue>{m.role}</SelectValue>
											</SelectTrigger>
											<SelectContent>
												{#each roles as option (option)}
													<SelectItem value={option} label={option}>{option}</SelectItem>
												{/each}
											</SelectContent>
										</Select>
									</li>
								{/each}
							{:else}
								<li class="wf-empty-row">该角色暂无成员</li>
							{/if}
						</ul>
					</div>
				{/each}
			</div>
		</TabsContent>

		<TabsContent value="pending" class="wf-tab-panel">
			<div>
				<h3 class="wf-section-label">待接受邀请</h3>
				<ul class="wf-list">
					{#if pending.length > 0}
						{#each pending as item (item.id)}
							<li class="wf-member-row">
								<Avatar size="sm" class="wf-avatar" aria-hidden="true">
									<AvatarFallback>
										<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
											<circle cx="12" cy="12" r="10" />
											<path d="M12 6v6l4 2" />
										</svg>
									</AvatarFallback>
								</Avatar>
								<span class="wf-member-meta">
									<span class="wf-member-name">{item.email}</span>
									{#if item.sentAt}
										<span class="wf-member-email">{item.sentAt}</span>
									{/if}
								</span>
								<Button
									variant="ghost"
									size="icon-xs"
									aria-label={`Resend invite to ${item.email}`}
									onclick={() => onResend?.(item.id)}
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
									aria-label={`Cancel invite to ${item.email}`}
									onclick={() => cancelInvite(item.id)}
								>
									<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
										<path d="M18 6 6 18M6 6l12 12" />
									</svg>
								</Button>
							</li>
						{/each}
					{:else}
						<li class="wf-empty-row">暂无待处理邀请</li>
					{/if}
				</ul>
			</div>
		</TabsContent>

		<TabsContent value="remove" class="wf-tab-panel">
			<div>
				<h3 class="wf-section-label">管理成员</h3>
				<ul class="wf-list">
					{#if members.length > 0}
						{#each members as m (m.id)}
							<li class="wf-member-row">
								<Avatar size="sm" class="wf-avatar">
									<AvatarFallback>{initialsOf(m.name)}</AvatarFallback>
								</Avatar>
								<span class="wf-member-meta">
									<span class="wf-member-name">{m.name}</span>
									<span class="wf-member-email">{m.email}</span>
								</span>
								<Badge variant="secondary">{m.role}</Badge>
								<Button
									variant="ghost"
									size="icon-xs"
									class="wf-danger-btn"
									aria-label={`Remove ${m.name}`}
									onclick={() => removeMember(m.id)}
								>
									<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
										<path d="M18 6 6 18M6 6l12 12" />
									</svg>
								</Button>
							</li>
						{/each}
					{:else}
						<li class="wf-empty-row">暂无可移除成员</li>
					{/if}
				</ul>
			</div>
		</TabsContent>
	</Tabs>
</Card>
