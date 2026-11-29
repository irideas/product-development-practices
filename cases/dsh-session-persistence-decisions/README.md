# 只保留 JSONL 后，哪些旧决定仍然有效？

接手 DeepSeek Harness 会话持久化时，有一个需要先回答的工程问题：第一方存储只剩 JSONL，能否据此把持久化服务定义并回会话包、停掉 SQLite 查询，并把以前拒绝合包的理由从现行查找中撤掉？这个判断关系到下一步是否能改接口归属、影响哪些读者，以及旧数据还有什么出口。

## 如何取用技能

这次只需给维护者一个有来源的判断，不是写新 Note 或移动旧记录。我用[核实或维护 Agent Note](../../skills/maintain-agent-notes/SKILL.md#先查同一选择)的只读分路，将**谁定义服务、仓库交付哪个后端、消费者读什么**当作三个不同的问题。先找同期记录说明当时的理由，再回到固定修订核后来改动实际落在哪一项。

1. **服务由谁定义。** [最初的合包提案](https://github.com/deepseek-ai/deepseek-harness/blob/99a203f445f4db36f97e69d1a7b00f8bfc497415/docs/rfc/proposed/2026-06-20-fold-session-persistence-interface.md)希望减少一个包，同时保留不同后端。[同期拒绝记录](https://github.com/deepseek-ai/deepseek-harness/blob/80179a5ed0c106af81a6a0230b7ae55bb655e78a/docs/rfc/rejected/2026-06-20-fold-session-persistence-interface.md)保留了方案正文，只改了状态和拒因：少一个包不值得削弱独立的后端边界。它回答的是服务定义放在哪里，不是应当交付几个后端。
2. **退出的是哪一个实现。** [JSONL-only 决定](https://github.com/deepseek-ai/deepseek-harness/blob/4553c9d957ec09c1e92660ca4d549cfcef84eda9/.agents/notes/implemented/simplification/2026-08-30-jsonl-only-session-persistence.zh.md#L9-L31)指出，即使产品配置不选用第二种权威格式，也要承担它的契约、恢复、平台测试和迁移成本。[同期源码变更](https://github.com/deepseek-ai/deepseek-harness/commit/4553c9d957ec09c1e92660ca4d549cfcef84eda9)删除了可选的 SQLite 持久化提供方，未删除 SQLite 全文查询包。前者保存权威日志，后者维护由这些日志派生、可以重建的索引。
3. **用现有代码核旧理由是否还适用。** [后来换用会话句柄的变更](https://github.com/deepseek-ai/deepseek-harness/commit/bec6805d6af1cbb2a61f75c863d10a57371a58b3)撤掉共享写入协调器，但没有把抽象服务并回会话包。在固定的 `39163dd…` 中仍能分别找到[独立服务定义](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/packages/session/session-persistence/src/index.ts#L118-L159)、[JSONL 实现](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/packages/session/session-persistence-jsonl/src/index.ts#L1-L35)和[SQLite 全文查询实现](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/packages/session-query/session-query-sqlite/src/index.ts#L1-L35)。这一步用代码核职责，不用代码倒推当初为何决定。

## 给维护者的判断

**不能把 JSONL-only 当作以上三项改动的依据。** 它缩减了仓库自带的权威存储实现，没有改变接口归属；查询索引仍是另一项能力。旧拒稿的理由正好能回答今天为什么不能据此合包，不标为已替代，也不按「已实施且退出使用」的路线移置。若确要重新决定服务归属或退出查询，各自需要覆盖那项职责和实际消费者的后继决定，再核它生效的范围。

恢复旧数据另有一个后果：[现行 JSONL Note](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/.agents/notes/implemented/simplification/2026-08-30-jsonl-only-session-persistence.zh.md#L12-L19)说明新构建不会打开或迁移已移除提供方所写的旧库。若仍需要其中的数据，应先确认能否从保有旧提供方的构建取到受支持的导出，再考虑升级；拿不到旧版或不能核实导出，就停在这一步；不能拿 SQLite 查询库替代原会话库。这里查到的是迁移前置，不是某个用户的数据已经导出。

这项工作交付的是只读判断和可回查出处。未运行 DSH、未验证任何部署或实际迁移，也没有修改旧 Note 或替项目作采用决定。DSH 历史记录不是上游使用本仓技能的证据。本文只引固定原件：同期拒绝记录适用[当时的 BSD-3-Clause 许可](https://github.com/deepseek-ai/deepseek-harness/blob/80179a5ed0c106af81a6a0230b7ae55bb655e78a/LICENSE)，JSONL 决定及当前源码适用[固定修订的 MIT 许可](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/LICENSE)。
