---
title: 文件树
description: 在多层文件夹中筛选和选择文件。
component: true
links:
  source: https://github.com/onevalar/valar-component/tree/main/docs/src/lib/registry/ui/file-tree
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
  import PMAddComp from "$lib/components/pm-add-comp.svelte";
</script>

<ComponentPreview name="file-tree-candidate">

<div></div>

</ComponentPreview>

用左右键展开或返回上层，上下键跳过禁用项。按住 Ctrl 或 ⌘ 点击增减选择，Shift 点击选择可见范围。搜索文件名会展开路径。

默认单选。每个节点需要唯一的 `id`。设置 `locale="zh"` 显示中文提示，文件名保留原文。

<PMAddComp name="file-tree" />

```svelte
<script lang="ts">
  import { FileTree } from "$lib/components/ui/file-tree/index.js";
  let result = $state("");
</script>

<div class="w-full max-w-sm text-sm">
  <FileTree
    locale="zh"
    selectionMode="multiple"
    items={[
      {
        id: "src",
        label: "src",
        children: [
          {
            id: "ui",
            label: "ui",
            children: [
              { id: "a", label: "Button.tsx" },
              { id: "b", label: "Locked.ts", disabled: true },
              { id: "c", label: "Input.tsx" },
            ],
          },
        ],
      },
      { id: "readme", label: "README.md" },
    ]}
    onSelectChange={(value) => (result = value.join(", "))}
  /><output>{result}</output>
</div>
```
