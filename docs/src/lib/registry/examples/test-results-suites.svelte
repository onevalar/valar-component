<script lang="ts">
	import CheckIcon from "@lucide/svelte/icons/check";
	import CircleDashedIcon from "@lucide/svelte/icons/circle-dashed";
	import FileCodeIcon from "@lucide/svelte/icons/file-code";
	import FlaskConicalIcon from "@lucide/svelte/icons/flask-conical";
	import XIcon from "@lucide/svelte/icons/x";
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";

	let {
		ran = "Ran",
		logsInWithValidCredentials = "logs in with valid credentials",
		rejectsAnInvalidPassword = "rejects an invalid password",
		refreshesAnExpiredToken = "refreshes an expired token",
		createsAUser = "creates a user",
		updatesAUserProfile = "updates a user profile",
		deletesAUser = "deletes a user",
		connectsToTheDatabase = "connects to the database",
		timesOutASlowQuery = "times out a slow query",
		testCount = "{count} tests",
		failedCount = "{count} failed",
		skippedCount = "{count} skipped",
		skippedTest = "Skipped {name}",
		listSeparator = ", ",
	} = $props();

	type Test = {
		name: string;
		status: "passed" | "failed" | "skipped";
		error?: string;
	};

	const suites: { name: string; tests: Test[] }[] = $derived([
		{
			name: "auth.test.ts",
			tests: [
				{ name: logsInWithValidCredentials, status: "passed" },
				{ name: rejectsAnInvalidPassword, status: "passed" },
				{ name: refreshesAnExpiredToken, status: "passed" },
			],
		},
		{
			name: "user-api.test.ts",
			tests: [
				{ name: createsAUser, status: "passed" },
				{
					name: updatesAUserProfile,
					status: "failed",
					error: `Expected status 200, received 500

  at Object.<anonymous> (src/user-api.test.ts:45:12)`,
				},
				{ name: deletesAUser, status: "skipped" },
			],
		},
		{
			name: "db.test.ts",
			tests: [
				{ name: connectsToTheDatabase, status: "passed" },
				{
					name: timesOutASlowQuery,
					status: "failed",
					error: `Exceeded timeout of 5000 ms for a test.

  at Object.<anonymous> (src/db.test.ts:22:3)`,
				},
			],
		},
	]);

	function countTests(tests: Test[]) {
		return {
			total: tests.length,
			failed: tests.filter((test) => test.status === "failed").length,
			skipped: tests.filter((test) => test.status === "skipped").length,
		};
	}

	function formatCounts({ total, failed, skipped }: ReturnType<typeof countTests>) {
		return [
			testCount.replace("{count}", () => String(total)),
			failed > 0 && failedCount.replace("{count}", () => String(failed)),
			skipped > 0 && skippedCount.replace("{count}", () => String(skipped)),
		]
			.filter(Boolean)
			.join(listSeparator);
	}

	const summary = $derived(countTests(suites.flatMap((suite) => suite.tests)));
</script>

{#snippet testRow(test: Test)}
	{#if test.status === "failed"}
		<Trace.Collapsible>
			<Trace.CollapsibleTrigger>
				<Trace.Line status="error">
					<Trace.Icon>
						<XIcon />
					</Trace.Icon>
					<Trace.Title>{test.name}</Trace.Title>
				</Trace.Line>
			</Trace.CollapsibleTrigger>
			<Trace.CollapsibleContent>
				<CodeBlock.Root size="sm">
					<CodeBlock.Content wrap class="max-h-64" code={test.error ?? ""} />
				</CodeBlock.Root>
			</Trace.CollapsibleContent>
		</Trace.Collapsible>
	{:else}
		<Trace.Line>
			<Trace.Icon>
				{#if test.status === "skipped"}
					<CircleDashedIcon />
				{:else}
					<CheckIcon />
				{/if}
			</Trace.Icon>
			<Trace.Title>
				{test.status === "skipped" ? skippedTest.replace("{name}", () => test.name) : test.name}
			</Trace.Title>
		</Trace.Line>
	{/if}
{/snippet}

<Trace.Root class="max-w-sm">
	<Trace.Collapsible open>
		<Trace.CollapsibleTrigger>
			<Trace.Line status={summary.failed > 0 ? "error" : undefined}>
				<Trace.Icon>
					<FlaskConicalIcon />
				</Trace.Icon>
				<Trace.Title>{ran} {formatCounts(summary)}</Trace.Title>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent>
			<Trace.Root>
				{#each suites as suite, suiteIndex (suiteIndex)}
					{@const counts = countTests(suite.tests)}
					<Trace.Collapsible open={counts.failed > 0}>
						<Trace.CollapsibleTrigger>
							<Trace.Line status={counts.failed > 0 ? "error" : undefined}>
								<Trace.Icon>
									<FileCodeIcon />
								</Trace.Icon>
								<Trace.Title>
									{suite.name}, {formatCounts(counts)}
								</Trace.Title>
							</Trace.Line>
						</Trace.CollapsibleTrigger>
						<Trace.CollapsibleContent>
							<Trace.Root>
								{#each suite.tests as test, testIndex (testIndex)}
									{@render testRow(test)}
								{/each}
							</Trace.Root>
						</Trace.CollapsibleContent>
					</Trace.Collapsible>
				{/each}
			</Trace.Root>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
</Trace.Root>
