<script setup lang="ts">
import {
	AlertDialog,
	AlertDialogTrigger,
	AlertDialogContent,
	AlertDialogTitle,
	AlertDialogDescription,
	AlertDialogHeader,
	AlertDialogFooter,
	AlertDialogAction,
	AlertDialogCancel,
} from "@valar/vue-ui/alert-dialog";
import { Badge } from "@valar/vue-ui/badge";
import { Button } from "@valar/vue-ui/button";
import {
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectGroup,
	SelectLabel,
	SelectItem,
} from "@valar/vue-ui/select";
import { ref } from "vue";
const { chinese } = defineProps<{ chinese?: boolean }>();
const groups = chinese ? ["成员", "管理"] : ["Members", "Management"];
const roles = chinese ? ["访客", "编辑者", "管理员"] : ["Viewer", "Editor", "Admin"];
const saved = ref(roles[0]);
const draft = ref(saved.value);
const open = ref(false);
function toggle(next: boolean) {
	open.value = next;
	if (!next) draft.value = saved.value;
}
</script>
<template>
	<div class="grid w-fit gap-3 p-6 text-sm">
		<p role="status">
			{{ chinese ? "当前角色" : "Current role" }} <Badge>{{ saved }}</Badge>
		</p>
		<Select :model-value="draft" @update:model-value="draft = String($event)">
			<SelectTrigger class="w-48" :aria-label="chinese ? '新角色' : 'New role'"
				><SelectValue
			/></SelectTrigger>
			<SelectContent
				><SelectGroup v-for="(group, i) in groups" :key="group">
					<SelectLabel>{{ group }}</SelectLabel>
					<SelectItem v-for="role in roles.slice(i * 2, i * 2 + 2)" :key="role" :value="role"
						><Badge variant="secondary">{{ role }}</Badge></SelectItem
					>
				</SelectGroup></SelectContent
			>
		</Select>
		<AlertDialog :open="open" @update:open="toggle">
			<AlertDialogTrigger as-child
				><Button variant="outline">{{
					chinese ? "复核角色" : "Review role"
				}}</Button></AlertDialogTrigger
			>
			<AlertDialogContent focus-cancel appearance="confirmation">
				<AlertDialogHeader
					><AlertDialogTitle>{{ chinese ? "确认角色" : "Confirm role" }}</AlertDialogTitle
					><AlertDialogDescription
						>{{ saved }} → {{ draft }}</AlertDialogDescription
					></AlertDialogHeader
				>
				<AlertDialogFooter
					><AlertDialogCancel>{{ chinese ? "取消" : "Cancel" }}</AlertDialogCancel>
					<AlertDialogAction
						:disabled="draft === saved"
						@click="
							saved = draft;
							open = false;
						"
						>{{ chinese ? "应用" : "Apply" }}</AlertDialogAction
					></AlertDialogFooter
				>
			</AlertDialogContent>
		</AlertDialog>
	</div>
</template>
