---
title: Display examples
description: Switch frameworks to run and copy each example. All data stays local.
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
  import FrameworkUsage from "$lib/components/framework-usage.svelte";
  import NativeFrameworkPreview from "$lib/components/native-framework-preview.svelte";
</script>

## Searchable FAQ

Search for CSV, then open the matching answer.

<FrameworkUsage slug="faq-pro-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="faq-pro-01" title="Searchable FAQ" />
{/snippet}

<ComponentPreview name="faq-pro-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## Sorted pages

Go to the last page and sort by Issues. Sorting resets the page.

<FrameworkUsage slug="sorted-table-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="sorted-table-01" title="Sorted pages" />
{/snippet}

<ComponentPreview name="sorted-table-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## Reading progress

Focus the changelog and press End or Home.

<FrameworkUsage slug="scroll-progress-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="scroll-progress-01" title="Reading progress" />
{/snippet}

<ComponentPreview name="scroll-progress-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## World clocks

Switch between 24-hour and 12-hour time across three cities.

<FrameworkUsage slug="timezone-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="timezone-01" title="World clocks" />
{/snippet}

<ComponentPreview name="timezone-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## Announcement

Open the details, dismiss the announcement and restore it.

<FrameworkUsage slug="banner-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="banner-01" title="Announcement" />
{/snippet}

<ComponentPreview name="banner-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>

## Site badge

Try docs.example for an initial instead of the local Valar icon. No site is contacted.

<FrameworkUsage slug="favicon-badge-01">
{#snippet nativePreview(framework)}
<NativeFrameworkPreview {framework} example="favicon-badge-01" title="Site badge" />
{/snippet}

<ComponentPreview name="favicon-badge-01" tunable={false}>

<div></div>

</ComponentPreview>

</FrameworkUsage>
