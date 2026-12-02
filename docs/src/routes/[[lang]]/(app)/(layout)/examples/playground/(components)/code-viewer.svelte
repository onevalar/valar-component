<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";
	import { copy } from "../../copy.js";
</script>

<Dialog.Root>
	<Dialog.Trigger class={buttonVariants({ variant: "secondary" })}
		>{copy("View code", "查看代码")}</Dialog.Trigger
	>
	<Dialog.Content closeLabel={copy("Close", "关闭")} class="sm:max-w-[625px]">
		<Dialog.Header>
			<Dialog.Title>{copy("View code", "查看代码")}</Dialog.Title>
			<Dialog.Description>
				{copy(
					"You can use the following code to start integrating your current prompt and settings into your application.",
					"使用下方代码，将当前提示词和设置集成到你的应用中。"
				)}
			</Dialog.Description>
		</Dialog.Header>
		<div class="grid gap-4">
			<div class="rounded-md bg-black p-6">
				<pre><code class="grid gap-1 text-sm text-muted-foreground [&_span]:h-4"
						><span><span class="text-sky-300">import</span> os</span><span
							><span class="text-sky-300">import</span> openai</span
						><span></span><span
							>openai.api_key = os.getenv(<span class="text-green-300"
								>&quot;OPENAI_API_KEY&quot;</span
							>)</span
						><span></span><span>response = openai.Completion.create(</span><span> model=<span
								class="text-green-300">&quot;davinci&quot;</span
							>,</span
						><span> prompt=<span class="text-amber-300">&quot;&quot;</span>,</span
						><span> temperature=<span class="text-amber-300">0.9</span>,</span
						><span> max_tokens=<span class="text-amber-300">5</span>,</span><span> top_p=<span
								class="text-amber-300">1</span
							>,</span
						><span> frequency_penalty=<span class="text-amber-300">0</span>,</span
						><span> presence_penalty=<span class="text-green-300">0</span>,</span><span>)</span
						></code
					></pre>
			</div>
			<div>
				<p class="text-sm text-muted-foreground">
					{copy(
						"Your API Key can be found here. You should use environment variables or a secret management tool to expose your key to your applications.",
						"可在此处找到 API 密钥。请通过环境变量或密钥管理工具向应用提供密钥。"
					)}
				</p>
			</div>
		</div>
	</Dialog.Content>
</Dialog.Root>
