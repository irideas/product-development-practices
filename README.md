# 研发规范与实践

> **V6 送审中**

一套面向研发 Agent 的工作手册。先看要交的是一个答案、一份约定、一处改动，还是接下正在做的事；从对应的主稿或技能进入，再读项目自己的输入、规则和授权。

## 第一次用：先选这次的交件

- **查事实或讲做法。** 先分清是问方法还是委托现在查；后者用获准入口查实际对象，只报告所见与遗漏。看[问法和动作的对照](assets/examples/pr-follow-up-and-first-use.md#first-read-only-route)。
- **做一处明确的小改。** 定实际对象、允许范围和用户可观察结果，做改动，再从相应入口核结果；不为使用手册另建工作项或 Sprint。需要先谈定交件和验点时，走[工作项契约](scrum.md#work-item-contract)。
- **审一份差异会影响什么。** 走[变更影响分析](feature-development-and-refactoring.md#change-impact-review)，找到可能被破坏的承诺及其机制；只做影响判断不等于接手实现或跟踪 PR。
- **接着往下做。** 从[普通接续](agent-orchestration-and-resumption.md#resume-existing-work)找回上一轮目标、实际成果和剩余工作，遇共享写、未明外部效果、控制移交，或项目已有分阶段生效、版本并存的约定，才核对应条件。

PSTACK 是本合集的方法基准。各篇先给可普遍采用的做法；标明「采用 PSTACK 原法」的段落给在项目已明确采用该工作方法时需要兑现的完整条件。到本项目的工作入口、贡献约定或具体委托查采用了哪项及其范围。只读了这套手册、用了相同工具，不能据此认定项目已采用某项原法。条件取不到、而项目确实要求该原法时，按未证报告，不以普通路径宣称原法完成。

## 先走一遍：不复制文档源文件，保留侧栏链接

[CPython 的文档侧栏改动](references/cpython-doc-source-links.md)是一个实际例子。读者想从正在看的页面找到相应版本的文档源文件；构建也不必再复制一份。

1. **定结果。** 分开两件要验的事：构建产物不再复制文档源文件；当前版本的页面仍显示侧栏链接，并指向正确分支。
2. **做改动。** 为让链接在停复制后仍能显示，改用[页面是否提供来源后缀信息](https://github.com/python/cpython/blob/5601e1ec3b5b4b94f189f8a457eea445cda6be45/Doc/tools/templates/customsourcelink.html#L1-L34)判断侧栏显示，不再依赖本地文档源副本。构建把当版分支交给侧栏生成链接。案例能追到问题和合入后的配置与模板。
3. **交到可核。** 如果委托还要确认实际交付，从指定构建的文件清单核第一件；从对应版本和语种的实际页面核侧栏是否出现、链接是否指对。本案有配置、模板与合入记录，没有那次构建实物或读者所见。

自己的明确、获准的小改可直接照相关做法走。若这次需要先把一项独立交件说清，进入[工作项契约](scrum.md#work-item-contract)固定结果、范围和验点；不采用 Scrum 或没排 Sprint 也可用。团队已采用 Scrum、要安排本轮目标和反馈时，才走[Scrum 活动](scrum.md#scrum-practice)。

- [技能索引](skills/README.md)：按交件及停止条件找技能。
- [案例与练习](references/README.md)：真实工程、公开模型与历史观察、纸面练习，分别找。
- [怎样选一条 PR 委托](assets/examples/pr-follow-up-and-first-use.md#first-read-only-route)：问方法、只查一次和受托处理分别怎样做。
- [本合集编制与核对约定](AGENTS.md)：编制、修订或核对本合集时用。
- [材料许可](#material-permissions)：准备复制、改编或分发时，从相应材料查。

## 从产品目标到可验变化

- [产品目标与需求](product-goals-and-requirements.md)：厘清用户要达成的结果，形成并维护需求；交实现做完不表示产品目标实现。
- [系统架构与行为设计](system-architecture-and-behavior-design.md)：确定构件、状态与依赖，设计失败、并发、接口和兼容；真实采用、设计描述和运行观察分别处理。
- [功能实现与重构](feature-development-and-refactoring.md)：把采用的改变做成可用结果。新增、保持旧行为和迁移真实消费者按各自证据交件。
- [测试设计与执行](test-design-and-execution.md)：由采用的约定产生独立预期，以真实入口和条件观察，配置及维护项目行为验证设施。
- [形式化建模与验证](formal-modeling-and-verification.md)：明确关键规则、模型假设和反例，选择相称工具并核实现映射；有限模型结果不代产品行为。
- [故障诊断与性能分析](troubleshooting-and-performance-analysis.md)：用可复现信号和最有判力的证据查机理，或在可比工作量和环境下度量性能。

## 组织研发工作并保留依据

- [工作项契约](scrum.md#work-item-contract)与 [Scrum 活动](scrum.md#scrum-practice)：前者约定一项工作的交件与验点，后者用 Sprint 推进共同目标。契约在同一篇维护，两条入口不要求一道采用。
- [智能体编排与接续](agent-orchestration-and-resumption.md)：按真实依赖组织工作；[接回已有工作](agent-orchestration-and-resumption.md#resume-existing-work)先找实际轨迹与成果，分清已做和剩余并继续相应工作。共享写、实际控制移交或项目已采用的扩展运行控制，另走该篇对应安全路线。
- [Repository（仓库）](repository.md)：建立仓库的阅读和工作入口，或只读接手已有仓；核仓库、差异、真实制品与接收副本。入口编制不等于创建托管仓、初始化、首次提交或发布。
- [工程文档](engineering-documents.md)：按需求、架构、接口、操作与恢复等文种写给真实使用者；文稿准确表达既有决定，不替产品或架构作决定。
- [Agent Notes](agent-notes.md)：保留长期有效的技术决定及理由，按实际范围和结果维护或判断归档。
- [技能编制与维护](skills-authoring-and-maintenance.md)：判断是否应成包，编写入口与随件，核实际发现、加载和工作结果；只有合适条件才另作盲评。

遇到跨篇共用的词，查[共用术语](shared-terminology.md)。

<a id="material-permissions"></a>
## 材料许可

这个版本没有覆盖全仓的统一许可声明。复制、改编或分发前，按具体材料的许可及署名核适用范围；若找不到覆盖该材料的许可或其他授权，不把公开可读或别的文件的许可当作授权。

仓内已有单项入口：[两阶段提交模型的许可与署名](assets/examples/two-phase-commit-model-check/README.md)、[arc42 模板的来源与许可](skills/write-architecture-description/references/template-origins.md)、[HtmlSanityCheck 改编](references/htmlsanitycheck-architecture-choices.md)和 [Traffic Pursuit Unit 改编](references/traffic-pursuit-runtime-view.md)的原许可说明。这些说明各管其列明的材料，不覆盖本合集其他主稿、模板或技能。
