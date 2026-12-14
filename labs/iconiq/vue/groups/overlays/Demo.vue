<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { ref } from "vue";
import { demo, disabled, log, reference } from "../../../fixture";
import {
	actionOptions,
	caseName,
	contextItems,
	drawerSteps,
	selectOptions,
	tooltipSides,
} from "../../../groups/overlays/data";
import "../../../groups/overlays/overlays.css";
import AlertDialogPort from "./AlertDialogPort.vue";
import ContextMenuPort from "./ContextMenuPort.vue";
import DialogPort from "./DialogPort.vue";
import DrawerPort from "./DrawerPort.vue";
import DropdownPort from "./DropdownPort.vue";
import HoverCardPort from "./HoverCardPort.vue";
import OverlaysReference from "./OverlaysReference.vue";
import PopoverPort from "./PopoverPort.vue";
import TooltipPort from "./TooltipPort.vue";

const guarded = ref(false);
const dialogOpen = ref(false);
const workspaceName = ref("Valar Overlays");
const draft = ref("");
const drawerOpen = ref(false);
const dropdownVal = ref("in-progress");
const popoverExpanded = ref(false);

const isConfirm = caseName === "confirm";
const isRight = caseName === "right";
const isAction = caseName === "action";
const isTop = caseName === "top";
</script>

<template>
	<OverlaysReference v-if="reference" />

	<div v-else-if="demo === 'alert-dialog'" class="iq-ov-stage">
		<AlertDialogPort
			:trigger-label="isConfirm ? '发布版本' : '删除工作区'"
			:title="isConfirm ? '确认发布 v2.4.0？' : '确认删除当前工作区？'"
			:description="
				isConfirm
					? '发布后所有成员将立即看到新版本。请先检查，再确认发布。'
					: '此操作不可撤销，关联的历史记录与配置将被永久清除。'
			"
			:media="isConfirm ? '✓' : '!'"
			:action-label="isConfirm ? (guarded ? '确认发布' : '检查并继续') : '永久删除'"
			:action-variant="isConfirm ? 'default' : 'destructive'"
			:close-on-action-click="!isConfirm || guarded"
			:disabled="disabled"
			@open-change="
				(next) => {
					if (!next) guarded = false;
					log('open', next);
				}
			"
			@cancel="log('cancel')"
			@action="
				() => {
					if (isConfirm && !guarded) {
						guarded = true;
						log('guard', '再次点击确认');
						return;
					}
					guarded = false;
					log('confirm', isConfirm ? 'publish' : 'delete');
				}
			"
		/>
		<p class="iq-ov-note">
			{{ isConfirm ? "非破坏确认（首次点击保持打开）" : "破坏性确认弹窗，点击遮罩不会关闭" }}
		</p>
	</div>

	<div v-else-if="demo === 'context-menu'" class="iq-ov-stage">
		<ContextMenuPort :items="contextItems" @select="(id) => log('select', id)">
			<strong>{{ contextItems.length ? "在此区域右键点击" : "空菜单目标区" }}</strong>
			<span class="iq-ov-note">
				{{ contextItems.length ? "或聚焦后按 Shift+F10" : "items 为空时不会弹出菜单" }}
			</span>
		</ContextMenuPort>
	</div>

	<div v-else-if="demo === 'dialog'" class="iq-ov-stage">
		<DialogPort
			v-model:open="dialogOpen"
			trigger-label="编辑工作区"
			title="工作区设置"
			description="修改名称后保存，按 Esc 或点击遮罩可关闭。"
			:disabled="disabled"
			@update:open="(next) => {
				if (next) draft = workspaceName;
				log('open', next);
			}"
		>
			<label class="iq-ov-field">
				<span>工作区名称</span>
				<input v-model="draft" class="iq-ov-input" />
			</label>
			<div class="iq-ov-footer">
				<Button
					variant="outline"
					@click="
						log('cancel');
						dialogOpen = false;
					"
				>
					取消
				</Button>
				<Button
					@click="
						workspaceName = draft;
						log('save', draft);
						dialogOpen = false;
					"
				>
					保存更改
				</Button>
			</div>
		</DialogPort>
		<p class="iq-ov-note">当前名称：{{ workspaceName }}</p>
	</div>

	<div v-else-if="demo === 'drawer'" class="iq-ov-stage">
		<DrawerPort
			v-model:open="drawerOpen"
			:direction="isRight ? 'right' : 'bottom'"
			:show-close-button="isRight"
			:trigger-label="isRight ? '打开右侧抽屉' : '打开底部抽屉'"
			:title="isRight ? '筛选面板' : '发布检查清单'"
			description="支持方向切换、内部滚动与拖拽关闭。"
			:disabled="disabled"
			@update:open="(next) => log('open', next)"
		>
			<div v-for="step in drawerSteps" :key="step.title" class="iq-ov-drawer-step">
				<strong>{{ step.title }}</strong>
				<span>{{ step.desc }}</span>
			</div>
			<template #footer>
				<Button
					variant="outline"
					@click="
						log('cancel');
						drawerOpen = false;
					"
				>
					取消
				</Button>
				<Button
					@click="
						log('confirm', isRight ? 'right' : 'bottom');
						drawerOpen = false;
					"
				>
					完成
				</Button>
			</template>
		</DrawerPort>
	</div>

	<div v-else-if="demo === 'dropdown'" class="iq-ov-stage">
		<DropdownPort
			:variant="isAction ? 'action' : 'select'"
			:options="isAction ? actionOptions : selectOptions"
			:value="isAction ? undefined : dropdownVal"
			:placeholder="isAction ? '更多操作' : '选择状态'"
			:disabled="disabled"
			@open-change="(next) => log('open', next)"
			@value-change="
				(val) => {
					dropdownVal = val;
					log('change', val);
				}
			"
			@action="(val) => log('action', val)"
		/>
		<p class="iq-ov-note">
			{{ isAction ? "动作模式：点击项直接触发事件" : `当前选中：${dropdownVal}` }}
		</p>
	</div>

	<div v-else-if="demo === 'hover-card'" class="iq-ov-stage">
		<HoverCardPort
			trigger-label="@valar-design"
			:side="isTop ? 'top' : 'bottom'"
			:open-delay="isTop ? 120 : 80"
			:close-delay="isTop ? 180 : 120"
			@open-change="(next) => log('open', next)"
		>
			<div class="iq-ov-card-meta">
				<span class="iq-ov-avatar">V</span>
				<div>
					<strong style="display: block; font-size: 13px">Valar Design</strong>
					<span class="iq-ov-note">三框架一致交互规范</span>
				</div>
			</div>
			<p class="iq-ov-desc" style="margin-bottom: 8px">
				鼠标跨过触发器与浮卡间隙时保持开启，聚焦内部按钮亦不会收起。
			</p>
			<Button variant="outline" size="sm" @click="log('follow', 'valar-design')">关注更新</Button>
		</HoverCardPort>
		<p class="iq-ov-note">
			{{ isTop ? "上方展开（120ms / 180ms）" : "下方展开（80ms / 120ms）" }}
		</p>
	</div>

	<div v-else-if="demo === 'popover'" class="iq-ov-stage">
		<PopoverPort
			:trigger-label="isTop ? '上方气泡' : '图层参数'"
			:side="isTop ? 'top' : 'bottom'"
			:disabled="disabled"
			@open-change="(next) => log('open', next)"
		>
			<div style="display: flex; flex-direction: column; gap: 8px">
				<strong style="font-size: 13px">尺寸与约束</strong>
				<p class="iq-ov-desc">展开高级选项可观察气泡高度随内容变化。</p>
				<Button
					variant="outline"
					size="sm"
					@click="
						popoverExpanded = !popoverExpanded;
						log('toggle', popoverExpanded);
					"
				>
					{{ popoverExpanded ? "收起更多选项" : "更多选项" }}
				</Button>
				<div class="iq-ov-popover-extra" :data-expanded="popoverExpanded">
					<div>
						<div class="iq-ov-drawer-step" style="margin-top: 4px">
							<strong>碰撞留白：12 px</strong>
							<span>支持方向感知入场与 Esc 归焦。</span>
						</div>
					</div>
				</div>
			</div>
		</PopoverPort>
	</div>

	<div v-else-if="caseName === 'empty'" class="iq-ov-stage">
		<TooltipPort content="   " label="无提示按钮" @click="log('click', 'empty')" />
		<p class="iq-ov-note">空内容或纯空白直接返回子元素，不挂载提示层</p>
	</div>

	<div v-else-if="caseName === 'delay'" class="iq-ov-stage">
		<div class="iq-ov-row">
			<TooltipPort
				content="立即显示（0s）"
				:delay="0"
				side="top"
				label="0 ms 延迟"
				@click="log('click', 'instant')"
			/>
			<TooltipPort
				content="延迟 400ms 显示"
				:delay="0.4"
				side="bottom"
				label="400 ms 延迟"
				@click="log('click', 'slow')"
			/>
		</div>
	</div>

	<div v-else class="iq-ov-stage">
		<div class="iq-ov-row">
			<TooltipPort
				v-for="item in tooltipSides"
				:key="item.side"
				:content="item.tip"
				:side="item.side"
				:label="item.label"
				@click="log('click', item.side)"
			/>
		</div>
	</div>
</template>
