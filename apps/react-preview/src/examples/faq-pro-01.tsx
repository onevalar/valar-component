import {
	Accordion,
	AccordionItem,
	AccordionTrigger,
	AccordionContent,
} from "@valar/react-ui/accordion";
import { Input } from "@valar/react-ui/input";
import { useState } from "react";
export default function DisplayExample({ chinese = false }: { chinese?: boolean }) {
	const zh = chinese;
	const [query, setQuery] = useState("");
	const items = zh
		? [
				["如何邀请成员？", "在团队设置中选择邀请，填写邮箱。"],
				["谁能导出数据？", "管理员可以在设置中导出 CSV。"],
				["如何静音？", "在通知中暂停提醒。"],
			]
		: [
				["How do I invite members?", "Choose Invite in team settings and enter an email."],
				["Who can export data?", "Admins can export CSV in settings."],
				["How do I mute alerts?", "Pause alerts in Notifications."],
			];
	const matches = items.filter((row) =>
		query
			.trim()
			.toLowerCase()
			.split(/\s+/)
			.every((term) => row.join(" ").toLowerCase().includes(term))
	);
	return (
		<section className="mx-auto grid w-full max-w-md min-w-0 gap-3 p-3 text-sm">
			<label className="grid gap-2">
				{zh ? "搜索问答" : "Search questions and answers"}
				<Input value={query} onChange={(e) => setQuery(e.currentTarget.value)} />
			</label>
			{!matches.length && (
				<>
					<p role="status">{zh ? "没有匹配结果" : "No matches"}</p>
				</>
			)}
			<Accordion type="single" collapsible>
				{matches.map((item) => (
					<div key={item[0]} className="contents">
						<AccordionItem value={item[0]}>
							<AccordionTrigger>{item[0]}</AccordionTrigger>
							<AccordionContent>{item[1]}</AccordionContent>
						</AccordionItem>
					</div>
				))}
			</Accordion>
		</section>
	);
}
