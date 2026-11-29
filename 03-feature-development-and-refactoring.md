# 功能实现与重构｜Feature Development and Refactoring

## 目的与适用范围

产品变更要兑现这次已经采用的行为，也要守住这次没有获准改变的约定。一条导出路径能产生新增字段，不证明旧读端还看得懂；把公共调用改到共同模块，能构建也不证明结果、错误和副作用不变。本篇说明怎样按真实变更选择工作，怎样在实际制品和使用入口证明这次做成了什么。

本篇面向实施、迁移、查影响和拟实施方案的研发 Agents。[产品目标与需求](01-product-goals-and-requirements.md)确定应有的行为和支持范围；[系统架构与行为设计](02-system-architecture-and-behavior-design.md)确定构件、状态、接口和失败处理。实施发现真正需要改变需求或协作边界时，带实际后果回相应主本，不用代码作新的产品决定。[测试设计与执行](04-test-design-and-execution.md)提供判据、设施及独立观察的做法，实施者仍要查自己实际交出的结果。[仓库](08-repository.md)处理提交、实际交付及各端接收；本篇不替项目接受、部署或发布。

首次交付也要保护已有数据、真实输入、依赖和已作出的承诺。持续支持还要识别有效接口、实际消费者和受保护在途。一个增量可以同时含新入口和仍须维持的旧入口，两类义务各验，不能凭文件新旧或采用本套的时点推定。共同对象、适用效力与证据见[总纲](00-overview.md)。

## 对象与术语

- **实现新承诺。** 在已采用的范围提供从前未要求的可观察结果。交实际候选、从承诺入口取得的新结果及仍有效的旧保护项。
- **修复已证失约。** 现行承诺不变，纠正已观察到的偏离及能解释它的机制。交原失败、最小修复、同条件的新结果及应保持的合法近邻。
- **保义重构。** 改进结构而保同一有效行为契约。契约包括消费者依赖的结果、错误、顺序、状态与副作用，以及已约定的其他性质。交结构改善和同条件保义证据；过去的缺陷不能因被快照记录而变成契约。
- **迁移调用者。** 让清楚的一批实际消费者从旧入口过渡到新入口，并处理真实新旧组合、存量数据与适用的在途责任。交本批可用候选、两侧实际观察和剩余支持。迁移可以提供新结果，也可以保持行为，不能只凭其中一个结果判整批完成。
- **影响意见与实施方案。** 影响意见判断一份已有差分在何条件下会破坏什么，允许只读、也不要求候选是等价重构。实施方案解决尚不能直接开工的真实依赖或未决做法，交可检验的顺序、候选边界和停点。两者都可以独立委托，交件本身不授写入或运行权限。

一项工作同时包含这些变化时，按真实依赖分可验证的小段，分别给验点和结论。例如先以同一旧用法检验共享解析，再让特定新消费者看到新增字段；后一项证据不能补前一项。

<a id="共同规则"></a>
## 研发规范

### 必须

- **按实际依据与作用点动手。** 确定所用的项目规格及其当前范围、本次许可和拟交对象。对配置或依赖改变，先核实际选择点、版本、优先顺序、共享默认和读入时点；对状态改变，先核谁能写、在哪生效、外部何时可见。不能确认高影响改动不会越出写域时，停相关动作，继续有权且独立的查证。委托已经明确的一处小改，沿现行依据办。
- **让差分和证据对应实际结果。** 固定比较参照、当前候选、实际组成、使用条件及独立预期。先观察一个能区分变化的结果，再推进相依增量。正向结果与应拒绝的情况各用适用入口核；旧保护项用现行约定和受影响消费者另核。构建选了候选头、合并组成还是固定交付件，按实际选择识别，不能共用一个绿灯。
- **保持合法状态及真实依赖。** 有共同不变量时说明由谁保持、怎么建立、怎样更新及失效时看到什么。调用方、配置或任务能独立取用才并行；争用同一数据或制品时，先分开本可独立的对象，仍需共同写入时再用实在的串行或协调办法。每段结束查自己的结果以及下游真正需要的部分。
- **限定未达、未证和停点。** 真观察违背有效约定才记未达；身份、前置或观察缺失，说明欠哪项和受影响的结论。出现不合格或关键缺证时停相依动作，保原件和当前状态。回退若会影响真实数据、已发生外部效果或受保护在途，先核可退条件及本次权限；先前有一份程序可启动不足以证明能恢复。

### 推荐

- 在边界把外来值转换为已知领域值，按领域需要区分状态，用结构减少无法成立的组合和重复判断。状态要从可信构造取得，更新和向外提供值也不得把它带回非法组合；会影响判断的可变字段不能通过旧引用被外部改写。仅复制外层不是隔离。明确定义的拒绝和未知外来类别分别处理，未知不能默认为成功。采用 TypeScript 时，可用判别联合和穷尽分支表达已知情况，运行时仍须核外来值、版本和形状；没有选用该技术时按项目实际机制做。
- 按一项真实用法选最小可交改变。先去掉已证无用的重复与传递层；拟改公共默认或删看似没人用的入口时，先查有效承诺、真实引用和依赖，不凭搜索为空。
- 一份同行能复判的精确差分和原观察，通常比新的流程层更有用。较大的难撤改变或真实分工，要事先说明依赖、独立证据与适合的回退条件；独立小改不因此增表。

### 禁止

- 为了通过收窄已生效的约定、换成较弱入口、降低断言或省掉本应完成的工作。不得把受理、仅能解析、单个部件成功、静态迹象或另一组成的通过报成实际消费者已得到所需结果。
- 不凭有权实施推出有权启用或撤旧，不凭新消费者通过、暂时未见旧访问或有可切回的版本宣称迁完。缺真实前置时不叠加相依改动；用户数据和业务状态不得成为未经授权的试料。

## 实践

先读本次要交的结果、项目当前依据和实际对象。已有足够的规格和委托，可以直取相应做法；若要决定产品承诺或设计所依的保证，先把确切待决交相应负责人。下面的简例只说明判据，不是实际运行记录或开工前置。

<a id="change-impact-review"></a>
### 审一个固定差分的实际影响

用[审查实际变更影响](skills/review-change-impact/SKILL.md)审新增行为、修复、迁移或重构。持有真实差分、能辨明的比较参照与候选及可读取的适用约定即可开始只读分析；不用先证明差分本来要保义。只问平台状态属于仓库工作；问这份变化通过什么机制会影响别人，才在此交影响意见。

1. **找到决定性的依赖。** 从新增、改变和删除的实际效果找出一两个事实：这些事实不成立时，哪个有效约定会破坏？沿真实调用追依赖锁及补丁、配置选择、持久表示、事件次序、间接引用或其他消费者。仅移址时查动态指向是否仍同物；有兼容层时查旧消费者实际语义和副作用；普通内部变化不套一整套跨版组合。
2. **逐项匹配证据。** 先定位原件并沿实际机制推导会不会到达；只有获准且相称时，再用固定依赖或真实候选上的最窄良性检查、观察当次输出。区分源码证据、推导排除、运行探针和正式入口观察。只读而未获运行权可用已存在的相称原件；没有观察就交最小补证，不用自己写的理想模型代真实行为。比如只换成一个确实会触发后续刷新回调的依赖版本，原先据“清理不会通知消费者”排除的重复刷新就需要重判。
3. **交风险、已排除和未证。** 给具体位置、触发条件、实际可达性、后果、所凭原件及最小下一查。仅搜索不到不证明不存在；静态可证明的一项不必另造演示。交意见不改候选、不处置远端，也不代人接受风险。

**采用 PSTACK Blast Radius 原法。** 以一两个决定性的事实为核，保存从定位真实源码、推演坏分支到运行同版真实代码的证据和原输出；必要且获准时才从实际应用入口观察。欠合格的真实探针仍可交普通静态意见和未证，但不能报原法完成。变化大或波及面广时，按下述 Arena 方法让多位评估者审**同一份差分**，各交实际影响和相应证据，不让他们实现另一份代码。回件列真实差分较不明显的效果、关键事实所达证据层、风险、已排除项及能证伪的最小检查。外发另看权限，原输出去除不该传出的材料。

### 实现采用的新行为

用[实现已采用的功能](skills/implement-verified-feature/SKILL.md)。输入是本次采用的新行为、真实入口和必要的旧保护项、当前制品和实施及验证范围；未采用的改法只形成方案或待决。

1. 从使用者真正要得到的结果倒推最小完整变化。找提供者、构建或其他组合、使用者实际入口及需要防守的失败面。为状态选择能保持不变量的形状及约束作用点；只有确实独立的交件才分派。接口与消费路径强耦合的一段由一位负责人统住，准备性的测试判据或调查可独立提供。
2. 先写不会随实现变动的验点，确认能从实际入口看到承诺。逐段实施，读回真正差分，再核新结果和受影响的旧用法。比如新增整批导入，一个合法批次应在约定读取面看到全部结果；如果后记录非法，按已采用的整批保证，源输入仍保留，任何目标记录都不应部分生效。能接受请求或先记录一笔不足以证明整批成功。
3. 交本次差分及固定的候选组成、从实际入口取得的新增与保持证据、缺项及停止位置。只有底层有结果而下游没观察，不报下游可用；准备好一个本地候选不报已交到多个使用者。

**采用 PSTACK Feature 原法。** 主事追所触系统，负责设计形状、规划、审阅，并在匹配的真实入口复核；不以亲手写代委派与独立复核。Architect 的形状选择看实在不同的责任及数据组织，较大或有争议的设计走独立比较；不把纸面方案数当实施候选。保四项推进判断：先过的阻塞步骤、能独立推进的工作、共享可变状态、最小安全拆分；确无某项仍说明原因，阶段变化重核。把文件范围、具名数据或状态形状、结构和成败判据交实施者。确定只有一种有效实现形态时交一个实现负责人；多种有效形态时用 Arena 交**分开的实现候选**。获委派而明确不准再派的执行者可负责该差分，仍须与写入分开的复核。不可因改得少自行省掉原法环节；必要条件缺失，交合法范围已做及确切缺项。按可验小步组织提交及后继。所采原法遇到设计仍有实质争议时，另按 Interrogate 做获准的产品行为反验，逐件复核所指原结果；这不代实现 Arena 选案。形成 PR、外发及进一步交付各按实际许可和仓库做法。

#### 两种 Arena 怎样取用

Feature 的 Arena 选能交付的新实现；Blast Radius 的 Arena 合并对同一固定差分得到的真实影响。两种都先说清交件，用同一任务和固定材料，预定 3 至 6 条可据证判断的尺度并保在评判侧；候选席只见共同任务和输入。至少两份隔离产物，各交自己的结果和理由；候选不足不报完成。

只读裁判逐项看全部产物，保其真实供应商与发起者不同的依据；不要求所有候选分属不同供应商。发起者也逐件核判断和理由，择可维护的基底，只纳入有依据且相容的优点。必要时回到题意澄清，不把冲突取平均。合成之后再验实际实现，或复核合成影响结论及其真实探针，不能把输入候选的通过借给合成品。交所选基底、取舍、真实裁判结果或欠项及复验原据；未做交叉裁判时须标缺，不把没找到席位写成已做。只采普通小改或普通影响分析的项目，不因此增加 Arena、宿主或权限。

### 修复已证问题或改进性能

#### 修复已证失约

用[修复已证缺陷](skills/repair-confirmed-defect/SKILL.md)。取仍生效的承诺、同入口失败原件及能区别错误机制的证据。在办修复可单独读回核验；原因仍未知，交给[故障诊断](06-troubleshooting-and-performance-analysis.md)。新希望与已知约定不一致时，回需求，不拿“修错”改变产品范围。

在相称且获准的入口保失败。一个便宜、清楚的本地断言，先看它在旧版确实因所指失约而失败；环境坏或预期自己随候选一起计算，先修量法。切不到原入口时用最近且足以区分的证据，注明缺哪一层，不靠脆弱替身补一个先红。区分违反不变量的第一处与后来发现它的地方：合法条件原本应有处理就补那个职责；非法状态本不应产生，就修产生它的机制，不在下游悄悄吞掉、重试或丢原数据。

只改证据能支持的最小处。从匹配同一真实入口复核原失败已消失且正确结果出现，再核至少一个要保的合法近邻。例：仍承诺显示定长编号，旧输出丢前导零，修复除了查 `00428` 按原义显示，也查现有正常编号；若只要求新版本改编号格式，不能按此判旧版缺陷。交原失败、机制、候选差分、前后实际原输出与覆盖限制。采用 PSTACK Bug fix 原法时，主事亲自在匹配入口查证和验修，按原法委派调查与实施；用有区分力的实际观察排除原因，先证留下的机制，再定改法，跨函数边界先核形状。便宜可行时先固定失败断言再修；所用真实原输出、提交顺序和已获准的交付分别保全。诊断、实际修复和有权接受分别判断。

#### 性能变更的实施边界

单次性能修正取[故障诊断与性能分析](06-troubleshooting-and-performance-analysis.md)给出的真实工作、量法、机制和护栏。交同一有效工作量、完整正确结果、错误及相称环境下的前后观察；省掉已承诺的工作不是改善。只在受托持续试验时，用[持续改进可测性能](skills/improve-measured-performance/SKILL.md)固定量具与预算，一轮只改一个可撤因素并检验回归，交各轮保留或撤回证据。PSTACK Perf issue 与 Hillclimb 的量测要求和停点在06分别承接；不把循环强加一次修正，也不借其继续工作的条件越出许可。

### 改内部结构且保同一约定

用[按旧行为重构](skills/refactor-with-behavior-evidence/SKILL.md)的保义支。先固定应守的旧契约，取能分别捕获相关正常、错误、状态和副作用的实际基线。旧版有证缺陷单列；缺足用基线只交可证范围与下一检查，不签等价。覆盖别的消费者、编译或静态检查不替这份旧基线。

给一个能减少读者追踪成本的目标结构：值从哪来、哪能改变、读者需追几层和记哪些共享状态。先删已证无用的包裹与重复约束，小步移结构，每段沿同一使用面与旧条件对照。断言应在破坏有效行为时失败，只改私有路径而原义不变时仍成立。纯重命名也查字符串、配置、文档和动态引用指向；名称相同不能代源码与效果。交结构差分、受影响入口的同条件旧新观察、具体减少的维护成本和仍未证的行为。不改善的可撤试改按授权处置；发现新行为或已证缺陷另验。

**内部同波换接口。** 只在确证没有需要兼容的外部使用者、项目允许协同切换，且目的确是内部简化时，才迁齐实际调用者并验同一波的组合；当次删旧有权、依赖已经迁齐，才在这一波去掉旧接口及仅锁旧私有路径的断言，删后再验。仍受支持且独立升级时改走迁移。采用 PSTACK Refactoring 原法时，结构移动前固定可执行的行为基线，跨函数边界先明确架构形状，机械编辑与复核按其分工，较大改造用实际等价对照。

只有目标确是像素等价且选用 Visual parity，才先固定实际组件各状态、同条件基线与图差设施；先迁并核共享基础，再逐组件单独负责，从匹配的实际入口取图。原法非零图差即未达，不能调基准、设施或构件行为凑零。图差只回答像素，不代交互与状态证据。

### 迁真实调用者，按条件撤旧

用[迁移已有调用方](skills/migrate-existing-consumers/SKILL.md)。取生效的新旧义务、真实消费入口、升级控制权、实际配置和数据、仍须保的使用窗口及在途、本批准许的写入、检查与切换范围。不从没见活跃访问推旧支持结束。

1. 从实际选择点查可达搭配：谁在什么时刻依据哪个配置或身份选版本，哪个依赖会改变选择，切换是否改变已开始的使用。对现存且承诺支持的组合给相称条件与判据，不硬凑用不到的矩阵。若开写新格式而旧端还须读取、重放或后续回退，先证实际旧端能消费本批代表数据，或按已采用方式保实在的兼容隔离；只见旧端打开旧数据不能放行相依写。
2. 只迁获准的一批。固定实际基底与候选，按真实入口观察新请求、旧消费者按正常条件的新启动，以及受保护旧对象的相应读用。若样件只能在切换后新启动来读旧队列封存件，回报旧件仍可读，不报切前已启动的工作在切后续跑。真要证明续跑、重放、恢复或安全结束，另需同一在途身份、切换前后两个阶段及其实际结果。局部成功和未受影响入口的读回不能相互代替。
3. 交候选差分、本批实到的新结果、两侧适用观察、保持的对象和下一批条件。回退先看已有新写、外部效果、旧端和在途是否仍可恢复，有权才动；不能确认就停相依动作。旧支持实际结束、受保护在途安全收口、当次独立撤旧权限三项都实证，再在获准范围撤旧并复验。仍少一项就保兼容，只报本批实际所见。

### 没有现成窄做法时，先交可审的推进方案

明确小改已有办法、实际写域和验点时直接按相应做法，不重做计划。实际存在难撤边界、相互制约的产物或会改变做法的未知，而且本次需要先决定怎样推进时，交方案。只需为一件获准的复杂工作或几项互相依赖的有效约定排实际前置、验法和落地次序，可用[编排有依赖的研发工作计划](skills/plan-dependent-development-work/SKILL.md)，不把此入口当一般探索或开工许可。

先定可反驳的结果、粗范围和保留的性质；从最危险的未知倒推必要基线、隔离输入和验证准备。按小段写真实依赖、可独立边界、所交物、预期及失败后停哪里。比如最终需两个独立入口读同一份实际制品，先有分别可判的读取标准和可得的同版组成；任一没有实际读回，不给整个组合填已验。真实取舍仍未定时，若授权，仅用能区分该选择的可丢弃原型，从匹配入口取观察；原型不作正式实现或采用决定。

采用 PSTACK Figure it out 原法时，先交能被推翻的完成判据、实际粗范围、主要成本及阻点，再说明相称严谨程度和分段做法。实施前须有可用的验证入口和改动前真实基线；尚未获准建立或复核验法的，只交拟案。难以撤回的结构选择先按 Architect 对照实际可行的结构形状，比较状态归属、调用方式和耦合，再选其一。规模大或有实质争议时才采用 Arena 的独立候选比较；形状已定的机械工作不重复做选择竞赛。若另准开展，逐段留假设、最小变化、实际观察及保留或撤回；有分派时，实施和判定分开；若发现验法本身失效，先修验法而不下调产品结果。最后用整个真实产物核原判据，并将真实重复问题交后续改进。采用多阶段／多 PR 原法时，还须给实际独立项和相依顺序、各项单元/实际入口/性能三类验法及相应的人审条件，具体由计划能力承接。只受托写方案便交到方案为止，不先实现或运行。

### 交给下一位能核什么

交所用规定、实际候选和差分、证据所指组成与入口、已达和未达及仍未证、哪些可以继续和什么条件变化要复验。不照填另一份根表。已经存在的证据可沿用，须能证明对象、条件和适用判据未实质改变；改动改变了受影响对象或分发形状，就就地补证。正式接受、接收某次确切制品、实际加载和发布各按项目当前机制判，不从这篇的实施检查中取得。

指定差分需审注释和屏蔽时，先查它们实际保护什么。保许可声明、公共接口契约、确证由不可控外部因素强制的说明、代码无法表达的必要决定出处，以及已核确被格式工具或其它实际入口消费的指令。格式指令存在不等于任何 Lint 抑制都应保；真实正确性问题修其原因，不许静默禁掉规则。

**本库的相称复核是适配，不报完整 PSTACK No comments 原法。** 独立检查者只在指定差分按权限审注释或改说明，给所见、去留依据及具名整改点，不改应用代码。依据或许可不明时保原文，交未落实范围和最小待核项，不推定可删。实际负责者据原规则、真实符号和使用入口复核；获准且能落实的内部约束优先转成结构、类型、行为测试或静态检查。修应用与改注释各有实证，不能借一项扩大另一项范围。固定的 [PSTACK No comments](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/no-comments/SKILL.md) 与[其独立注释审查角色](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/agents/comment-sicko.md)另有穷举的例外及疑义、未获约束编码批准时的删除规定，不用本库保原文的规则替称原法已完整执行。

## 来源与许可

本篇的工程判断和用法由本篇维护，专业技能按适用目的实施；来源用于追溯实际方法，不是先读一遍才可工作。以下为本篇所用 PSTACK 固定提交 `b7b93c36be9bcc36a74db438e0fd385d660bc559`：

- [Feature][p-feature]、[Architect][p-architect]、[Arena][p-arena]、[Blast Radius][p-impact]及[Interrogate][p-interrogate]：实施分工、形状选择、两类候选及关键事实的实际证据。共用办法不抹掉两类产物的区别。
- [Bug fix][p-fix]、[TDD][p-tdd]、[Refactoring][p-refactor]、[Visual parity][p-visual]和[同波迁内部调用方][p-migrate]：按实际采用条件保原法；外部独立升级、在途和仍生效的兼容责任不套同波删旧。
- [Figure it out][p-figure]、[Prototype][p-prototype]、[Multi-phase plan][p-plan]、[分成可验的小步][p-small]、[减少共同写入][p-shared]和[按领域组织数据][p-domain]：按真实约束选能落地的做法。[No comments][p-comments]及[Comment Sicko 的范围][p-comment-agent]只用于实际采用的相应委托。
- 独立预期及匹配实际入口另参照 Superpowers 固定版的[可判的行为检查][sp-test]。参考专业方法不等于引入其全部规则、运行前置或采用许可。

本篇对上述 PSTACK 方法的改编保留其[原 MIT 许可][p-license]。如下许可只覆盖相关 PSTACK 改编，不声明本仓其它材料、外部案例或工具的许可，也不给实际运行、写入和分发其它材料的权限。

```text
MIT License

Copyright (c) 2026 Lauren Tan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

[p-feature]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/feature.md
[p-architect]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/architect/SKILL.md
[p-arena]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/arena/SKILL.md
[p-impact]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/blast-radius/SKILL.md
[p-interrogate]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/interrogate/SKILL.md
[p-fix]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/bug-fix.md
[p-tdd]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/tdd/SKILL.md
[p-refactor]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/refactoring.md
[p-visual]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/visual-parity.md
[p-migrate]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md
[p-figure]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/figure-it-out/SKILL.md
[p-prototype]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/prototype.md
[p-plan]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/multi-phase-plan.md
[p-small]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/principle-sequence-verifiable-units/SKILL.md
[p-shared]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/principle-separate-before-serializing-shared-state/SKILL.md
[p-domain]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/principle-model-the-domain/SKILL.md
[p-comments]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/no-comments/SKILL.md
[p-comment-agent]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/agents/comment-sicko.md
[p-license]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/LICENSE
[sp-test]: https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/test-driven-development/writing-good-tests.md
