---
name: refactor-with-behavior-evidence
description: 在同一适用行为契约下，只读对照固定的保义候选与旧行为原证，或按明确授权重构内部结构并交新旧等价证据。不承接一般差分影响审查、增加承诺、修错或独立消费者迁移。
---

# 对照保义候选，或按旧行为重构

<a id="read-only-equivalence"></a>
## 只读对照固定的保义候选

已有保同一适用行为的委托和实际候选时，从[等价变化的比较范围](references/refactor-handoff.md#matching-behavior-inputs)查契约、候选、旧证和实际使用面。只读给相应结果：哪些观察支持保义，哪项有效约定明确被改变，哪项还缺同物证据；说明前提和最小下一查。没有相称旧证与候选观察不能报等价，也不因为缺原件报已失约。只取获准的既有材料，不实施、不运行、不取删旧权。委托只问一般影响且不以同契约等价为目标，或实际新增、修错需不同产物时，本分支不接。

<a id="behavior-preserving-refactor"></a>
## 实施获准的保义重构

锁同一有效契约、实际消费者、相称旧行为基线、候选写域和实际验证许可；没有这些条件只交能核的部分和停点，不用读权限写改动。公共旧用法不能凭源码推断已经不用。

1. **先锁旧入口。** 从旧版原件用表征检查、重放或可比快照记录相称观察；写哪些是现实义务，哪些是原缺陷/内部偶然。缺关键基线只停等价宣告和相依更改，可查别的。检查要抓得住真正坏行为，又不锁定私有层次数。
2. **先减后改。** 按[等价变化的比较范围](references/refactor-handoff.md#matching-behavior-inputs)查支持不变结论的真实引用、依赖、配置或作用次序，找需按同条件复核的入口，不只搜符号。给真实模块、类型、共享边界与维护者追值的成本，定实际写域和负责人；有分派、阶段依赖或共用写域时，查首步、独立部分、共享状态和最小安全拆分。普通独立小改不补造分工。找无消费者的代码或重复约束，实际引用、动态入口和对外材料要看。改动一段追原入口不变再往下，未证或未达不叠改。
3. **先证迁齐，再核当次删旧许可，删后复验。** 只有权威原件证无外部兼容依赖、允许同波协调变更且确为内部简化，才安排内部同波迁移。先迁齐真实调用方；拟删前在同一候选组合查所有受影响入口的相称所见，含动态引用及重放等，不以导入或配置更名替实际行为。实见未达、行为未证或本次删旧没获准，分别记并停相依删除。齐了才按授权在同波删旧，并在固定删后组合复验相依行为；只有资格不报已删除。受支持且独立升级的旧用户走共存；旧支持义务已退出、受保护在途已收口、实际当次有权删除，三个都证得才撤，不用升级代在途。详见[同一行为回件与停止边界](references/refactor-handoff.md)。
4. **只在采用像素等价时走视觉分支。** 先定互相可比的旧/新入口、完整状态与截图基线，按原法非零为未达；不调工具或改基线凑绿。
5. **交差分和实际观察。** 给原候选、新制品组合、正常/异常所见、真调用者及受限范围；写读懂成本变化。没改善按权限撤本试改；原有缺陷或新功能另路，不在同一个等价判词中。就绪与接受/推送/发布分开。

本技能独立交等价变更与证据，不替代测试设施设计、产品选择或仓库权限。

现有保义实施及原法分支参照固定 [PSTACK Refactoring](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/refactoring.md)及[内部同波换接口](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md)，像素等价另参照[Visual parity](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/visual-parity.md)。Copyright (c) 2026 Lauren Tan，仅相关 PSTACK 改编随附[原 MIT 许可](assets/licenses/pstack-license.txt)。
