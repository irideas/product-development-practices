---
name: manage-behavior-test-facility
description: 为具体项目建立或维护可复用的行为验证入口、驱动、功能地图及取证清理；适用于没有设施、现有验证说明漂移或需查明验证覆盖。不替产品定预期，不代单用例测试或工程接受。
---

# 建立或维护项目行为验证设施

交件目标：后继执行人能识别真实运行物，在获准环境由实际用户入口驱动、取回证据，失败时能区分说明、驱动与产品。

- 当前项目没有相称设施且受托建立，读[建立方法](references/build-facility.md)。若已有普通手工路径而受托交程序化设施，保可复用的真实路径，补缺少的可调用性及验用。采用 PSTACK 生成时按[生成原法](references/build-facility.md#pstack-generation)查拟交的项目入口；已有手工取证或一份历史结果不算其验用。对象不唯一或权限不明时先澄清，不另造并行设施。
- 已有可用设施和真实驱动，只缺功能地图或地图已过时：只补地图且有权写入时，沿现有真实入口补写或修正映射（按[功能映射方法](references/build-facility.md)第 3 步），不另造驱动；只问覆盖时交已有证据、地图缺项和所需证据，不改地图或设施。已有设施且受托修说明、驱动或地图项时，走[按范围修正](references/check-facility.md#scoped-maintenance)，从原入口和实际影响判断能否交审。已明确采用 PSTACK 整图维护时，走[整图巡检](references/check-facility.md#pstack-full-pass)，交全图结果；仅委托查全图覆盖不自行获得写入授权或切换方法。只核单个产品行为时，不借“维护”改工具。
- [功能地图与验用记录](assets/templates/verification-facility-map.md)写具体的启动/就绪/驱动/期望来源/清理和逐功能真实状态。共用约束：真实入口，副作用可查，必要证据不被清理，独立环境或严格串行；只有获准才执行或改设施私有目录，不改产品、不默认开 PR。没有实驱只交方案或待验件。

生成及巡检分支参照固定 PSTACK [生成验证技能](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/create-verification-skill/SKILL.md)和[维护验证技能](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/maintain-verification-skill/SKILL.md)。相应改编 Copyright (c) 2026 Lauren Tan，随包保[完整 MIT 许可](assets/licenses/pstack-license.txt)；不为其它材料扩大授权。
