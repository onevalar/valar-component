<script lang="ts">
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";
	import { previewCopy } from "../copy.js";
</script>

<Questionnaire.Actions class="w-full">
	<Questionnaire.Previous>{previewCopy("Previous", "上一题")}</Questionnaire.Previous>
	<Questionnaire.Skip>{previewCopy("Skip", "跳过")}</Questionnaire.Skip>
	<Questionnaire.Next>{previewCopy("Next", "下一题")}</Questionnaire.Next>
	<Questionnaire.Submit>{previewCopy("Save answers", "保存答案")}</Questionnaire.Submit>
</Questionnaire.Actions>
