<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@valar/vue-ui/button";
import { ButtonGroup, ButtonGroupText } from "@valar/vue-ui/button-group";
import { ToggleGroup, ToggleGroupItem } from "@valar/vue-ui/toggle-group";
import { Switch } from "@valar/vue-ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/vue-ui/tabs";
import {
	Breadcrumb,
	BreadcrumbEllipsis,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@valar/vue-ui/breadcrumb";
import { demo, disabled, empty, log, reference } from "../../../fixture";
import {
	buttonGroupActions,
	caseName,
	defaultBreadcrumbTrail,
	iconBarItems,
	segmentedOptions,
	tabItems,
	wait,
	type CrumbItem,
} from "../../../groups/actions/data";
import "../../../groups/actions/actions.css";
import ActionButton from "./ActionButton.vue";
import ActionIcon from "./ActionIcon.vue";
import AnimatedTabs from "./AnimatedTabs.vue";
import Breadcrumbs from "./Breadcrumbs.vue";
import FluxButton from "./FluxButton.vue";
import IconBar from "./IconBar.vue";
import RadialButton from "./RadialButton.vue";
import SegmentedControl from "./SegmentedControl.vue";
import ThemeToggle from "./ThemeToggle.vue";

const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
const themeSizes = ["sm", "md", "lg"] as const;

const saved = ref(false);
const period = ref("week");
const refBusy = ref(false);
const selectedIcon = ref<string | null>(caseName === "selected" ? "search" : null);
const isDark = ref(document.documentElement.classList.contains("dark"));
const activeTab = ref("overview");
const trail = ref<CrumbItem[]>(empty ? [] : defaultBreadcrumbTrail.slice());

const orientation = caseName === "vertical" ? "vertical" : "horizontal";
const tabVariant = caseName === "underline" ? "underline" : "pill";
const shouldFail = caseName === "error";
const isLoading = caseName === "loading";
const maxItems = caseName === "expanded" ? undefined : 3;

function toggleSaved() {
	saved.value = !saved.value;
	log("toggle", saved.value ? "已保存草稿" : "保存");
}

async function runFlux() {
	log("start", shouldFail ? "error" : "ok");
	await wait(450);
	if (shouldFail) {
		log("error", "模拟失败");
		throw new Error("simulated failure");
	}
	log("complete", "success");
}

async function runRefFlux() {
	refBusy.value = true;
	log("start", shouldFail ? "error" : "ok");
	await wait(450);
	refBusy.value = false;
	log(shouldFail ? "error" : "complete", shouldFail ? "模拟失败" : "success");
}

function onNavigateCrumb(item: CrumbItem) {
	const idx = trail.value.findIndex((t) => t.id === item.id);
	if (idx >= 0) {
		trail.value = trail.value.slice(0, idx + 1);
		log("navigate", item.id);
	}
}

function resetTrail() {
	trail.value = defaultBreadcrumbTrail.slice();
	log("reset", "trail");
}
</script>

<template>
	<!-- 1. Button -->
	<template v-if="demo === 'button'">
		<template v-if="reference">
			<div v-if="caseName === 'variants'" class="act-row">
				<Button v-for="v in variants" :key="v" :variant="v" size="sm" @click="log('click', v)">
					{{ v }}
				</Button>
			</div>
			<div v-else class="act-stack">
				<div class="act-row">
					<Button :disabled="disabled" @click="log('click', 'primary')">新建任务</Button>
					<Button variant="outline" :disabled="disabled" @click="toggleSaved">
						{{ saved ? "已保存草稿" : "保存" }}
					</Button>
				</div>
				<div class="act-row">
					<Button variant="secondary" size="sm" :disabled="disabled" @click="log('click', 'secondary')">次操作</Button>
					<Button variant="link" size="sm" :disabled="disabled" @click="log('click', 'link')">查看文档</Button>
				</div>
			</div>
		</template>
		<template v-else>
			<div v-if="caseName === 'variants'" class="act-row">
				<ActionButton v-for="v in variants" :key="v" :variant="v" size="sm" @click="log('click', v)">
					{{ v }}
				</ActionButton>
			</div>
			<div v-else class="act-stack">
				<div class="act-row">
					<ActionButton :disabled="disabled" icon="spark" @click="log('click', 'primary')">新建任务</ActionButton>
					<ActionButton variant="outline" :disabled="disabled" animate-size @click="toggleSaved">
						{{ saved ? "已保存草稿" : "保存" }}
					</ActionButton>
				</div>
				<div class="act-row">
					<ActionButton variant="secondary" size="sm" :disabled="disabled" @click="log('click', 'secondary')">次操作</ActionButton>
					<ActionButton variant="link" size="sm" :disabled="disabled" @click="log('click', 'link')">查看文档</ActionButton>
				</div>
			</div>
		</template>
	</template>

	<!-- 2. Button Group -->
	<template v-else-if="demo === 'button-group'">
		<div v-if="reference" class="act-stack">
			<ButtonGroup :orientation="orientation">
				<Button
					v-for="opt in segmentedOptions"
					:key="opt.value"
					:variant="period === opt.value ? 'secondary' : 'outline'"
					size="sm"
					:disabled="disabled || opt.disabled"
					@click="period = opt.value; log('change', opt.value)"
				>
					{{ opt.label }}
				</Button>
			</ButtonGroup>
			<ButtonGroup :orientation="orientation">
				<ButtonGroupText>操作</ButtonGroupText>
				<Button
					v-for="act in buttonGroupActions"
					:key="act.id"
					variant="outline"
					size="sm"
					:disabled="disabled"
					@click="log('click', act.id)"
				>
					{{ act.label }}
				</Button>
			</ButtonGroup>
		</div>
		<div v-else class="act-stack">
			<SegmentedControl
				aria-label="统计周期"
				name="period"
				:orientation="orientation"
				:disabled="disabled"
				:options="segmentedOptions"
				:value="period"
				@change="(next) => { period = next; log('change', next); }"
			/>
			<ButtonGroup :orientation="orientation" aria-label="快捷操作">
				<ButtonGroupText>操作</ButtonGroupText>
				<Button
					v-for="act in buttonGroupActions"
					:key="act.id"
					variant="outline"
					size="sm"
					:disabled="disabled"
					@click="log('click', act.id)"
				>
					{{ act.label }}
				</Button>
			</ButtonGroup>
		</div>
	</template>

	<!-- 3. Flux Button -->
	<template v-else-if="demo === 'flux-button'">
		<div v-if="reference" class="act-stack">
			<Button :disabled="disabled || refBusy" :aria-busy="refBusy || undefined" @click="runRefFlux">
				{{ refBusy ? "处理中…" : shouldFail ? "同步配置" : "部署发布" }}
			</Button>
			<span class="act-meta">现有 Button 无自动成功态与宽度过渡</span>
		</div>
		<div v-else class="act-stack">
			<FluxButton
				:disabled="disabled"
				:idle-label="shouldFail ? '同步配置' : '部署发布'"
				loading-label="处理中…"
				success-label="发布完成"
				:success-hold="900"
				:on-action="runFlux"
			/>
			<span class="act-meta">{{ shouldFail ? "点击后模拟失败并自动回退" : "空闲 → 加载 → 成功 → 回缩" }}</span>
		</div>
	</template>

	<!-- 4. Radial Button -->
	<template v-else-if="demo === 'radial-button'">
		<div v-if="reference" class="act-stack">
			<Button
				variant="outline"
				:disabled="disabled || isLoading"
				:aria-busy="isLoading || undefined"
				@click="log('click', 'radial')"
			>
				{{ isLoading ? "加载中…" : "立即体验" }}
			</Button>
			<span class="act-meta">现有 Button 仅底色切换，无径向扩散</span>
		</div>
		<div v-else class="act-stack">
			<RadialButton :disabled="disabled" :loading="isLoading" @click="log('click', 'radial')">
				{{ isLoading ? "加载中…" : "立即体验" }}
			</RadialButton>
			<span class="act-meta">{{ isLoading ? "aria-busy=true 且锁定交互" : "悬停或聚焦触发径向填充" }}</span>
		</div>
	</template>

	<!-- 5. Icon Bar -->
	<template v-else-if="demo === 'icon-bar'">
		<div v-if="reference" class="act-stack">
			<ToggleGroup
				type="single"
				variant="outline"
				:model-value="selectedIcon ?? ''"
				@update:model-value="(v) => { const next = (v as string) || null; selectedIcon = next; log('change', next ?? 'none'); }"
			>
				<ToggleGroupItem
					v-for="item in iconBarItems"
					:key="item.value"
					:value="item.value"
					:aria-label="item.label"
					:disabled="disabled || item.disabled"
				>
					<ActionIcon :name="item.icon" />
				</ToggleGroupItem>
			</ToggleGroup>
			<span class="act-meta">当前选中：{{ selectedIcon ?? "无" }}</span>
		</div>
		<div v-else class="act-stack">
			<IconBar
				:items="iconBarItems"
				:value="selectedIcon"
				:disabled="disabled"
				@change="(next) => { selectedIcon = next; log('change', next ?? 'none'); }"
			/>
			<span class="act-meta">当前选中：{{ selectedIcon ?? "无" }}</span>
		</div>
	</template>

	<!-- 6. Theme Toggle -->
	<template v-else-if="demo === 'theme-toggle'">
		<div v-if="reference" class="act-stack">
			<Switch
				aria-label="切换浅色与深色"
				:model-value="isDark"
				:disabled="disabled"
				@update:model-value="(next) => { const v = Boolean(next); isDark = v; log('change', v ? 'dark' : 'light'); }"
			/>
			<span class="act-meta">当前主题状态：{{ isDark ? "深色" : "浅色" }}</span>
		</div>
		<div v-else-if="caseName === 'sizes'" class="act-row">
			<ThemeToggle
				v-for="sz in themeSizes"
				:key="sz"
				:size="sz"
				:aria-label="`切换主题 ${sz}`"
				:pressed="isDark"
				@change="(next) => { isDark = next; log('change', `${sz}:${next ? 'dark' : 'light'}`); }"
			/>
		</div>
		<div v-else class="act-stack">
			<ThemeToggle
				:disabled="disabled"
				:pressed="isDark"
				@change="(next) => { isDark = next; log('change', next ? 'dark' : 'light'); }"
			/>
			<span class="act-theme-preview">
				<ActionIcon :name="isDark ? 'moon' : 'sun'" />
				当前主题状态：{{ isDark ? "深色" : "浅色" }}
			</span>
		</div>
	</template>

	<!-- 7. Tabs -->
	<template v-else-if="demo === 'tabs'">
		<div v-if="reference" style="width: 100%">
			<Tabs
				:model-value="activeTab"
				:orientation="orientation"
				:disabled="disabled"
				@update:model-value="(next) => { activeTab = String(next); log('change', String(next)); }"
			>
				<TabsList :variant="tabVariant === 'underline' ? 'line' : 'default'">
					<TabsTrigger v-for="tab in tabItems" :key="tab.value" :value="tab.value" :disabled="disabled || tab.disabled">
						{{ tab.label }}
					</TabsTrigger>
				</TabsList>
				<TabsContent v-for="tab in tabItems" :key="tab.value" :value="tab.value">
					<div class="act-tabs-panel">
						<p class="act-tabs-panel-title">{{ tab.title }}</p>
						<p class="act-tabs-panel-body">{{ tab.body }}</p>
					</div>
				</TabsContent>
			</Tabs>
		</div>
		<AnimatedTabs
			v-else
			:items="tabItems"
			:value="activeTab"
			:variant="tabVariant"
			:orientation="orientation"
			:disabled="disabled"
			@change="(next) => { activeTab = next; log('change', next); }"
		/>
	</template>

	<!-- 8. Breadcrumbs -->
	<template v-else-if="demo === 'breadcrumbs'">
		<div v-if="reference" class="act-stack">
			<span v-if="trail.length === 0" class="act-meta">暂无路径层级</span>
			<Breadcrumb v-else>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink
							:href="trail[0].href"
							@click.prevent="trail = [trail[0]]; log('navigate', trail[0].id)"
						>
							{{ trail[0].label }}
						</BreadcrumbLink>
					</BreadcrumbItem>
					<template v-if="trail.length > 2">
						<BreadcrumbSeparator />
						<BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
					</template>
					<template v-if="trail.length > 1">
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbPage>{{ trail[trail.length - 1].label }}</BreadcrumbPage>
						</BreadcrumbItem>
					</template>
				</BreadcrumbList>
			</Breadcrumb>
			<Button variant="outline" size="sm" @click="resetTrail">重置路径</Button>
		</div>
		<div v-else class="act-stack">
			<Breadcrumbs :items="trail" :max-items="maxItems" truncate @navigate="onNavigateCrumb" />
			<ActionButton variant="outline" size="sm" @click="resetTrail">重置路径</ActionButton>
		</div>
	</template>
</template>
