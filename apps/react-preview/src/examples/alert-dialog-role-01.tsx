import {
	AlertDialog,
	AlertDialogTrigger,
	AlertDialogContent,
	AlertDialogTitle,
	AlertDialogDescription,
	AlertDialogHeader,
	AlertDialogFooter,
	AlertDialogAction,
	AlertDialogCancel,
} from "@valar/react-ui/alert-dialog";
import { Badge } from "@valar/react-ui/badge";
import { Button } from "@valar/react-ui/button";
import {
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectGroup,
	SelectLabel,
	SelectItem,
} from "@valar/react-ui/select";
import { useState } from "react";

export default function RoleReview({ chinese }: { chinese?: boolean }) {
	const groups = chinese ? ["成员", "管理"] : ["Members", "Management"];
	const roles = chinese ? ["访客", "编辑者", "管理员"] : ["Viewer", "Editor", "Admin"];
	const [saved, save] = useState(roles[0]);
	const [draft, edit] = useState(saved);
	const [open, show] = useState(false);
	return (
		<div className="grid w-fit gap-3 p-6 text-sm">
			<p role="status">
				{chinese ? "当前角色" : "Current role"} <Badge>{saved}</Badge>
			</p>
			<Select value={draft} onValueChange={edit}>
				<SelectTrigger className="w-48" aria-label={chinese ? "新角色" : "New role"}>
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					{groups.map((group, i) => (
						<SelectGroup key={group}>
							<SelectLabel>{group}</SelectLabel>
							{roles.slice(i * 2, i * 2 + 2).map((role) => (
								<SelectItem key={role} value={role}>
									<Badge variant="secondary">{role}</Badge>
								</SelectItem>
							))}
						</SelectGroup>
					))}
				</SelectContent>
			</Select>
			<AlertDialog
				open={open}
				onOpenChange={(next) => {
					show(next);
					if (!next) edit(saved);
				}}
			>
				<AlertDialogTrigger asChild>
					<Button variant="outline">{chinese ? "复核角色" : "Review role"}</Button>
				</AlertDialogTrigger>
				<AlertDialogContent focusCancel appearance="confirmation">
					<AlertDialogHeader>
						<AlertDialogTitle>{chinese ? "确认角色" : "Confirm role"}</AlertDialogTitle>
						<AlertDialogDescription>
							{saved} → {draft}
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>{chinese ? "取消" : "Cancel"}</AlertDialogCancel>
						<AlertDialogAction
							disabled={draft === saved}
							onClick={() => {
								save(draft);
								show(false);
							}}
						>
							{chinese ? "应用" : "Apply"}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	);
}
