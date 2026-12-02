# Theme editor preview localization

This inventory covers `/create/[item]` and `/preview/[item]`, not the standalone registry examples installed by the CLI. The [route list](./index.ts) has 68 active items. English is unprefixed; Chinese uses `/zh`. The editor localizes navigation, picker options, search results and common variant headings. A translated heading does **not** imply that the demo inside it has been translated.

## Content covered

- `preview-02`: the 33 cards composing the default financial, music and home-control preview, including tabs and accordion answers, account and currency selectors, chart labels, transaction menus, dates and calendar locale. `loading-card` has no copy.
- `preview`: the alternate dashboard, including appointment, profile, invitation, feedback and issue forms, audio controls, charts, and the Codespaces menu. Brand and font names, repository URLs, environment-variable names, commands and example input addresses stay unchanged. `demo`: the separate style and interaction sampler.
- `accordion`, `alert`, `alert-dialog`, `button`: the variant headings, sample questions and answers, descriptions, actions and explicit control labels in these routes.

## Additional public previews reviewed

The remaining **61 active route directories** were reviewed in four groups: 17 form controls, 13 navigation and menu previews, 11 overlays and feedback previews, and 20 data, layout and message previews. Both language routes were opened for every item. Interactive checks sampled actions that reveal additional copy, such as validation, selection, menus and notifications. The counts below describe `.svelte` sources (including wrappers), not test cases. Copyable code, file names, API names and identifiers stay unchanged; purely visual variants need no translated body.

| Route family | Directories and source counts |
| --- | --- |
| Form controls | `calendar` 15, `checkbox` 8, `combobox` 14, `field` 11, `input` 11, `input-group` 8, `input-otp` 9, `label` 5, `native-select` 7, `questionnaire` 8, `radio-group` 7, `select` 15, `slider` 7, `switch` 5, `textarea` 6, `toggle` 9, `toggle-group` 16 |
| Navigation and menus | `breadcrumb` 4, `button-group` 18, `command` 6, `context-menu` 12, `dropdown-menu` 13, `menubar` 12, `navigation-menu` 3, `pagination` 4, `sidebar` 1, `sidebar-icon` 1, `sidebar-inset` 1, `sidebar-floating` 1, `tabs` 14 |
| Overlays and feedback — complete | `dialog` 6, `drawer` 3, `empty` 7, `hover-card` 3, `popover` 5, `progress` 5, `sheet` 4, `skeleton` 6, `sonner` 3, `spinner` 6, `tooltip` 9. Reviewed all 57 sources and exercised all 11 public previews in English and Chinese, including nested settings, directional overlays, upload progress and toast content. Skeleton bodies are purely visual; nicknames, voice names, filenames and shortcut keys are intentionally unchanged. |
| Data, layouts and messages | `aspect-ratio` 5, `attachment` 10, `avatar` 8, `badge` 8, `bubble` 9, `card` 11, `carousel` 4, `chart` 6, `code-block` 31, `collapsible` 3, `item` 17, `kbd` 10, `marker` 6, `message` 9, `message-scroller` 2, `resizable` 6, `scroll-area` 3, `separator` 5, `table` 8, `trace` 9 |

`home`, `chatgpt`, `elevenlabs`, `github` and `vercel` exist in source but are commented out of the route list. They are not five additional public preview routes. This inventory does not certify every tooltip, native browser affordance or implicit accessibility string supplied by shared UI primitives.
