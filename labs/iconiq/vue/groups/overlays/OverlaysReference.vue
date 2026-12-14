<script setup lang="ts">
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@valar/vue-ui/alert-dialog";
import { Button } from "@valar/vue-ui/button";
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuShortcut,
	ContextMenuTrigger,
} from "@valar/vue-ui/context-menu";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@valar/vue-ui/dialog";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@valar/vue-ui/drawer";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@valar/vue-ui/dropdown-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@valar/vue-ui/hover-card";
import { Popover, PopoverContent, PopoverTrigger } from "@valar/vue-ui/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@valar/vue-ui/tooltip";
import { computed, ref } from "vue";
import { demo, disabled, log } from "../../../fixture";
import {
	actionOptions,
	caseName,
	contextItems,
	drawerSteps,
	selectOptions,
	tooltipSides,
} from "../../../groups/overlays/data";

const name = ref("Valar Overlays");
const selected = ref("in-progress");
const isConfirm = caseName === "confirm";
const isRight = caseName === "right";
const isAction = caseName === "action";
const isTop = caseName === "top";
const dropdownOpts = isAction ? actionOptions : selectOptions;
const dropdownGroups = Array.from(new Set(dropdownOpts.map((o) => o.group)));
const selectedLabel = computed(
	() => dropdownOpts.find((o) => o.value === selected.value)?.label ?? "选择状态",
);
</script>

<template>
	<div v-if="demo === 'alert-dialog'" class="iq-ov-stage">
		<AlertDialog @update:open="(v: boolean) => log('open', v)">
			<AlertDialogTrigger as-child>
				<Button :variant="isConfirm ? 'default' : 'destructive'" :disabled="disabled">
					{{ isConfirm ? "发布版本" : "删除工作区" }}
				</Button>
			</AlertDialogTrigger>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>
						{{ isConfirm ? "确认发布 v2.4.0？" : "确认删除当前工作区？" }}
					</AlertDialogTitle>
					<AlertDialogDescription>
						Valar 现有 Alert Dialog 原语，提供标准确认弹窗行为。
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel @click="log('cancel')">取消</AlertDialogCancel>
					<AlertDialogAction @click="log('confirm', isConfirm ? 'publish' : 'delete')">
						{{ isConfirm ? "确认发布" : "永久删除" }}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	</div>

	<div v-else-if="demo === 'context-menu'" class="iq-ov-stage">
		<ContextMenu>
			<ContextMenuTrigger class="iq-ov-zone" aria-label="右键触发区">
				<strong>{{ contextItems.length ? "在此区域右键点击" : "空菜单目标区" }}</strong>
				<span class="iq-ov-note">Valar 现有 Context Menu</span>
			</ContextMenuTrigger>
			<ContextMenuContent v-if="contextItems.length">
				<template v-for="(item, i) in contextItems" :key="item.id">
					<ContextMenuItem
						:disabled="item.disabled"
						:variant="item.destructive ? 'destructive' : 'default'"
						@select="log('select', item.id)"
					>
						{{ item.label }}
						<ContextMenuShortcut v-if="item.shortcut">{{ item.shortcut }}</ContextMenuShortcut>
					</ContextMenuItem>
					<ContextMenuSeparator v-if="item.separatorAfter && i < contextItems.length - 1" />
				</template>
			</ContextMenuContent>
		</ContextMenu>
	</div>

	<div v-else-if="demo === 'dialog'" class="iq-ov-stage">
		<Dialog @update:open="(v: boolean) => log('open', v)">
			<DialogTrigger as-child>
				<Button :disabled="disabled">编辑工作区</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>工作区设置</DialogTitle>
					<DialogDescription>Valar 现有 Dialog 原语。</DialogDescription>
				</DialogHeader>
				<label class="iq-ov-field">
					<span>工作区名称</span>
					<input v-model="name" class="iq-ov-input" />
				</label>
				<DialogFooter>
					<DialogClose as-child>
						<Button variant="outline" @click="log('cancel')">取消</Button>
					</DialogClose>
					<DialogClose as-child>
						<Button @click="log('save', name)">保存更改</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	</div>

	<div v-else-if="demo === 'drawer'" class="iq-ov-stage">
		<Drawer
			:direction="isRight ? 'right' : 'bottom'"
			@update:open="(v: boolean) => log('open', v)"
		>
			<DrawerTrigger as-child>
				<Button :disabled="disabled">{{ isRight ? "打开右侧抽屉" : "打开底部抽屉" }}</Button>
			</DrawerTrigger>
			<DrawerContent>
				<DrawerHeader>
					<DrawerTitle>{{ isRight ? "筛选面板" : "发布检查清单" }}</DrawerTitle>
					<DrawerDescription>Valar 现有 Drawer 原语。</DrawerDescription>
				</DrawerHeader>
				<div class="iq-ov-drawer-body">
					<div v-for="step in drawerSteps.slice(0, 2)" :key="step.title" class="iq-ov-drawer-step">
						<strong>{{ step.title }}</strong>
						<span>{{ step.desc }}</span>
					</div>
				</div>
				<DrawerFooter>
					<DrawerClose as-child>
						<Button variant="outline" @click="log('cancel')">取消</Button>
					</DrawerClose>
					<DrawerClose as-child>
						<Button @click="log('confirm', isRight ? 'right' : 'bottom')">完成</Button>
					</DrawerClose>
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	</div>

	<div v-else-if="demo === 'dropdown'" class="iq-ov-stage">
		<DropdownMenu @update:open="(v: boolean) => log('open', v)">
			<DropdownMenuTrigger as-child>
				<Button variant="outline" :disabled="disabled">
					{{ isAction ? "更多操作" : selectedLabel }}
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				<template v-for="(g, gi) in dropdownGroups" :key="g">
					<DropdownMenuSeparator v-if="gi > 0" />
					<DropdownMenuGroup>
						<DropdownMenuLabel>{{ g }}</DropdownMenuLabel>
						<DropdownMenuItem
							v-for="o in dropdownOpts.filter((x) => x.group === g)"
							:key="o.value"
							:disabled="o.disabled"
							:variant="o.destructive ? 'destructive' : 'default'"
							@select="
								() => {
									if (isAction) log('action', o.value);
									else {
										selected = o.value;
										log('change', o.value);
									}
								}
							"
						>
							{{ o.label }}
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</template>
			</DropdownMenuContent>
		</DropdownMenu>
	</div>

	<div v-else-if="demo === 'hover-card'" class="iq-ov-stage">
		<HoverCard>
			<HoverCardTrigger href="#valar" @click.prevent>@valar-design</HoverCardTrigger>
			<HoverCardContent :side="isTop ? 'top' : 'bottom'">
				<strong style="display: block; margin-bottom: 4px">Valar Design</strong>
				<p class="iq-ov-desc">Valar 现有 Hover Card 原语。</p>
			</HoverCardContent>
		</HoverCard>
	</div>

	<div v-else-if="demo === 'popover'" class="iq-ov-stage">
		<Popover @update:open="(v: boolean) => log('open', v)">
			<PopoverTrigger as-child>
				<Button variant="outline" :disabled="disabled">{{ isTop ? "上方气泡" : "图层参数" }}</Button>
			</PopoverTrigger>
			<PopoverContent :side="isTop ? 'top' : 'bottom'">
				<strong style="display: block; margin-bottom: 4px">尺寸与约束</strong>
				<p class="iq-ov-desc">Valar 现有 Popover 原语。</p>
			</PopoverContent>
		</Popover>
	</div>

	<div v-else class="iq-ov-stage">
		<TooltipProvider>
			<div class="iq-ov-row">
				<Tooltip
					v-for="item in tooltipSides.slice(0, caseName === 'empty' ? 1 : 4)"
					:key="item.side"
				>
					<TooltipTrigger as-child>
						<Button variant="outline" @click="log('click', item.side)">
							{{ caseName === "empty" ? "无提示按钮" : item.label }}
						</Button>
					</TooltipTrigger>
					<TooltipContent v-if="caseName !== 'empty'" :side="item.side">
						{{ item.tip }}
					</TooltipContent>
				</Tooltip>
			</div>
		</TooltipProvider>
	</div>
</template>
