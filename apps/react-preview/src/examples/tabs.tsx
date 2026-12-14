import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/react-ui/tabs";

export default function TabsExample({ chinese = false } = {}) {
	const periods = chinese ? ["日", "周", "月", "年"] : ["Day", "Week", "Month", "Year"];
	return (
		<section aria-label="Tabs examples" className="grid max-w-sm gap-4 p-6 text-sm">
			<Tabs defaultValue="overview" activationMode="manual">
				<TabsList aria-label="Project views" variant="capsule">
					<TabsTrigger value="overview">Overview</TabsTrigger>
					<TabsTrigger value="activity">Activity</TabsTrigger>
					<TabsTrigger value="locked" disabled>
						Locked
					</TabsTrigger>
				</TabsList>
				<TabsContent value="overview">Project milestones and open issues.</TabsContent>
				<TabsContent value="activity">Recent project updates and comments.</TabsContent>
				<TabsContent value="locked">This view is unavailable.</TabsContent>
			</Tabs>
			<Tabs defaultValue="0" className="min-w-0">
				<TabsList variant="line" aria-label={chinese ? "统计周期" : "Period"}>
					{periods.map((label, i) => (
						<TabsTrigger key={label} className="px-1" value={String(i)}>
							{label}
						</TabsTrigger>
					))}
				</TabsList>
				{periods.map((label, i) => (
					<TabsContent key={label} value={String(i)}>
						{[3, 14, 52, 608][i]} {chinese ? "项完成" : "completed"}
					</TabsContent>
				))}
			</Tabs>
		</section>
	);
}
