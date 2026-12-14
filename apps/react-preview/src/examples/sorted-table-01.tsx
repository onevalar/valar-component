import { Button } from "@valar/react-ui/button";
import {
	Table,
	TableHeader,
	TableBody,
	TableRow,
	TableHead,
	TableCell,
} from "@valar/react-ui/table";
import { useState } from "react";
export default function DisplayExample({ chinese = false }: { chinese?: boolean }) {
	const zh = chinese;
	const [page, setPage] = useState(0);
	const [asc, setAsc] = useState(true);
	const projects = ["Atlas", "Orbit", "Nova", "Delta", "Echo"].map((name, i) => ({
		name,
		count: [12, 2, 31, 8, 4][i],
	}));
	const rows = [...projects]
		.sort((a, b) => (asc ? 1 : -1) * (a.count - b.count))
		.slice(page * 2, page * 2 + 2);
	return (
		<section className="mx-auto grid w-full max-w-md min-w-0 gap-3 p-3 text-sm">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>{zh ? "项目" : "Project"}</TableHead>
						<TableHead aria-sort={asc ? "ascending" : "descending"}>
							<Button
								variant="ghost"
								size="sm"
								onClick={() => {
									setAsc(!asc);
									setPage(0);
								}}
							>
								{zh ? "任务" : "Issues"} {asc ? "↑" : "↓"}
							</Button>
						</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{rows.map((item) => (
						<TableRow key={item.name}>
							<TableCell>{item.name}</TableCell>
							<TableCell>{item.count}</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
			<div className="flex flex-wrap items-center justify-between gap-2">
				<Button
					size="sm"
					variant="outline"
					disabled={page === 0}
					onClick={() => {
						setPage(page - 1);
					}}
				>
					{zh ? "上一页" : "Back"}
				</Button>
				<span role="status">{page + 1} / 3</span>
				<Button
					size="sm"
					variant="outline"
					disabled={page === 2}
					onClick={() => {
						setPage(page + 1);
					}}
				>
					{zh ? "下一页" : "Next"}
				</Button>
			</div>
		</section>
	);
}
