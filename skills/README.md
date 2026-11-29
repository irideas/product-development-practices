# 技能索引

按本次实际需要交的结果选，不按主题名、文件名或示范标题启动。每项先给技能入口，同行主稿说明专业约定及其实际用法。只读、拟稿、获准实施和有权接受分别判断；任何入口都不授予安装、运行、写入或公开权限。只问事实或解释约定时，先答适用依据与证据，不启动整套工作。要理解技能如何实际达成一项结果，可按需看[实践案例](../cases/README.md)；不用先做案例才开展项目工作。

## 产品和系统：先明确要改变什么

- [复看产品实际成效](review-product-outcomes/SKILL.md)：依据已采用目标和同口径直接结果，分清真正完成、代理信号、总量不足和归因；不取新数据或改线上。[复看实际成效](../01-product-goals-and-requirements.md#复看实际成效并更新已承诺的范围)。
- [判断产品机会与投入取舍](evaluate-product-opportunity/SKILL.md)：在真实限制下交投入与舍弃的建议、证据及最小补证；不代选择具体产品承诺。[判断机会](../01-product-goals-and-requirements.md#product-opportunity-assessment)。
- [澄清一项产品需求](clarify-product-requirement/SKILL.md)：从真实反馈交拟目标、可观察结果和待决；仅核已有成效或持续复看走[产品目标与需求](../01-product-goals-and-requirements.md#实践)，不重写需求。
- [形成可比较的系统行为设计](design-system-behavior/SKILL.md)：目标已知但行为、责任或关键接口未定，交首案、近邻及待决。[系统架构与行为设计](../02-system-architecture-and-behavior-design.md#实践)。
- [比较同一行为承诺的两套设计](compare-behavior-designs/SKILL.md)：已有两份真实候选，只比较同一组条件、成立与分歧；不把一个现有失败扩成设计竞赛。[系统架构与行为设计](../02-system-architecture-and-behavior-design.md#实践)。

## 实现、测试和分析：交动作或交判断

- [实现已采用的功能](implement-verified-feature/SKILL.md)：落实已采用且本次明确获准的新行为，逐段交真实证据。[功能实现与重构](../03-feature-development-and-refactoring.md#实践)。
- [审查实际变更影响](review-change-impact/SKILL.md)：从固定的新功能、修复、迁移或重构差分，交机制风险、已排除和未证；仅只读时不运行或修改。[影响审查](../03-feature-development-and-refactoring.md#change-impact-review)。
- [按旧行为重构](refactor-with-behavior-evidence/SKILL.md)：固定同一行为承诺及旧结果，按权限审保义候选或实施并证实际前后；不接一般新增影响和独立调用方切换。[功能实现与重构](../03-feature-development-and-refactoring.md#实践)。
- [迁移已有调用方](migrate-existing-consumers/SKILL.md)：按有效新旧约定保护独立升级调用方与在途，交获准批次的候选和观察；不顺手撤旧。[迁移与撤旧条件](../03-feature-development-and-refactoring.md#迁真实调用者按条件撤旧)。
- [修复已证缺陷](repair-confirmed-defect/SKILL.md)：约定、失败和机制已有相称证据，才按授权做最小修、同条件验证并保合法近邻。[修复已证问题](../03-feature-development-and-refactoring.md#修复已证问题或改进性能)。
- [设计、执行或判读行为测试](design-behavior-tests/SKILL.md)：新用例固定独立预期；仅执行已定用例不重设计、不加跑；请求只读时按实际原件判读。[测试设计与执行](../04-test-design-and-execution.md#实践)。
- [建立或维护项目行为验证设施](manage-behavior-test-facility/SKILL.md)：交可复用的入口、地图、驱动及清理。只核覆盖不重建设施。[测试设计与执行](../04-test-design-and-execution.md#建立和维护项目行为验证设施)。
- [建立或维护项目形式化验证](manage-formal-verification/SKILL.md)：按实际性质建立或维护模型、代码或证明检查，如实标明方法与范围；直接逐项运行实际函数是有界行为测试。项目原生入口不强制另做技能。[形式化建模与验证](../05-formal-modeling-and-verification.md#实践)。
- [判读已有形式化验证结果](interpret-formal-verification/SKILL.md)：TLA+ 读同轮模型检查；证明、SMT 或直接代码验证另按实际命题、输入、适用域和原输出判断。不安装或重跑。[形式化建模与验证](../05-formal-modeling-and-verification.md#实践)。
- [诊断已观察到的系统故障](diagnose-observed-system-failure/SKILL.md)：从原入口判首先失约的环节；按授权只读原据或做相称现场取证、复验现有修复。[定位已经看到的失约](../06-troubleshooting-and-performance-analysis.md#定位已经看到的失约)。
- [持续改进可测性能](improve-measured-performance/SKILL.md)：固定实际量具、边界与护栏，逐轮验证获准改变及留撤，不代一次测量或旧数字复核。[一处性能修正和持续改进](../06-troubleshooting-and-performance-analysis.md#一处性能修正和持续改进何时分别开展)。
- [量测实际系统性能](measure-system-performance/SKILL.md)：新取数据时，从获准真实入口做明确的一次粗估、核采用预算，或公平比较两个真实候选；仅复核已有结果不运行。[取得一组新的性能量测](../06-troubleshooting-and-performance-analysis.md#取得一组新的性能量测)。
- [复核已有性能证据](review-performance-comparison/SKILL.md)：只读复核已有的一侧粗估、实际采用的预算，或同口径比较原件；不新测。需要先定位故障或新做测量时，不走只读复核，见[故障诊断与性能分析](../06-troubleshooting-and-performance-analysis.md#实践)。

## 研发文档：把已知专业内容写成可用的文种

- [写需求规格](write-requirements-specification/SKILL.md)：把已知目标、需求与采用范围写成可判规格，不代需求选择。[需求规格](../07-engineering-documents.md#实践)。
- [写或核架构描述](write-architecture-description/SKILL.md)：写清实际边界、结构、行为、部署及取舍；涉及这些判断的专业审读也由本包，不重开设计。[架构描述](../07-engineering-documents.md#实践)。
- [写独立接口规格](write-interface-specification/SKILL.md)：让双方据同一行为约定独立实现，待决行为交回设计。[接口规格](../07-engineering-documents.md#实践)。
- [写运行、排查与恢复说明](write-operating-and-recovery-guide/SKILL.md)：用真实前置和许可写操作、异常、回验、停点，不执行处置。[运行与恢复](../07-engineering-documents.md#实践)。
- [从实际证据写新工程稿](write-evidence-based-engineering-document/SKILL.md)：技术提案或采用记录、实现／接手／使用说明、已有验点和观察、发行差异和经核实的过渡说明；可整理已验证步骤，不另定技术步骤或执行。[从真实委托选文种](../07-engineering-documents.md#从真实委托选文种)。
- [审读或修订专业技术稿](edit-technical-document/SKILL.md)：查已有稿是否把事实、范围及行动说明白；不代专业设计复核，也不从无稿直接新写。[专业写作](../07-engineering-documents.md#实践)。
- [跟进实际拉取请求](follow-up-pull-request/SKILL.md)：一次快照、已获准的指定意见、持续到可交回各走一支，按同头和实际受检对象留实见；不靠旧绿放新头。[已有PR如何选路](../08-repository.md#已有-pr按委托选一条)。
- [写评审用的拉取请求说明](write-pull-request-description/SKILL.md)：从本次真实差异写可审候选，不开 PR、不回复或合入。[仓库评审与交付](../08-repository.md#实践评审交付和实际接收)。

## 仓库操作与技术决定

- [核验实际收到的工程交件](verify-delivered-artifact-receipt/SKILL.md)：从授权的实际收件份核固定身份和必要素材，区分发送、实收与加载或运行；不安装或代签。[证明实际接收了什么](../08-repository.md#证明实际接收了什么)。
- [建立入口或只读接手仓库](prepare-repository-entry/SKILL.md)：产品仓按委托交阅读／工作入口；纯分发时只交需要的阅读入口；接手核实际版本与冲突。[仓库建立与接手](../08-repository.md#实践)。
- [搬移引用并核其原义](move-reference-preserving-meaning/SKILL.md)：从旧、新读者或机器入口核实际落点和原答项，按权限只核或实改；能打开不等于仍有用。[仓库维护引用](../08-repository.md#实践维护引用与提交检查)。
- [让仓库不再重复犯同类错误](prevent-recurring-repository-errors/SKILL.md)：从实际重复错误或已采用的可判规则出发，核防线确实命中坏例且不挡合法条件；不代孤立漏选修复或预推。[仓库维护与防错](../08-repository.md#实践维护引用与提交检查)。
- [按实际差异做推送前检查](pre-push-checks/SKILL.md)：确有拟推改动且本次有推前委托才核影响和证据，不推远端。[维护引用与提交检查](../08-repository.md#实践维护引用与提交检查)。
- [核实或维护 Agent Note](maintain-agent-notes/SKILL.md)：找长期理由、补同一正本或指明后继；不记日常进度。[Agent Notes](../11-agent-notes.md#实践)。
- [判 Note 归档资格或获准移置](archive-agent-note/SKILL.md)：只读时交事实和缺证；实际移置另核许可、必要出入链与原义。[Agent Notes](../11-agent-notes.md#归档先判断资格再处理实际位置)。

## 工作项、智能体与技能

- [规划有依赖的研发工作](plan-dependent-development-work/SKILL.md)：按一件复杂委托或多项有效约定排真实前置、并行边界、候选与验法；不改契约，不启工。[从目标到可交增量](../09-agile-development.md#from-goal-to-usable-increment)。
- [起草或修订工作项契约](draft-work-item-contract/SKILL.md)：给唯一权威实例的拟议范围、效力、交件与验点；不代采用、开工或接受。[敏捷开发中的工作项契约](../09-agile-development.md#work-item-contract)。
- [接续一段已有研发工作](continue-development-work/SKILL.md)：据实际成果只读判首步、本人继续或向指定且获准的接手者交接；不排程、不汇合、不控制运行。[接续一件普通工作](../10-agent-orchestration-and-resumption.md#resume-existing-work)。
- [判断受控运行能否接续](assess-agent-run-resumption/SKILL.md)：仅在已采用相应运行控制时只读核原绑定、写入状况和相依限制。[编排与接续](../10-agent-orchestration-and-resumption.md#check-before-effects)。
- [汇合多份独立工作的结果](consolidate-work-results/SKILL.md)：取回各件，按委托核查或组装共同候选，交真实依赖、冲突与组合证据，不发派或代接受。[编排与接续](../10-agent-orchestration-and-resumption.md#实践)。
- [设计、修订可复用技能](design-reusable-skill/SKILL.md)：核可独立委托是否值得成包，交入口、实际随件和近邻判据。[技能编制与维护](../12-skills-authoring-and-maintenance.md#实践)。
- [审查已有技能变更](review-skill-change/SKILL.md)：固定前后版本，查旧能力、取用与验法，不安装；独立纸面评估不当跨模型运行。[技能编制与维护](../12-skills-authoring-and-maintenance.md#实践)。
