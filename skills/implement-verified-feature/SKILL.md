---
name: implement-verified-feature
description: 实现已经采用的新功能或新增可观察行为，逐段把约定落实到获准的真实变更，交每个受影响入口的同版证据。只读解释、未采用提案、保持旧行为的重构或已证缺陷的专项修复，不用本技能代办。
---

# 实现已采用的功能

从项目已经采用的目标和适用入口起步：使用者会看到哪一个新结果，什么仍按旧承诺，谁会用到，实际许可到哪。普通一项有明确范围的功能，由同一个实施责任者处理发现的依赖、完成组合和交件，不因查不同问题自动换负责人。若只获准准备方案，交可证的边界及下一步。

1. **定一条可验的用法。** 定真实输入、正在生效的规范、从哪里能观察完整结果及会破坏它的最小情形。沿[新增与保持项](references/feature-handoff.md#new-behavior-and-holds)核共享依赖与旧消费者。把本项允许调整的结构、还要守的性质与改动真正作用的地方分开。
2. **选最小能完整工作的结构。** 写数据形状、状态责任、接口及失败后果。确有不同实现和取舍时在相同目标上比较；能靠一位负责人稳定交件则不拆。若有人能提交独立前置，写清他交什么、从哪里取、谁核进实际候选。
3. **实现并从真实入口看结果。** 用预先固定的判据做可撤小步，跑获准的正常、需要拒绝的场景和当前须守的旧用法。共享变化回真正组合；只测试构件不能代真实用户入口。如果出现未达或缺关键条件，由本项负责人保原件、修可控部分或把具体问题交相应负责人，再接回继续。
4. **交可使用的候选与必要证据。** 给实际改动、使用入口、这次兑现的效果和仍有的缺项；从[可填写的最小回件](references/feature-handoff.md)选项目已有位置即可。若本次还要交给某个接收方，用与该方实际对象匹配的观察；没有他的回执，只说本地或当前范围。接受和发布按项目实际约定另办。

项目确实采用 [PSTACK Feature 原法](references/feature-handoff.md#pstack-feature)，才取原法小节，其中包括不同实现的 Arena 选案和设计有实质争议时的 Interrogate。未采用的普通项目不用加载或完成这些专有步骤。

本包分工和实现候选选择的原法部分改编自固定 [PSTACK Feature](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/feature.md)、[Interrogate](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/interrogate/SKILL.md)及[Arena](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/arena/SKILL.md)。Copyright (c) 2026 Lauren Tan，仅相关 PSTACK 改编随附[原 MIT 许可](assets/licenses/pstack-license.txt)。
