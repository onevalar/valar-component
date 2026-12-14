<script setup lang="ts">
import { computed } from "vue";
import {
	Breadcrumb,
	BreadcrumbEllipsis,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@valar/vue-ui/breadcrumb";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@valar/vue-ui/dropdown-menu";
import {
	buildBreadcrumbJsonLd,
	collapseBreadcrumbs,
	type CrumbItem,
} from "../../../groups/actions/data";
import ActionIcon from "./ActionIcon.vue";

const props = withDefaults(
	defineProps<{
		items: CrumbItem[];
		maxItems?: number;
		truncate?: boolean;
	}>(),
	{ truncate: true },
);

const emit = defineEmits<{ navigate: [item: CrumbItem] }>();

const parts = computed(() => collapseBreadcrumbs(props.items, props.maxItems));
const jsonLd = computed(() => buildBreadcrumbJsonLd(props.items));
const lastId = computed(() => props.items[props.items.length - 1]?.id);
</script>

<template>
	<span v-if="items.length === 0" class="act-meta">暂无路径层级</span>
	<Breadcrumb v-else aria-label="文件导航" class="act-bc-nav">
		<component :is="'script'" v-if="jsonLd" type="application/ld+json">{{ jsonLd }}</component>
		<BreadcrumbList>
			<template v-for="(item, i) in parts.leading" :key="item.id">
				<BreadcrumbSeparator v-if="i > 0" />
				<BreadcrumbItem>
					<BreadcrumbPage
						v-if="item.id === lastId || !item.href"
						class="act-bc-page"
						:title="item.label"
					>
						<ActionIcon v-if="item.icon" :name="item.icon" />
						<span :class="truncate ? 'act-bc-truncate' : undefined">{{ item.label }}</span>
					</BreadcrumbPage>
					<BreadcrumbLink
						v-else
						class="act-bc-link"
						:href="item.href"
						:title="item.label"
						@click.prevent="emit('navigate', item)"
					>
						<ActionIcon v-if="item.icon" :name="item.icon" />
						<span :class="truncate ? 'act-bc-truncate' : undefined">{{ item.label }}</span>
					</BreadcrumbLink>
				</BreadcrumbItem>
			</template>

			<template v-if="parts.collapsed.length > 0">
				<BreadcrumbSeparator />
				<BreadcrumbItem>
					<DropdownMenu>
						<DropdownMenuTrigger as-child>
							<button
								type="button"
								class="act-bc-menu-trigger"
								aria-label="展开折叠的路径层级"
							>
								<BreadcrumbEllipsis label="展开折叠的路径层级" />
							</button>
						</DropdownMenuTrigger>
						<DropdownMenuContent side="bottom" align="start" :side-offset="4">
							<DropdownMenuItem
								v-for="item in parts.collapsed"
								:key="item.id"
								class="act-bc-dropdown-item"
								@select="emit('navigate', item)"
							>
								<ActionIcon v-if="item.icon" :name="item.icon" />
								<span>{{ item.label }}</span>
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</BreadcrumbItem>
			</template>

			<template v-for="item in parts.trailing" :key="item.id">
				<BreadcrumbSeparator />
				<BreadcrumbItem>
					<BreadcrumbPage
						v-if="item.id === lastId || !item.href"
						class="act-bc-page"
						:title="item.label"
					>
						<ActionIcon v-if="item.icon" :name="item.icon" />
						<span :class="truncate ? 'act-bc-truncate' : undefined">{{ item.label }}</span>
					</BreadcrumbPage>
					<BreadcrumbLink
						v-else
						class="act-bc-link"
						:href="item.href"
						:title="item.label"
						@click.prevent="emit('navigate', item)"
					>
						<ActionIcon v-if="item.icon" :name="item.icon" />
						<span :class="truncate ? 'act-bc-truncate' : undefined">{{ item.label }}</span>
					</BreadcrumbLink>
				</BreadcrumbItem>
			</template>
		</BreadcrumbList>
	</Breadcrumb>
</template>
