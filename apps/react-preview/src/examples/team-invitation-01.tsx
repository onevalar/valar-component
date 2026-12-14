import { Button } from "@valar/react-ui/button";
import { Input } from "@valar/react-ui/input";
import { useState } from "react";
export default function Example({ chinese = false }: { chinese?: boolean }) {
	const [email, setEmail] = useState("");
	const [pending, setPending] = useState<{ address: string; editor: boolean }[]>([]);
	const duplicate = pending.some((item) => item.address === email.trim().toLowerCase());
	function invite() {
		const address = email.trim().toLowerCase();
		if (!address || duplicate) return;
		setPending([...pending, { address, editor: false }]);
		setEmail("");
	}
	return (
		<section className="mx-auto grid w-full max-w-sm min-w-0 gap-3 rounded-xl border border-border bg-background p-4 text-sm text-foreground">
			<form
				className="grid min-w-0 gap-2"
				onSubmit={(event) => {
					event.preventDefault();
					invite();
				}}
			>
				<strong>{chinese ? "邀请同事" : "Invite teammates"}</strong>
				<Input
					type="email"
					required
					placeholder="name@example.com"
					aria-label={chinese ? "邮箱" : "Email"}
					value={email}
					onChange={(e) => setEmail(e.currentTarget.value)}
				/>
				{duplicate && <span role="alert">{chinese ? "已邀请该邮箱" : "Already invited"}</span>}
				<Button type="submit" disabled={duplicate || !email.trim()}>
					{chinese ? "邀请" : "Invite"}
				</Button>
			</form>
			<output className="text-muted-foreground">
				{chinese ? "等待接受" : "Pending"} · {pending.length}
			</output>
			{pending.map((item, i) => (
				<div key={item.address} className="grid min-w-0 gap-2 border-t border-border pt-2">
					<span className="break-all">{item.address}</span>
					<div className="flex flex-wrap gap-2">
						<Button
							size="sm"
							variant="outline"
							aria-pressed={item.editor}
							onClick={() => {
								setPending(pending.map((x) => (x === item ? { ...x, editor: !x.editor } : x)));
							}}
						>
							{item.editor ? (chinese ? "编辑者" : "Editor") : chinese ? "查看者" : "Viewer"}
						</Button>
						<Button
							size="sm"
							variant="ghost"
							onClick={() => {
								setPending(pending.filter((x) => x !== item));
							}}
						>
							{chinese ? "撤销" : "Revoke"}
						</Button>
					</div>
				</div>
			))}
		</section>
	);
}
