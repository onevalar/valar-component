import { Badge } from "@valar/react-ui/badge";
import { Input } from "@valar/react-ui/input";
import { useState } from "react";
export default function DisplayExample({ chinese = false }: { chinese?: boolean }) {
	const zh = chinese;
	const [site, setSite] = useState("https://valar.example/docs");
	function domain(value: string) {
		try {
			const url = new URL(value.includes("://") ? value : "https://" + value);
			return /^https?:$/.test(url.protocol) ? url.hostname : "";
		} catch {
			return "";
		}
	}
	const host = domain(site.trim());
	return (
		<section className="mx-auto grid w-full max-w-md min-w-0 gap-3 p-3 text-sm">
			<label className="grid gap-2">
				{zh ? "站点地址" : "Site address"}
				<Input value={site} onChange={(e) => setSite(e.currentTarget.value)} />
			</label>
			<div role="status" className="min-w-0">
				<Badge variant="outline" className="max-w-full gap-2">
					{host === "valar.example" && (
						<>
							<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16">
								<path fill="currentColor" d="M0 2h5l3 7 3-7h5L8 16Z" />
							</svg>
						</>
					)}
					{host !== "valar.example" && (
						<>
							<span aria-hidden="true">{host.charAt(0).toUpperCase() || "?"}</span>
						</>
					)}
					<span className="truncate">{host || (zh ? "地址无效" : "Invalid address")}</span>
				</Badge>
			</div>
		</section>
	);
}
