<script lang="ts">
	import * as Accordion from "$lib/registry/ui/accordion/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const items = [
		{
			value: "item-1",
			get trigger() {
				return previewCopy(
					"What are the key considerations when implementing a comprehensive enterprise-level authentication system?",
					"建设完善的企业身份验证系统时，需要考虑哪些因素？"
				);
			},
			get content() {
				return previewCopy(
					"Implementing a robust enterprise authentication system requires careful consideration of multiple factors. This includes secure password hashing and storage, multi-factor authentication (MFA) implementation, session management, OAuth2 and SSO integration, regular security audits, rate limiting to prevent brute force attacks, and maintaining detailed audit logs. Additionally, you'll need to consider scalability, performance impact, and compliance with relevant data protection regulations such as GDPR or HIPAA.",
					"企业验证系统需要安全地散列和存储密码，支持多因素验证（MFA）、会话管理、OAuth2 与单点登录（SSO），还应定期审计、限制请求频率并保留详细日志。同时要评估可扩展性、性能影响，以及 GDPR、HIPAA 等数据保护法规的要求。"
				);
			},
		},
		{
			value: "item-2",
			get trigger() {
				return previewCopy(
					"How does modern distributed system architecture handle eventual consistency and data synchronization across multiple regions?",
					"现代分布式系统如何在多个区域间实现最终一致性和数据同步？"
				);
			},
			get content() {
				return previewCopy(
					"Modern distributed systems employ various strategies to maintain data consistency across regions. This often involves using techniques like CRDT (Conflict-Free Replicated Data Types), vector clocks, and gossip protocols. Systems might implement event sourcing patterns, utilize message queues for asynchronous updates, and employ sophisticated conflict resolution strategies. Popular solutions like Amazon's DynamoDB and Google's Spanner demonstrate different approaches to solving these challenges, balancing between consistency, availability, and partition tolerance as described in the CAP theorem.",
					"跨区域系统常用无冲突复制数据类型（CRDT）、向量时钟和 Gossip 协议维护一致性，也会通过事件溯源、异步消息队列和冲突处理策略同步更新。Amazon DynamoDB 与 Google Spanner 展示了不同的方案，也体现了 CAP 定理所描述的一致性、可用性和分区容错性之间的权衡。"
				);
			},
		},
	];
</script>

<Example title="Multiple">
	<Accordion.Root type="multiple" class="mx-auto max-w-lg">
		{#each items as item (item.value)}
			<Accordion.Item value={item.value}>
				<Accordion.Trigger>{item.trigger}</Accordion.Trigger>
				<Accordion.Content>{item.content}</Accordion.Content>
			</Accordion.Item>
		{/each}
	</Accordion.Root>
</Example>
