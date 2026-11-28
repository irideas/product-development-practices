# 案例与参考资料

先按要完成的工作选材料。下面的真实工程记录用于复核具体事实；手走案例用给定条件演示判法。采用项目要用自己的约定、对象和实证。实际工作从[技能索引](../skills/README.md)选择入口，不先做练习，不用另一项目的结果替自己签收。

## 正在做这类工作

- [从空仓交出第一个可验成果](../guides/new-project-first-verifiable-increment.md)：把目标、设计、候选入口、实际观察接成工作。
- [变更已有产品，保住仍有效的用户行为](../guides/change-behavior-for-existing-consumers.md)：拆新增与旧行为的验点，并区分源码、制品和实际读者。
- [核对一条使用说明](../tutorials/checking-one-existing-behavior.md)：手走一次低风险取证，用实际旧观察和固定实现分开判词，不需要执行命令。

## 查真实工程的哪一项事实

- **仓库、变更和持久决定。** [CPython：从文档问题查到合入源码](cpython-doc-source-links.md)可核 Issue、项目视图、PR 和代码，未证正式页面表现；[DeepSeek Harness：RFC 引用迁移](deepseek-harness-extension-table-move.md)说明怎样核迁移后的原义；[DSH 共享 UI：Web 注册和桌面值引用](deepseek-harness-shared-ui-package.md)有两端源码使用，不是运行结果。[实施前核消费者声明](deepseek-harness-consumer-declarations.md)取同一来源的一项静态角度，不另算一次运行。[DSH 的 Agent Note 格式和归档](deepseek-harness-agent-note-format.md)、[两项持久化决定为何可并存](deepseek-harness-persistence-decisions.md)看实际选择、适用范围与后继。
- **把材料写成用得上的说明。** [pip：同一命令给三类交件](pip-engineering-document-examples.md#pip-hash-readers)分开实现说明、接手指南和使用说明；[pip 的源码构建迁移](pip-engineering-document-examples.md#pip-253-release-and-migration)依据另一固定版本的发布事实，迁移步骤没有实跑。[HtmlSanityCheck](htmlsanitycheck-architecture-choices.md)说明架构取舍；[Traffic Pursuit Unit](traffic-pursuit-runtime-view.md)说明怎样让运行视图看出等待与并发，都不是实际部署观察。
- **需求与行为验证。** [照护者津贴的就业问题](carers-allowance-employment-questions.md)分开办事困难、技术变更与产品指标；[英国 GDS 的键盘监测](gds-keyboard-accessibility-monitoring.md)分开实际操作、初查范围和定点复检。[pip 本地摘要命令](pip-cli-behavior-verification.md)已有限定隔离实跑，可从值、错误和权限看如何交证据。[CPython 测试运行器改动](reading-package-facility-check.md#public-cpython-test-runner)证明设施入口实际改变，不证已经跑遍全图。
- **性能与形式化证据。** [Redis 公开基准](performance-comparison-cases.md#public-redis-benchmark)只支持公开负载和环境下的差异，不能报告本方实测或生产场景。[CPython 分数近似](cpython-fraction-limit-verification.md)给实现变化后的限定复验；[TwoPhase 的公开反例](two-phase-commit-formal-verification.md)可以对照固定模型、配置和历史首判，不是本仓复跑，相关材料的使用范围见[模型与许可](../assets/examples/two-phase-commit-model-check/README.md)。

## 按工作选纸面示范

- **把用户结果排成工作。** [产品目标与需求](reading-package-product-requirements.md)、[一项工作怎么交验](scrum-reading-package-work-item.md)、[Sprint 待办与反馈](reading-package-sprint-backlog.md)分别展示需求、单项交件和排程；各自用所给范围，不代表实际项目授权。
- **设计、实现和迁移。** [比较完整版本读取的两套条件设计](complete-version-publication-case.md)、[报表断线怎样找回原任务](../assets/examples/recoverable-report-export.md)、[新增、重构与迁移的输入和对照](packet-change-input.md)与[填写结果](packet-changes-case.md)分别处理设计保证、恢复前置及向不同消费者交证据。
- **委派、接续和依赖交付。** [两个回件合成一件](agent-parallel-and-join-cases.md)、[等依赖再接](agent-activation-and-handoff-case.md)、[暂停与接续](agent-pause-and-resumption-cases.md)、[没有新事件时继续原件](../assets/examples/no-event-iteration.md)、[多阶段交付](ordered-delivery-evidence-exercise.md)，分别根据各题的承诺、权限和实收判断。不从这些题推平台可启动、可控制或已合入。
- **核实证据与复验。** [行为测试](reading-package-test-exercise.md)、[验证设施](reading-package-facility-exercise.md)、[故障原因和已有修复](troubleshooting-cases.md)、[性能纸面判读](performance-comparison-cases.md#performance-walkthrough)各有自己的对象、试题与答后对照；[工作项的实际开始和版本迁移](current-rules-paper-contrast.md)不是形式化模型运行结果。

## 采用工具或编制技能时的参考

- [Agent Skills 校验器的能力范围](agent-skills-validator-scope.md)：固定源码的静态解读，区分结构、宿主取件和实际交件；不是工具实跑。
- [判一个能力是否值得独立成包](../assets/examples/skill-pre-push-design.md)、[判断技能升级的证据](../assets/examples/skill-installation-and-matching-exercise.md)：外部编制者可以按自然请求试答，属于教学用的合成材料，不能当宿主真实评估回执。
