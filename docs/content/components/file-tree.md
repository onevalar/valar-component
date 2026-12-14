---
title: File Tree
description: Filter and select files in nested folders.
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

Use Left and Right to navigate levels. Ctrl or Command toggles items; Shift selects a range, skipping disabled rows. Search reveals matching paths.

Selection defaults to single. Give every node a unique `id`. Set `locale="zh"` for Chinese controls without changing filenames.

<PMAddComp name="file-tree" />

```svelte
<script lang="ts">
  import { FileTree } from "$lib/components/ui/file-tree/index.js";
  let result = $state("");
</script>

<div class="w-full max-w-sm text-sm">
  <FileTree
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
