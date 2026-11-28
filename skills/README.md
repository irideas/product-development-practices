# 技能索引

先按这次要交的结果选入口，再读主稿和固定输入。只问事实或解释约定，不因此启动编写、运行或发布。每个技能的示范路径都不是工具授权。 第一次使用，参看[只读选路和有界委托](../assets/examples/pr-follow-up-and-first-use.md#first-read-only-route)。

## 组织工作、看仓库和保留理由

- [起草或修订工作项契约](draft-work-item-contract/SKILL.md)：给唯一权威实例的拟行范围、效力、交件与验点；不代采用、开工或接受。
- [接回已有工作（主稿路线）](../agent-orchestration-and-resumption.md#resume-existing-work)：从真实轨迹、工作区和成果恢复目标、已做与剩余，选择下面已有的实现、诊断或验证入口，在本次权限内继续。普通工作项也走这条，不补造运行控制协议；只读委托止于回顾或判断。
- [判定受控运行能否接续](assess-agent-run-resumption/SKILL.md)：仅在实际采用契约绑定和对应控制关系时，只读核绑定、控制、停证和相依写，交首步或停点；这项窄判断不代替上面的工作内容恢复。
- [建立仓库入口或只读接手](prepare-repository-entry/SKILL.md)：交阅读／工作入口，判当前仓库实际版本和冲突；不创建托管仓或执行初始化。
- [完整预推检查](pre-push-checks/SKILL.md)：实际已改且本次明确拟推才核目标、差异、影响与证据；不推送。
- [编写拉取请求说明](write-pull-request-description/SKILL.md)：为实际拟交差异写评审正文；不自动开 PR、回复或合入。
- [查明或维护 Agent Note](maintain-agent-notes/SKILL.md)：核长期采用理由、已有范围和后继；不记进度或自行移动。
- [判归档资格或完成获准移置](archive-agent-note/SKILL.md)：只读可交资格和缺证；实际移置另核许可、双向引用和原义。

预推练习中的 reader-bundle-r11 绑定 shared-head-r11，PR 练习同名件绑定 reader-missing-page-r11。两题各用自己的工作头和观察，不可互证。

## 从需求、设计到证据

- [澄清产品目标与需求](clarify-product-requirement/SKILL.md)：交可区分问题、目标、需求及待决定的原据；不写已经定案的外部文种。
- [比较同一行为承诺的两套设计](compare-behavior-designs/SKILL.md)：固定同样约定，比较真实备选的成立条件、影响与反例；既定设计的一次失败不触发双方案比较。
- [只审差异的实际影响（主稿路线）](../feature-development-and-refactoring.md#change-impact-review)：交会破坏什么、哪些风险已经排除、哪项仍未证，不因此接手实现或推送。
- [实现已采用的功能](implement-verified-feature/SKILL.md)：落实确有授权的新行为，分开新增与保留、逐段交实际证据；委托只读时只交判断，不改实物。
- [按旧行为重构](refactor-with-behavior-evidence/SKILL.md)：钉住旧行为，改结构并证同条件等价；独立升级的旧消费者另按兼容过渡。
- [设计行为测试并判读证据](design-behavior-tests/SKILL.md)：交能判错的用例，获准才从真入口执行；不为此另建项目设施或代接受。
- [建立或维护项目行为验证设施](manage-behavior-test-facility/SKILL.md)：交可复用的驱动、地图、实驱及清理取证；不借维护改产品。
- [建立或维护项目形式化验证](manage-formal-verification/SKILL.md)：按实际承诺选方法，建立可复跑项目检查或按源码变化校准；按采用的方法和本次影响保留基线与所需证据，逐性质记录同步点。
- [解释已有 TLA+ 模型检查记录](interpret-formal-verification/SKILL.md)：按模型、配置和同轮 TLC 或 Statechart 的实际记录判读覆盖和反例；不重跑，不判读其它证明或代码验证的结果。
- [审查性能比较](review-performance-comparison/SKILL.md)：核可比条件、范围和观察所支持的性能结论；资料不足不代实际度量或决定采用。

## 编写或修订实际文种

- [写需求规格](write-requirements-specification/SKILL.md)：把业务及采用约定写成可判规格，不代主持需求选择。
- [写或核架构描述](write-architecture-description/SKILL.md)：如实表达现行、拟议或已采用的范围、构件和行为。可以说明备选和待决事项，不能把它们写成已采用。委托要求比较或选择架构方案时，走[系统架构与行为设计](../system-architecture-and-behavior-design.md)。
- [写独立接口规格](write-interface-specification/SKILL.md)：使接口两端遵守同一行为约定；已有主本只需准确引用时不另创。
- [写运行与恢复说明](write-operating-and-recovery-guide/SKILL.md)：说明实际前置、操作、异常和授权停点；不运行、恢复或发布。
- [审读或修订专业文稿](edit-technical-document/SKILL.md)：保持现有专业约定，查清读者、条件和证据。若交件是架构责任及行为的专业表达，以架构描述为主，不平行重写。

## 将专业工作编成技能，核升级和取用

- [设计可复用技能](design-reusable-skill/SKILL.md)：判断委托是否值得独立，交触发、步骤、随件及不应路由近邻；不把知识点或同功能换名造新包。
- [审查技能变更](review-skill-change/SKILL.md)：固定前后实际版，查原目的是不是仍可完成；安装、发现、正文加载、实际取件和结果要分别有证。同模型读稿不代跨家族盲评。
