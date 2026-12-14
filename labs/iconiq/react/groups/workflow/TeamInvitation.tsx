import { Avatar, AvatarFallback } from "@valar/react-ui/avatar";
import { Badge } from "@valar/react-ui/badge";
import { Button } from "@valar/react-ui/button";
import { Card } from "@valar/react-ui/card";
import { Input } from "@valar/react-ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@valar/react-ui/select";
import { Separator } from "@valar/react-ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/react-ui/tabs";
import { useMemo, useRef, useState } from "react";
import { isComposing } from "../../../keyboard";
import {
	initialsOf,
	type PendingInvite,
	type TeamMember,
} from "../../../groups/workflow/data";

export type TeamInvitationProps = {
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
};

const TABS = [
	{ value: "invite", label: "邀请" },
	{ value: "roles", label: "角色" },
	{ value: "pending", label: "待处理" },
	{ value: "remove", label: "移除" },
] as const;

function TabIcon({ value }: { value: string }) {
	if (value === "invite")
		return (
			<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
				<circle cx="9" cy="7" r="4" />
				<path d="M19 8v6M22 11h-6" />
			</svg>
		);
	if (value === "roles")
		return (
			<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
			</svg>
		);
	if (value === "pending")
		return (
			<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<circle cx="12" cy="12" r="10" />
				<path d="M12 6v6l4 2" />
			</svg>
		);
	return (
		<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
			<circle cx="9" cy="7" r="4" />
			<path d="M22 11h-6" />
		</svg>
	);
}

export function TeamInvitation({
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
}: TeamInvitationProps) {
	const [variant, setVariantState] = useState(defaultVariant);
	const [members, setMembers] = useState<TeamMember[]>(seedMembers);
	const [pending, setPending] = useState<PendingInvite[]>(seedPending);
	const [email, setEmail] = useState("");
	const inviteSeqRef = useRef(0);

	const roleItems = useMemo(() => roles.map((r) => ({ value: r, label: r })), [roles]);

	const selectTab = (next: string) => {
		setVariantState(next);
		onVariantChange?.(next);
	};

	const invite = () => {
		const trimmed = email.trim();
		if (!trimmed) return;
		inviteSeqRef.current += 1;
		setPending((cur) => [
			...cur,
			{ id: `invite-${inviteSeqRef.current}`, email: trimmed, sentAt: "Just now" },
		]);
		onInvite?.(trimmed);
		setEmail("");
	};

	const changeRole = (id: string, role: string) => {
		setMembers((cur) => cur.map((m) => (m.id === id ? { ...m, role } : m)));
		onRoleChange?.(id, role);
	};

	const removeMember = (id: string) => {
		setMembers((cur) => cur.filter((m) => m.id !== id));
		onRemove?.(id);
	};

	const cancelInvite = (id: string) => {
		setPending((cur) => cur.filter((p) => p.id !== id));
		onCancelInvite?.(id);
	};

	return (
		<Card size="sm" className="wf-card" role="region" aria-label="团队成员管理">
			<div className="wf-card-header">
				<span className="wf-icon-tile" aria-hidden="true">
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
						<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
						<circle cx="9" cy="7" r="4" />
						<path d="M22 21v-2a4 4 0 0 0-3-3.87" />
						<path d="M16 3.13a4 4 0 0 1 0 7.75" />
					</svg>
				</span>
				<div style={{ flex: 1, minWidth: 0 }}>
					<h2 className="wf-title">团队成员</h2>
					<p className="wf-desc">邀请协作者并管理角色权限</p>
				</div>
				{onClose ? (
					<Button variant="ghost" size="icon-xs" aria-label="Close" onClick={onClose}>
						<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
							<path d="M18 6 6 18M6 6l12 12" />
						</svg>
					</Button>
				) : null}
			</div>

			<Separator />

			<Tabs value={variant} onValueChange={selectTab}>
				<TabsList className="wf-tabs" aria-label="成员管理视图">
					{TABS.map((t) => {
						const active = t.value === variant;
						return (
							<TabsTrigger key={t.value} value={t.value} className="wf-tab">
								<TabIcon value={t.value} />
								{active ? <span>{t.label}</span> : <span className="wf-sr-only">{t.label}</span>}
							</TabsTrigger>
						);
					})}
				</TabsList>

				<TabsContent value="invite" className="wf-tab-panel">
					<div className="wf-shell">
						<div>
							<h3 className="wf-section-label">通过邮箱邀请</h3>
							<div className="wf-invite-row">
								<div className="wf-invite-input-box">
									<svg className="wf-invite-icon" aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
										<rect width="20" height="16" x="2" y="4" rx="2" />
										<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
									</svg>
									<Input
										type="email"
										className="wf-invite-input"
										aria-label="邀请邮箱"
										placeholder="name@valar.dev"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										onKeyDown={(e) => {
											if (e.key === "Enter" && !isComposing(e.nativeEvent)) {
												e.preventDefault();
												invite();
											}
										}}
									/>
								</div>
								<Button size="sm" onClick={invite}>
									邀请
								</Button>
							</div>
						</div>
						<div>
							<h3 className="wf-section-label">当前成员</h3>
							<ul className="wf-list">
								{members.length > 0 ? (
									members.map((m) => (
										<li key={m.id} className="wf-member-row">
											<Avatar size="sm" className="wf-avatar">
												<AvatarFallback>{initialsOf(m.name)}</AvatarFallback>
											</Avatar>
											<span className="wf-member-meta">
												<span className="wf-member-name">{m.name}</span>
												<span className="wf-member-email">{m.email}</span>
											</span>
											<Select
												value={m.role}
												items={roleItems}
												onValueChange={(next) => {
													if (next) changeRole(m.id, next);
												}}
											>
												<SelectTrigger size="sm" className="wf-role-trigger" aria-label={`${m.name} 角色`}>
													<SelectValue />
												</SelectTrigger>
												<SelectContent side="bottom" align="end" sideOffset={4}>
													{roles.map((option) => (
														<SelectItem key={option} value={option}>
															{option}
														</SelectItem>
													))}
												</SelectContent>
											</Select>
										</li>
									))
								) : (
									<li className="wf-empty-row">暂无团队成员</li>
								)}
							</ul>
						</div>
					</div>
				</TabsContent>

				<TabsContent value="roles" className="wf-tab-panel">
					<div className="wf-shell">
						{roles.map((r) => {
							const group = members.filter((m) => m.role === r);
							return (
								<div key={r} className="wf-group-block">
									<div className="wf-group-head">
										<h3 className="wf-section-label" style={{ margin: 0 }}>
											{r}
										</h3>
										<Badge variant="secondary">{group.length}</Badge>
									</div>
									<ul className="wf-list">
										{group.length > 0 ? (
											group.map((m) => (
												<li key={m.id} className="wf-member-row">
													<Avatar size="sm" className="wf-avatar">
														<AvatarFallback>{initialsOf(m.name)}</AvatarFallback>
													</Avatar>
													<span className="wf-member-meta">
														<span className="wf-member-name">{m.name}</span>
														<span className="wf-member-email">{m.email}</span>
													</span>
													<Select
														value={m.role}
														items={roleItems}
														onValueChange={(next) => {
															if (next) changeRole(m.id, next);
														}}
													>
														<SelectTrigger size="sm" className="wf-role-trigger" aria-label={`${m.name} 角色`}>
															<SelectValue />
														</SelectTrigger>
														<SelectContent side="bottom" align="end" sideOffset={4}>
															{roles.map((option) => (
																<SelectItem key={option} value={option}>
																	{option}
																</SelectItem>
															))}
														</SelectContent>
													</Select>
												</li>
											))
										) : (
											<li className="wf-empty-row">该角色暂无成员</li>
										)}
									</ul>
								</div>
							);
						})}
					</div>
				</TabsContent>

				<TabsContent value="pending" className="wf-tab-panel">
					<div>
						<h3 className="wf-section-label">待接受邀请</h3>
						<ul className="wf-list">
							{pending.length > 0 ? (
								pending.map((item) => (
									<li key={item.id} className="wf-member-row">
										<Avatar size="sm" className="wf-avatar" aria-hidden="true">
											<AvatarFallback>
												<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
													<circle cx="12" cy="12" r="10" />
													<path d="M12 6v6l4 2" />
												</svg>
											</AvatarFallback>
										</Avatar>
										<span className="wf-member-meta">
											<span className="wf-member-name">{item.email}</span>
											{item.sentAt ? (
												<span className="wf-member-email">{item.sentAt}</span>
											) : null}
										</span>
										<Button
											variant="ghost"
											size="icon-xs"
											aria-label={`Resend invite to ${item.email}`}
											onClick={() => onResend?.(item.id)}
										>
											<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
												<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
												<path d="M21 3v5h-5" />
											</svg>
										</Button>
										<Button
											variant="ghost"
											size="icon-xs"
											className="wf-danger-btn"
											aria-label={`Cancel invite to ${item.email}`}
											onClick={() => cancelInvite(item.id)}
										>
											<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
												<path d="M18 6 6 18M6 6l12 12" />
											</svg>
										</Button>
									</li>
								))
							) : (
								<li className="wf-empty-row">暂无待处理邀请</li>
							)}
						</ul>
					</div>
				</TabsContent>

				<TabsContent value="remove" className="wf-tab-panel">
					<div>
						<h3 className="wf-section-label">管理成员</h3>
						<ul className="wf-list">
							{members.length > 0 ? (
								members.map((m) => (
									<li key={m.id} className="wf-member-row">
										<Avatar size="sm" className="wf-avatar">
											<AvatarFallback>{initialsOf(m.name)}</AvatarFallback>
										</Avatar>
										<span className="wf-member-meta">
											<span className="wf-member-name">{m.name}</span>
											<span className="wf-member-email">{m.email}</span>
										</span>
										<Badge variant="secondary">{m.role}</Badge>
										<Button
											variant="ghost"
											size="icon-xs"
											className="wf-danger-btn"
											aria-label={`Remove ${m.name}`}
											onClick={() => removeMember(m.id)}
										>
											<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
												<path d="M18 6 6 18M6 6l12 12" />
											</svg>
										</Button>
									</li>
								))
							) : (
								<li className="wf-empty-row">暂无可移除成员</li>
							)}
						</ul>
					</div>
				</TabsContent>
			</Tabs>
		</Card>
	);
}
