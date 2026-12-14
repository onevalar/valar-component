<script setup lang="ts">
import { computed, ref } from "vue";
import { Alert as RefAlert, AlertTitle as RefAlertTitle, AlertDescription as RefAlertDescription } from "@valar/vue-ui/alert";
import { Avatar as RefAvatar, AvatarImage as RefAvatarImage, AvatarFallback as RefAvatarFallback, AvatarBadge as RefAvatarBadge, AvatarGroup as RefAvatarGroup, AvatarGroupCount as RefAvatarGroupCount } from "@valar/vue-ui/avatar";
import { Badge as RefBadge } from "@valar/vue-ui/badge";
import { Button as RefButton } from "@valar/vue-ui/button";
import { Progress as RefProgress } from "@valar/vue-ui/progress";
import { Separator as RefSeparator } from "@valar/vue-ui/separator";
import { Skeleton as RefSkeleton } from "@valar/vue-ui/skeleton";
import { Spinner as RefSpinner } from "@valar/vue-ui/spinner";
import { demo, log, reference } from "../../../fixture";
import {
	AVATAR_PHOTOS,
	BROKEN_FAVICON_URL,
	currentCase,
	FAVICON_FALLBACK_CHAIN,
	FAVICON_SITES,
	INITIAL_DISMISSIBLE_TAGS,
	STATUS_DOT_STATES,
	STATUS_DOT_TONES,
	type StatusDotState,
} from "../../../groups/status/data";
import "../../../groups/status/status.css";
import ValarAlert, { type AlertAppearance } from "./ValarAlert.vue";
import ValarAvatar from "./ValarAvatar.vue";
import ValarBadge from "./ValarBadge.vue";
import ValarBanner from "./ValarBanner.vue";
import ValarVerifiedBadge from "./ValarVerifiedBadge.vue";
import ValarStatusDot from "./ValarStatusDot.vue";
import ValarSkeleton from "./ValarSkeleton.vue";
import ValarSpinner from "./ValarSpinner.vue";
import ValarProgress from "./ValarProgress.vue";
import ValarSeparator from "./ValarSeparator.vue";
import ValarFaviconBadge from "./ValarFaviconBadge.vue";

const refProgress = ref(64);
const appearances: AlertAppearance[] = ["default", "success", "info", "warning", "destructive"];
const appearance = ref<AlertAppearance>("success");
const alertOpen = ref(true);
const toastKey = ref(1);
const toastOpen = ref(true);
const tags = ref([...INITIAL_DISMISSIBLE_TAGS]);
const bannerOpen = ref(true);
const bannerKey = ref(1);
const dotState = ref<StatusDotState>("BUILDING");
const spinnerVariants = ["ring", "dots", "matrix"] as const;
const spinnerVar = ref<"ring" | "dots" | "matrix">("matrix");
const progressVal = ref<number | null>(64);
const siteIndex = ref(0);
const faviconSites = [...FAVICON_SITES];
const currentSite = computed(() => faviconSites[siteIndex.value]);
</script>

<template>
	<template v-if="reference">
		<div v-if="demo === 'alert'" class="vs-stage">
			<RefAlert>
				<RefAlertTitle>现有 Valar Alert</RefAlertTitle>
				<RefAlertDescription>仅支持默认与 destructive 静态样式，不含定时与关闭。</RefAlertDescription>
			</RefAlert>
		</div>
		<div v-else-if="demo === 'avatar'" class="vs-stage">
			<div class="vs-row-center">
				<RefAvatarGroup>
					<RefAvatar>
						<RefAvatarImage :src="AVATAR_PHOTOS.lin" alt="Lin Chen" />
						<RefAvatarFallback>LC</RefAvatarFallback>
						<RefAvatarBadge />
					</RefAvatar>
					<RefAvatar>
						<RefAvatarFallback>ML</RefAvatarFallback>
					</RefAvatar>
					<RefAvatarGroupCount>+4</RefAvatarGroupCount>
				</RefAvatarGroup>
			</div>
		</div>
		<div v-else-if="demo === 'badge'" class="vs-stage">
			<div class="vs-row-center">
				<RefBadge>Default</RefBadge>
				<RefBadge variant="secondary">Secondary</RefBadge>
				<RefBadge variant="outline">Outline</RefBadge>
				<RefBadge variant="label" label-color="#22c55e">Synced</RefBadge>
			</div>
		</div>
		<div v-else-if="demo === 'banner'" class="vs-stage">
			<RefAlert>
				<RefAlertTitle>尚无独立 Banner</RefAlertTitle>
				<RefAlertDescription>右栏以现有 Alert 参照，不含光晕扫描与胶囊变形。</RefAlertDescription>
			</RefAlert>
		</div>
		<div v-else-if="demo === 'verified-badge'" class="vs-stage">
			<div class="vs-row-center">
				<RefBadge variant="secondary">已认证 · 现有 Badge 参照</RefBadge>
			</div>
		</div>
		<div v-else-if="demo === 'status-dot'" class="vs-stage">
			<div class="vs-row-center">
				<RefBadge variant="label" label-color="#f59e0b">Building</RefBadge>
				<RefBadge variant="label" label-color="#10b981">Ready</RefBadge>
				<RefBadge variant="label" label-color="#ef4444">Error</RefBadge>
			</div>
		</div>
		<div v-else-if="demo === 'skeleton'" class="vs-stage">
			<div class="vs-skeleton-card">
				<RefSkeleton style="width: 40px; height: 40px; border-radius: 9999px; flex-shrink: 0" />
				<div class="vs-col">
					<RefSkeleton style="height: 12px; width: 70%" />
					<RefSkeleton style="height: 12px; width: 50%" />
				</div>
			</div>
		</div>
		<div v-else-if="demo === 'spinner'" class="vs-stage">
			<div class="vs-row-center">
				<RefSpinner />
				<span class="vs-label">现有单一旋转图标</span>
			</div>
		</div>
		<div v-else-if="demo === 'progress'" class="vs-stage">
			<RefProgress :value="refProgress" />
			<div class="vs-row-center">
				<RefButton variant="outline" size="sm" @click="refProgress = Math.max(0, refProgress - 20)">-20%</RefButton>
				<RefButton variant="outline" size="sm" @click="refProgress = Math.min(100, refProgress + 20)">+20%</RefButton>
			</div>
		</div>
		<div v-else-if="demo === 'separator'" class="vs-stage">
			<div class="vs-col">
				<span class="vs-label">现有单线 Separator</span>
				<RefSeparator />
				<div class="vs-row-center">
					<span>概览</span>
					<RefSeparator orientation="vertical" style="height: 16px" />
					<span>设置</span>
				</div>
			</div>
		</div>
		<div v-else-if="demo === 'favicon-badge'" class="vs-stage">
			<div class="vs-row-center">
				<RefAvatar>
					<RefAvatarImage :src="FAVICON_SITES[0].faviconUrl" alt="Linear" />
					<RefAvatarFallback>LI</RefAvatarFallback>
				</RefAvatar>
				<span>Linear</span>
			</div>
		</div>
	</template>

	<template v-else>
		<template v-if="demo === 'alert'">
			<div v-if="currentCase === 'toast'" class="vs-stage">
				<div class="vs-row">
					<button type="button" class="vs-btn" @click="toastKey++; toastOpen = true; log('open', 'toast')">
						触发倒计时 Toast (4s)
					</button>
				</div>
				<ValarAlert
					:key="toastKey"
					appearance="info"
					variant="toast"
					dismissible
					:timeout="4000"
					v-model:open="toastOpen"
					title="部署已完成"
					description="悬停或聚焦此提示会暂停 4 秒自动关闭。"
					@update:open="(v) => !v && log('openChange', false)"
					@dismiss="log('dismiss', 'toast')"
				/>
			</div>
			<div v-else-if="currentCase === 'static'" class="vs-stage">
				<ValarAlert
					appearance="warning"
					:dismissible="false"
					title="配额即将耗尽"
					description="本月构建额度已使用 92%，请尽快升级套餐。"
				>
					<template #action>
						<button type="button" class="vs-btn vs-btn-sm" @click="log('action', 'upgrade')">升级套餐</button>
					</template>
				</ValarAlert>
			</div>
			<div v-else class="vs-stage">
				<div class="vs-row">
					<button
						v-for="item in appearances"
						:key="item"
						type="button"
						class="vs-btn vs-btn-sm"
						:aria-pressed="appearance === item"
						@click="appearance = item; alertOpen = true; log('appearance', item)"
					>
						{{ item }}
					</button>
				</div>
				<ValarAlert
					v-if="alertOpen"
					:appearance="appearance"
					dismissible
					v-model:open="alertOpen"
					:title="`同步状态：${appearance}`"
					description="点击右侧 × 或按 Esc 关闭此提示。"
					@dismiss="log('dismiss', appearance)"
				/>
				<div v-else class="vs-row">
					<button type="button" class="vs-btn" @click="alertOpen = true; log('reopen', appearance)">
						重新显示提示
					</button>
				</div>
			</div>
		</template>

		<template v-else-if="demo === 'avatar'">
			<div v-if="currentCase === 'fallback'" class="vs-stage">
				<div class="vs-row-center">
					<ValarAvatar :src="AVATAR_PHOTOS.broken" name="Lin Chen" size="lg" tooltip="Lin Chen · 自动首字母" />
					<ValarAvatar name="Maya Lin" size="lg" tooltip="Maya Lin · 无图片" />
					<ValarAvatar name="Valar" size="lg" tooltip="单词首双字" />
					<ValarAvatar size="lg" tooltip="空名称回退 ?" />
				</div>
			</div>
			<div v-else-if="currentCase === 'sizes'" class="vs-stage">
				<div class="vs-row-center">
					<ValarAvatar :src="AVATAR_PHOTOS.lin" name="Lin Chen" size="sm" tooltip="小号 · 在线" badge="online" badge-label="在线" />
					<ValarAvatar :src="AVATAR_PHOTOS.maya" name="Maya Lin" size="default" tooltip="默认 · 离开" badge="away" badge-label="离开" />
					<ValarAvatar :src="AVATAR_PHOTOS.kai" name="Kai Wu" size="lg" tooltip="大号 · 忙碌" badge="busy" badge-label="忙碌" />
					<ValarAvatar name="Alex Zhou" size="lg" tooltip="大号 · 离线" badge="offline" badge-label="离线" />
				</div>
			</div>
			<div v-else class="vs-stage">
				<div class="vs-row-center">
					<RefAvatarGroup class="vs-avatar-group">
						<ValarAvatar :src="AVATAR_PHOTOS.lin" name="Lin Chen" tooltip="Lin Chen · 在线" badge="online" badge-label="在线" />
						<ValarAvatar :src="AVATAR_PHOTOS.maya" name="Maya Lin" tooltip="Maya Lin · 离开" badge="away" badge-label="离开" />
						<ValarAvatar :src="AVATAR_PHOTOS.kai" name="Kai Wu" tooltip="Kai Wu · 忙碌" badge="busy" badge-label="忙碌" />
						<RefAvatarGroupCount>+4</RefAvatarGroupCount>
					</RefAvatarGroup>
				</div>
			</div>
		</template>

		<template v-else-if="demo === 'badge'">
			<div v-if="currentCase === 'dot'" class="vs-stage">
				<div class="vs-row-center">
					<ValarBadge variant="dot" color="success" size="sm">Online</ValarBadge>
					<ValarBadge variant="dot" color="warning" size="md">Building</ValarBadge>
					<ValarBadge variant="dot" color="error" size="lg">Incident</ValarBadge>
					<ValarBadge variant="dot" color="info" size="md" :animate="false">Static Dot</ValarBadge>
				</div>
			</div>
			<div v-else-if="currentCase === 'dismissible'" class="vs-stage">
				<div class="vs-row-center">
					<ValarBadge
						v-for="t in tags"
						:key="t.id"
						:color="t.color"
						:shimmer="false"
						dismissible
						:dismiss-label="`移除 ${t.label}`"
						@dismiss="tags = tags.filter((item) => item.id !== t.id); log('dismiss', t.id)"
					>
						{{ t.label }}
					</ValarBadge>
				</div>
				<div v-if="tags.length < INITIAL_DISMISSIBLE_TAGS.length" class="vs-row-center">
					<button type="button" class="vs-btn vs-btn-sm" @click="tags = [...INITIAL_DISMISSIBLE_TAGS]; log('reset', 'tags')">
						恢复标签
					</button>
				</div>
			</div>
			<div v-else class="vs-stage">
				<div class="vs-row-center">
					<ValarBadge color="info" clickable @activate="log('click', 'new-release')">New Release</ValarBadge>
					<ValarBadge color="success" clickable @activate="log('click', 'stable')">Stable</ValarBadge>
					<ValarBadge color="warning">Beta</ValarBadge>
					<ValarBadge variant="dot" color="purple">Synced</ValarBadge>
				</div>
			</div>
		</template>

		<template v-else-if="demo === 'banner'">
			<div v-if="currentCase === 'variants'" class="vs-stage">
				<ValarBanner
					variant="info"
					action-label="更新日志"
					action-href="#release-notes"
					:dismissible="false"
					@action="log('action', 'release-notes')"
				>
					v2.4 新版本已发布
				</ValarBanner>
				<ValarBanner variant="success" :dismissible="false">所有节点已恢复正常</ValarBanner>
				<ValarBanner variant="error" :dismissible="false">构建管道连接中断</ValarBanner>
			</div>
			<div v-else-if="currentCase === 'persistent'" class="vs-stage">
				<ValarBanner
					variant="info"
					action-label="立即订阅"
					morph-message="已订阅更新"
					:morph-duration="0"
					:dismissible="false"
					@action="log('action', 'subscribe')"
				>
					开启每周变更摘要推送
				</ValarBanner>
			</div>
			<div v-else class="vs-stage">
				<ValarBanner
					v-if="bannerOpen"
					:key="bannerKey"
					variant="default"
					action-label="应用更新"
					morph-message="更新已就绪"
					:morph-duration="1800"
					@action="log('action', 'apply')"
					@dismiss="bannerOpen = false; log('dismiss', 'banner')"
				>
					有新的界面主题包可应用
				</ValarBanner>
				<div v-else class="vs-row-center">
					<button type="button" class="vs-btn" @click="bannerKey++; bannerOpen = true; log('reopen', 'banner')">
						重新显示横幅
					</button>
				</div>
			</div>
		</template>

		<template v-else-if="demo === 'verified-badge'">
			<div v-if="currentCase === 'static'" class="vs-stage">
				<div class="vs-row-center">
					<ValarVerifiedBadge variant="static" tone="brand" size="sm" aria-label="小号认证" />
					<ValarVerifiedBadge variant="static" tone="brand" size="md" aria-label="中号认证" />
					<ValarVerifiedBadge variant="static" tone="gold" size="lg" aria-label="大号认证" />
					<ValarVerifiedBadge variant="static" tone="neutral" :size="34" aria-label="34px 认证" />
				</div>
			</div>
			<div v-else class="vs-stage">
				<div class="vs-row-center">
					<span class="vs-row">
						<strong>Valar Team</strong>
						<ValarVerifiedBadge tone="brand" aria-label="官方认证" />
					</span>
					<span class="vs-row">
						<strong>Enterprise</strong>
						<ValarVerifiedBadge tone="gold" aria-label="企业认证" />
					</span>
					<span class="vs-row">
						<strong>Archive</strong>
						<ValarVerifiedBadge tone="neutral" aria-label="归档认证" />
					</span>
				</div>
			</div>
		</template>

		<template v-else-if="demo === 'status-dot'">
			<div v-if="currentCase === 'tones'" class="vs-stage">
				<div class="vs-row-center">
					<ValarStatusDot v-for="t in STATUS_DOT_TONES" :key="t" :tone="t" show-label size="md" />
				</div>
				<div class="vs-row-center">
					<ValarStatusDot tone="active" size="sm" show-label label="Small" />
					<ValarStatusDot tone="active" size="md" show-label label="Medium" />
					<ValarStatusDot tone="active" size="lg" show-label label="Large" />
				</div>
			</div>
			<div v-else class="vs-stage">
				<div class="vs-row-center">
					<ValarStatusDot :state="dotState" show-label size="lg" />
				</div>
				<div class="vs-row-center">
					<button
						v-for="s in STATUS_DOT_STATES"
						:key="s"
						type="button"
						class="vs-btn vs-btn-sm"
						:aria-pressed="dotState === s"
						@click="dotState = s; log('state', s)"
					>
						{{ s }}
					</button>
				</div>
			</div>
		</template>

		<template v-else-if="demo === 'skeleton'">
			<div v-if="currentCase === 'fade'" class="vs-stage">
				<div class="vs-col">
					<ValarSkeleton variant="fade" :decorative="false" label="正在加载列表" />
					<ValarSkeleton variant="fade" rounded="lg" style="height: 32px" />
					<ValarSkeleton :animate="false" rounded="full" style="height: 12px; width: 66%" />
				</div>
			</div>
			<div v-else class="vs-stage">
				<div class="vs-skeleton-card">
					<ValarSkeleton rounded="full" style="width: 40px; height: 40px; flex-shrink: 0" />
					<div class="vs-col">
						<ValarSkeleton style="height: 12px; width: 68%" />
						<ValarSkeleton style="height: 12px; width: 48%" />
					</div>
					<ValarSkeleton rounded="lg" style="width: 72px; height: 32px; flex-shrink: 0" />
				</div>
			</div>
		</template>

		<template v-else-if="demo === 'spinner'">
			<div v-if="currentCase === 'sizes'" class="vs-stage">
				<div class="vs-row-center">
					<ValarSpinner variant="ring" size="sm" />
					<ValarSpinner variant="ring" size="md" />
					<ValarSpinner variant="ring" size="lg" />
				</div>
				<div class="vs-row-center">
					<ValarSpinner variant="dots" size="sm" />
					<ValarSpinner variant="dots" size="md" />
					<ValarSpinner variant="dots" size="lg" />
				</div>
				<div class="vs-row-center">
					<ValarSpinner variant="matrix" size="sm" />
					<ValarSpinner variant="matrix" size="md" />
					<ValarSpinner variant="matrix" size="lg" />
				</div>
			</div>
			<div v-else class="vs-stage">
				<div class="vs-row-center">
					<ValarSpinner :variant="spinnerVar" size="lg" />
				</div>
				<div class="vs-row-center">
					<button
						v-for="v in spinnerVariants"
						:key="v"
						type="button"
						class="vs-btn vs-btn-sm"
						:aria-pressed="spinnerVar === v"
						@click="spinnerVar = v; log('variant', v)"
					>
						{{ v }}
					</button>
				</div>
			</div>
		</template>

		<template v-else-if="demo === 'progress'">
			<div v-if="currentCase === 'indeterminate'" class="vs-stage">
				<ValarProgress label="同步索引" helper="正在计算依赖图" :value="null" tone="brand" />
				<div class="vs-row-center">
					<ValarProgress variant="circular" :value="null" size="sm" tone="brand" indeterminate-label="…" />
				</div>
			</div>
			<div v-else-if="currentCase === 'circular'" class="vs-stage">
				<div class="vs-row-center">
					<ValarProgress variant="circular" label="构建进度" :value="progressVal" size="md" tone="brand" />
				</div>
				<div class="vs-row-center">
					<button
						v-for="d in [-20, 20]"
						:key="d"
						type="button"
						class="vs-btn vs-btn-sm"
						@click="progressVal = Math.min(100, Math.max(0, (progressVal ?? 0) + d)); log('value', progressVal)"
					>
						{{ d > 0 ? `+${d}%` : `${d}%` }}
					</button>
				</div>
			</div>
			<div v-else class="vs-stage">
				<ValarProgress label="上传构件" helper="使用平滑过渡显示当前完成度" :value="progressVal" tone="success" />
				<div class="vs-row-center">
					<button
						v-for="n in [0, 35, 64, 100]"
						:key="n"
						type="button"
						class="vs-btn vs-btn-sm"
						:aria-pressed="progressVal === n"
						@click="progressVal = n; log('value', n)"
					>
						{{ n }}%
					</button>
				</div>
			</div>
		</template>

		<template v-else-if="demo === 'separator'">
			<div v-if="currentCase === 'vertical'" class="vs-stage">
				<div class="vs-row-center">
					<span>概览</span>
					<ValarSeparator orientation="vertical" :decorative="false" variant="line" />
					<span>日志</span>
					<ValarSeparator orientation="vertical" :decorative="false" variant="dashed" tone="brand" />
					<span>设置</span>
					<ValarSeparator orientation="vertical" :decorative="false" variant="dotted" tone="destructive" />
					<span>权限</span>
				</div>
			</div>
			<div v-else class="vs-stage">
				<div class="vs-col">
					<span class="vs-label">实线 · 默认</span>
					<ValarSeparator variant="line" tone="default" />
					<span class="vs-label">虚线 · 品牌</span>
					<ValarSeparator variant="dashed" tone="brand" />
					<span class="vs-label">点线 · 警示</span>
					<ValarSeparator variant="dotted" tone="destructive" />
					<ValarSeparator variant="dashed">或继续浏览</ValarSeparator>
				</div>
			</div>
		</template>

		<template v-else-if="demo === 'favicon-badge'">
			<div v-if="currentCase === 'fallback'" class="vs-stage">
				<div class="vs-row-center">
					<ValarFaviconBadge
						website="https://offline.invalid"
						:favicon-url="BROKEN_FAVICON_URL"
						label="加载失败"
						@error="log('error', 'offline.invalid')"
					/>
					<ValarFaviconBadge website="" label="空闲态" />
					<ValarFaviconBadge
						website="https://vercel.com"
						:candidates="FAVICON_FALLBACK_CHAIN"
						label="多源回退"
						@load="log('fallback-load', 'vercel')"
					/>
					<ValarFaviconBadge :website="FAVICON_SITES[0].website" :favicon-url="FAVICON_SITES[0].faviconUrl" />
				</div>
			</div>
			<div v-else class="vs-stage">
				<div class="vs-row-center">
					<ValarFaviconBadge
						:key="currentSite.id"
						:website="currentSite.website"
						:favicon-url="currentSite.faviconUrl"
						:label="currentSite.label"
						size="lg"
						@load="log('load', currentSite.id)"
					/>
				</div>
				<div class="vs-row-center">
					<button
						v-for="(s, i) in faviconSites"
						:key="s.id"
						type="button"
						class="vs-btn vs-btn-sm"
						:aria-pressed="siteIndex === i"
						@click="siteIndex = i; log('site', s.id)"
					>
						{{ s.label }}
					</button>
				</div>
			</div>
		</template>
	</template>
</template>
