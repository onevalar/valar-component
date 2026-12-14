<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import {
	CodeBlock as ValarCodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockFooter,
	CodeBlockHeader,
	CodeBlockTitle,
} from "@valar/vue-ui/code-block";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@valar/vue-ui/collapsible";
import { Progress } from "@valar/vue-ui/progress";
import { StaticSparkline } from "@valar/vue-ui/sparkline";
import {
	Table as ValarTable,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@valar/vue-ui/table";
import { WaffleChart } from "@valar/vue-ui/waffle-chart";
import { onMounted, onUnmounted, ref } from "vue";
import { demo, log, reference } from "../../../fixture";
import {
	CHART_DATA,
	CONTRIBUTION_DATA,
	FILE_TREE_DATA,
	SAMPLE_CODE,
	SCROLL_SECTIONS,
	TABLE_ROWS,
	computeScrollPercent,
	formatUSD,
	getCase,
	getWaffleSummary,
	prefersReducedMotion,
} from "../../../groups/data/data";
import "../../../groups/data/style.css";
import IconiqCodeBlock from "./CodeBlock.vue";
import ContributionGraph from "./ContributionGraph.vue";
import DataChart from "./DataChart.vue";
import DataTable from "./DataTable.vue";
import FileTree from "./FileTree.vue";
import ScrollProgress from "./ScrollProgress.vue";

const activeCase = getCase();
const chartMode = ref<"bar" | "line">(activeCase === "line" ? "line" : "bar");
const collapsibleOpen = ref(true);
const scrollBox = ref<HTMLDivElement | null>(null);
const refPct = ref(0);

const spPosition =
	activeCase === "left" ? "left" : activeCase === "no-label" ? "bottom-right" : "right";
const spShowLabel = activeCase !== "no-label";

let removeRefScroll: (() => void) | null = null;
onMounted(() => {
	if (demo === "scroll-progress" && reference && scrollBox.value) {
		const el = scrollBox.value;
		const update = () => {
			refPct.value = Math.round(computeScrollPercent(el));
		};
		update();
		el.addEventListener("scroll", update, { passive: true });
		removeRefScroll = () => el.removeEventListener("scroll", update);
	}
});
onUnmounted(() => removeRefScroll?.());

function jumpTo(ratio: number) {
	const el = scrollBox.value;
	if (!el) return;
	const max = el.scrollHeight - el.clientHeight;
	el.scrollTo({
		top: Math.round(max * ratio),
		behavior: prefersReducedMotion() ? "instant" : "smooth",
	});
	log("scroll", Math.round(ratio * 100));
}

const isPlainCode = activeCase === "plain";
const isEmptyCode = activeCase === "empty";
const codeValue = isEmptyCode ? "" : SAMPLE_CODE;
const codeDisplayValue = codeValue || "// empty";
const codeLineCount = codeValue ? codeValue.split("\n").length : 0;

function onCodeCopy(code: string) {
	log("copy", `${code.length} chars`);
}
</script>

<template>
	<!-- 1. Charts -->
	<template v-if="demo === 'charts'">
		<template v-if="reference">
			<p v-if="activeCase === 'empty'" class="dg-muted">无趋势数据</p>
			<div v-else class="dg-root" style="align-items: center">
				<StaticSparkline :values="CHART_DATA.map((d) => d.desktop)" style="width: 168px; height: 72px" />
				<span class="dg-muted">StaticSparkline（Desktop 6 月趋势）</span>
			</div>
		</template>
		<div v-else class="dg-root">
			<div v-if="activeCase !== 'empty'" class="dg-toolbar">
				<span class="dg-muted">Monthly traffic</span>
				<div class="dg-btn-group">
					<Button
						size="xs"
						:variant="chartMode === 'bar' ? 'secondary' : 'outline'"
						:aria-pressed="chartMode === 'bar'"
						@click="
							chartMode = 'bar';
							log('mode', 'bar');
						"
					>
						Bar
					</Button>
					<Button
						size="xs"
						:variant="chartMode === 'line' ? 'secondary' : 'outline'"
						:aria-pressed="chartMode === 'line'"
						@click="
							chartMode = 'line';
							log('mode', 'line');
						"
					>
						Line
					</Button>
				</div>
			</div>
			<DataChart
				:data="activeCase === 'empty' ? [] : CHART_DATA"
				:mode="chartMode"
				@select="(d) => log('select', d.month, d.desktop, d.mobile)"
				@toggle-series="(k, v) => log('series', k, v)"
			/>
		</div>
	</template>

	<!-- 2. Contribution Graph -->
	<template v-else-if="demo === 'contribution-graph'">
		<template v-if="reference">
			<p v-if="activeCase === 'empty'" class="dg-muted">无贡献分布</p>
			<div v-else class="dg-root" style="align-items: center">
				<div class="dg-waffle-box">
					<WaffleChart :data="getWaffleSummary(CONTRIBUTION_DATA)" label="贡献强度占比" />
				</div>
				<span class="dg-muted">WaffleChart（按 0–4 级天数占比）</span>
			</div>
		</template>
		<div v-else class="dg-root">
			<ContributionGraph
				:data="activeCase === 'empty' ? [] : CONTRIBUTION_DATA"
				:block-size="activeCase === 'minimal' ? 10 : 12"
				:block-margin="activeCase === 'minimal' ? 3 : 4"
				:hide-month-labels="activeCase === 'minimal'"
				@select="(a) => log('select', a.date, a.count)"
			/>
		</div>
	</template>

	<!-- 3. Table -->
	<template v-else-if="demo === 'table'">
		<div v-if="reference" class="dg-root">
			<ValarTable>
				<TableHeader>
					<TableRow>
						<TableHead>Customer</TableHead>
						<TableHead>Status</TableHead>
						<TableHead class="text-right">Amount</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					<TableRow v-if="activeCase === 'empty'">
						<TableCell colspan="3" class="text-center text-muted-foreground">No invoices found.</TableCell>
					</TableRow>
					<TableRow v-for="r in activeCase === 'empty' ? [] : TABLE_ROWS.slice(0, 4)" :key="r.id">
						<TableCell>{{ r.customer }}</TableCell>
						<TableCell>{{ r.status }}</TableCell>
						<TableCell class="text-right">{{ formatUSD(r.amount) }}</TableCell>
					</TableRow>
				</TableBody>
			</ValarTable>
		</div>
		<DataTable
			v-else
			:rows="activeCase === 'empty' ? [] : TABLE_ROWS"
			:compact="activeCase === 'compact'"
			:loading="activeCase === 'loading'"
			@sort="(k, d) => log('sort', k, d)"
			@select-change="(ids) => log('select', ids)"
			@page-change="(p) => log('page', p)"
		/>
	</template>

	<!-- 4. File Tree -->
	<template v-else-if="demo === 'file-tree'">
		<div v-if="reference" class="dg-root">
			<Collapsible
				:open="collapsibleOpen"
				@update:open="
					(v) => {
						collapsibleOpen = v;
						log('expand', 'src/components', v);
					}
				"
			>
				<CollapsibleTrigger as-child>
					<Button variant="outline" size="sm" class="w-full justify-between">
						<span>src/components</span>
						<span>{{ collapsibleOpen ? "−" : "+" }}</span>
					</Button>
				</CollapsibleTrigger>
				<CollapsibleContent>
					<div style="display: flex; flex-direction: column; gap: 4px; padding: 8px 12px">
						<span>Button.tsx</span>
						<span>Table.tsx</span>
					</div>
				</CollapsibleContent>
			</Collapsible>
		</div>
		<FileTree
			v-else
			:items="FILE_TREE_DATA"
			:selection-mode="activeCase === 'multi' ? 'multiple' : 'single'"
			:initial-query="activeCase === 'empty' ? 'zzzz-missing' : ''"
			@expand="(id, exp) => log('expand', id, exp)"
			@select-change="(ids) => log('select', ids)"
			@search="(q) => log('search', q)"
		/>
	</template>

	<!-- 5. Code Block -->
	<template v-else-if="demo === 'code-block'">
		<div v-if="reference" class="dg-root">
			<ValarCodeBlock size="sm">
				<CodeBlockHeader v-if="!isPlainCode">
					<CodeBlockTitle>useScroll.ts</CodeBlockTitle>
					<CodeBlockActions>
						<CodeBlockCopyButton :value="codeValue" @click="onCodeCopy(codeValue)" />
					</CodeBlockActions>
				</CodeBlockHeader>
				<CodeBlockContent :code="codeDisplayValue" :line-numbers="!isPlainCode" />
				<CodeBlockFooter>TS · {{ codeLineCount }} lines</CodeBlockFooter>
			</ValarCodeBlock>
		</div>
		<div v-else class="dg-root">
			<IconiqCodeBlock
				:code="codeValue"
				language="ts"
				:filename="isPlainCode ? undefined : 'useScroll.ts'"
				:show-line-numbers="!isPlainCode"
				:highlight-lines="isEmptyCode || isPlainCode ? [] : [4, 5]"
				@copy="onCodeCopy"
			/>
		</div>
	</template>

	<!-- 6. Scroll Progress -->
	<template v-else-if="demo === 'scroll-progress'">
		<div v-if="reference" class="dg-root">
			<div class="dg-toolbar">
				<span class="dg-muted">Progress: {{ refPct }}%</span>
				<div class="dg-btn-group">
					<Button v-for="r in [0, 0.5, 1]" :key="r" size="xs" variant="outline" @click="jumpTo(r)">
						{{ Math.round(r * 100) }}%
					</Button>
				</div>
			</div>
			<Progress :value="refPct" aria-label="Scroll progress" />
			<div ref="scrollBox" class="dg-scroll-box" style="height: 170px; padding: 12px 14px" tabindex="0">
				<section v-for="s in SCROLL_SECTIONS" :key="s.heading" class="dg-scroll-section">
					<h3>{{ s.heading }}</h3>
					<p>{{ s.body }}</p>
				</section>
			</div>
		</div>
		<div v-else class="dg-root">
			<div class="dg-toolbar">
				<span class="dg-muted">Article scroll</span>
				<div class="dg-btn-group">
					<Button v-for="r in [0, 0.5, 1]" :key="r" size="xs" variant="outline" @click="jumpTo(r)">
						{{ Math.round(r * 100) }}%
					</Button>
				</div>
			</div>
			<div class="dg-scroll-stage">
				<div
					ref="scrollBox"
					class="dg-scroll-box"
					:data-side="spPosition === 'left' ? 'left' : 'right'"
					tabindex="0"
					aria-label="Scrollable article"
				>
					<section v-for="s in SCROLL_SECTIONS" :key="s.heading" class="dg-scroll-section">
						<h3>{{ s.heading }}</h3>
						<p>{{ s.body }}</p>
					</section>
				</div>
				<ScrollProgress
					:container="scrollBox"
					:position="spPosition"
					:tick-count="28"
					:show-label="spShowLabel"
				/>
			</div>
		</div>
	</template>

	<p v-else class="dg-muted">Unknown demo: {{ demo }}</p>
</template>
