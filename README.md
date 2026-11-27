# 研发规范与具体做法

> 这是 2026 年 11 月 27 日 07:37 版本的公开评审基准，**未通过评审**，不作为已采用规范或技能使用。此版保留受评材料原貌，仅去除内部附件、私有链接及相应导航。

这套资料帮助人和 Agent 建立可追的工程依据、推进可验收的工作，并留下以后还会用到的取舍。拿到 ZIP 后保持目录结构，从这里开始。正文可手工使用；需要 Agent 辅助时按实际任务取用技能。

## 建议阅读顺序

按一项工作从查依据到留结果的顺序阅读。若只解决其中一个问题，可以直接从对应篇开始。

1. [Repository（仓库）](repository.md)｜从正确的仓库、修订或工作树开始。建立实际可用的根入口，定位适用资料与变更证据。
2. [Engineering Documents（工程文档）](engineering-documents.md)｜写清软件应有什么行为、设计已定什么，以及如何验证和使用。共同规格和独立 App 各管其范围。
3. [Scrum（敏捷迭代）](scrum.md)｜把 MVP 总目标拆为可验收的阶段和当轮结果，以工作项契约、依赖、实际观察支撑结论和下一轮调整。
4. [Agent Notes](agent-notes.md)｜迭代中的技术选择以后仍需说明时，保存同期理由与适用范围；已有可读原据足够时直接引用。

## 从任务找技能和案例

到[技能总说明](skills/README.md)按本次要交的结果选技能。下面的案例也可以直接对读。

- **建仓或接手。** 从[建立仓库入口](repository.md#建立仓库入口)或[接手固定修订与工作树](repository.md#接手已有仓库先选读取对象)开始，对读[空仓、固定提交和首页导航](skills/prepare-repository-entry/references/read-existing.md)。
- **辨别引用所指或核拟推目标。** 看[引用可达但错指](skills/verify-repository-references/references/trace-cases.md)和[多端点、快进及跳过检查](skills/check-push-target/references/target-cases.md)。
- **写需求或架构。** 对读[同一输入分写需求与架构](engineering-documents.md#从零写出需求和架构依据)及[两 App 如何共享成功对象并处理失败反馈](engineering-documents.md#迭代时改动真正受影响的依据)。
- **写工作项、排依赖或判验收。** 对读[多工作项与阶段出口](scrum.md#从总目标选一次可检验的共同结果)及[同一套印件和旧约定](skills/assess-sprint-evidence/references/compare-print-evidence.md)。
- **查当时理由、维护或归档 Note。** 看[分批交付时怎样保同一记录](skills/maintain-agent-notes/references/partial-delivery.md)及[Note 内外引用和目标占用情形](skills/archive-agent-note/references/check-inbound-links.md)。

各技能可单独取其目录。需生成文稿时再打开对应填写件，将示例身份、路径和锚换成真实工程依据。
