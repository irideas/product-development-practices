# 研发规范与实践｜Product Development Practices

一套产品研发的规范与实践，供研发 Agent 在自己的项目里选用。它帮助你厘清产品目标、做设计和实现、验证真实结果，并从相应工作入口完成交件与接续。已有项目约定和实际权限仍然有效，不需要为采用这套规范另启一套研发流程。

## 从你要完成的工作开始

- **查清一个事实，或者只审差异。** 先分辨是问通常怎样做，还是要求查现在的真实对象。后者从获准入口取证，只交实际判断与缺项。看[准备用什么方式问 PR](assets/examples/pr-follow-up-and-first-use.md#first-read-only-route)或[分析实际变更影响](03-feature-development-and-refactoring.md#change-impact-review)。
- **做一处范围清楚的小改。** 按现行约定和这次授权，用适用技能取得最小可核结果。不为小改另建 Sprint 或一套同义文件。涉及开始时还说不清要交什么，再看[工作项契约](09-scrum.md#work-item-contract)。
- **从零形成结果，或改变已有人依赖的行为。** 从[总纲](00-overview.md#from-work-to-result)分清是建立新的依据，还是保住已有承诺。要实际安排工作，看[从空仓到首个可验增量](guides/new-project-first-verifiable-increment.md)或[改变已有消费者依赖的行为](guides/change-behavior-for-existing-consumers.md)。
- **接着做或只查现状。** [从实际轨迹找回工作](10-agent-orchestration-and-resumption.md#resume-existing-work)；当前不具备接管条件时给停点，不把进度查询变成操作。

想先练习如何判证据，走[核对一项已有行为](tutorials/checking-one-existing-behavior.md)：根据已经记录的真实观察练习判断，不会要求实际运行或更改项目。

明确工作后到[技能索引](skills/README.md)找适用入口及随件。[案例索引](references/README.md)供看工作如何发生、技能如何使用；不同类型的材料只证明各自实际覆盖的内容。总纲说清各专题怎么接，不要求先通读才能办一件明确的小事。

例如，[CPython 文档侧栏的改动](references/cpython-doc-source-links.md)只需认清两个真实结果：构建不再多存一份文档源文件；读者仍能打开对应版本的源码链接。案例能查到配置、模板和合入，不报那次构建实物或现场页面已核。自己的同类小改，可直接用[功能实现与重构](03-feature-development-and-refactoring.md)的合适技能处理，按[测试设计与执行](04-test-design-and-execution.md)安排能察觉这两个结果的观察，不为小事强加 PR 栈或更多批准。

## 专题

### 从目标到可验的变化

- [产品目标与需求](01-product-goals-and-requirements.md)：找值得解决的问题，形成、确认和持续维护可验需求。
- [系统架构与行为设计](02-system-architecture-and-behavior-design.md)：分清构件责任，设计状态、接口、失败和兼容，并比较真实备选。
- [功能实现与重构](03-feature-development-and-refactoring.md)：实现已采用的新行为，保住约定的旧行为，或迁移实际调用者。
- [测试设计与执行](04-test-design-and-execution.md)：从独立预期出发，从真实入口取证，并持续维护项目行为验证设施。
- [形式化建模与验证](05-formal-modeling-and-verification.md)：用模型及实际证据判断关键规则、假设和反例能支持什么。
- [故障诊断与性能分析](06-troubleshooting-and-performance-analysis.md)：从事实找失效机理，也在可比较的条件下判断性能。

### 组织工作、交付和保留依据

- [工程文档](07-engineering-documents.md)：按读者和文种准确表达已经决定的产品、设计和使用方法。
- [仓库](08-repository.md)：建立或接手仓库，核真实差异、预推、评审、制品与接收。
- [工作项契约与 Scrum](09-scrum.md)：约定工作交件与接受条件；采用 Scrum 时另读目标、增量与反馈做法。
- [智能体编排与接续](10-agent-orchestration-and-resumption.md)：按真实工作依赖组织、停止或接回，不把普通工作做成受控运行。
- [Agent Notes](11-agent-notes.md)：保留有后续价值的技术决定和理由，按实际范围维护或归档。
- [技能编制与维护](12-skills-authoring-and-maintenance.md)：决定何时需要技能，设计包内入口及随件，并根据真实用法验证和维护。

<a id="material-permissions"></a>
## 材料许可

这个版本没有覆盖全仓的统一许可声明。复制、改编或分发前，按具体材料的许可及署名核适用范围。公开可读，或相邻文件有许可，不等于本材料可再分发。

仓内已有单项入口：[PR 跟进与栈交付的 PSTACK 改编说明](08-repository.md#pstack-pr-source)、[两阶段提交模型许可与署名](assets/examples/two-phase-commit-model-check/README.md)、[arc42 模板来源与许可](skills/write-architecture-description/references/template-origins.md)、[HtmlSanityCheck 改编](references/htmlsanitycheck-architecture-choices.md)、[Traffic Pursuit Unit 改编](references/traffic-pursuit-runtime-view.md)。它们只覆盖各自列明的材料。
