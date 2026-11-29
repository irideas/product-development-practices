# 采用 PSTACK 时的架构探索与短原型

只在项目采用相应固定方法并有足够的读、写、试验许可时取用，不改变普通架构设计的职责、规模和判据。

<a id="pstack-architect"></a>
## Architect：追系统，比较真正不同的形状

已采用完整 Architect 时，写代码之前沿真实使用追所有受影响系统、构件、状态和依赖，构造两种关乎类型、接口和责任的实质不同形状，再选状态有主、路径少、调用者须知最少的一种。重复加补丁说明可能该重划结构；实施暴露新约束就回查。普通设计若只有一条确实可行的路，不需要凑两个；不能在确实只有一份方案时冒称已经完成原法的双案比较。

采用该架构原法，设计较大或有实际争议时就用 [Arena][arena] 代替单席草图，不需要第二次选是否比较。先冻结同一题意、实际交件和三至六项尺度，后者只在评判侧；从隔离位置取得至少两份实物。发起者逐件按尺度亲读，另以非发起者供应商的实际只读裁判核对。发起者模型未知时按原法用候选池第一个实际模型并标供应商未核；工具拒绝时找近似的同族有效模型、再下一允许项，仍不能取得可以按原法明示跳过，不报完成跨评。项目另有独立评审要求的仍按项目做。择可维护底稿，只纳入相容的有价值差异，按真实判据复验合成物；真实趋同保共同点，根本冲突重新核条件。交实际候选、取舍、裁判判词或跳过理由、合成复验和掉队；未处理必要比较或未按许可例外不能称已走完。

<a id="pstack-prototype"></a>
## Prototype：用最小可撤结果决定未决项

锁会改变什么决定和怎样区分备选，先看已知先例。授权允许才在正式源码之外做少量可切换的真实原型，按决定从相同实际入口观察行为、时间或交互，不先补正式交付的无关部分。交实际产物、用到的输入/观察及取舍；能判断后即停，原型的局部成功不扩成正式实现、容量或发布保证。

改编自固定 [Architect][arch]、[Arena][arena]、[Prototype][proto] 与[探索设计空间][space]。Copyright (c) 2026 Lauren Tan。仅上述改编随附[原 MIT 许可](../assets/licenses/pstack-license.txt)，实际工具与许可按项目另核。

[arch]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/architect/SKILL.md
[arena]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/arena/SKILL.md
[proto]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/prototype.md
[space]: https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/principle-exhaust-the-design-space/SKILL.md
