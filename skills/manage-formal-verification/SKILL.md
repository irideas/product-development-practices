---
name: manage-formal-verification
description: 为具体项目建立或维护针对一项关键性质的可重复检查。适用于给项目采用的模型、实际代码、定理等受检物建立入口，或受检物、承诺、运行条件变化后校准已有检查。不用于只读解释历史输出、替项目制定承诺或签收产品。
---

# 建立或维护项目形式化验证

先说清哪条已采用承诺关系到谁、什么失效会改变决定，以及普通测试难以覆盖什么。按实际问题选一项或少数有关性质，在项目真实入口用够用的检查；若只有一次已有结果要解释，不另建入口。

- **建立**：针对明确的受检物还没有可用项目检查；按[建立可复跑检查](references/establish-project-check.md)固定采用依据、受检物、真实入口和方法。项目已采用的模型可以独立受检：真实项目入口可重跑，覆盖、结果和相称接用已有原证，即可交该模型层的项目检查；产品实现及其对应另判。仍待采用的设计或只有挂名入口时，交设计、草案或缺项。
- **维护**：已有检查，受检物、入口或条件需要核对时，按[让检查对准当前受检物](references/maintain-project-check.md)保旧原据，查实际差异和所选方法。能证性质、覆盖、入口和工具不受影响，可保旧点及原件，不另造故障或重跑。新关口、检测路径变化或可能漏过高影响错误时另核指定失败；实际试改须撤销复验。只改获准验证资产，不借维护改产品。
- **只读解释**：只要求判读已有结果时，不走本包。TLA+ 模型检查结果按宿主实际可用入口转「解释已有 TLA+ 模型检查记录」；其它证明或代码验证按各自的方法和原件解读。若没有相称入口就明说，不凭图建模型、重跑或更新同步点。
- **先决条件不足**：身份、采用依据、相称工具、隔离或操作许可缺失，只交已核材料、确切缺口和可继续部分。不把范围外的通过补成证据。

项目采用技能时可用[项目检查入口模板](assets/templates/project-check-entry.md)；采用工程脚本、工作流或已有原生入口时，交用法、真实配置、相称证据和调用位置，不另造技能。建立和维护共用[验证与同步回执](assets/templates/check-and-sync-record.md)。空模板不是可安装成品。实际交件写本项目命令、受检物身份、工具、覆盖及原证；首次交付可复用入口、接手条件变化或承担高影响验证时，由非作者按同版实际随件无补讲地核入口与结果。实际函数的有限检查怎样设计、可交什么，见[分数近似验法示例](references/bounded-check-example.md)。只有设计、草案或未走通的入口时，据实交状态及缺项，不报项目检查已建立。同版原证足用且本轮只复核原件时，不报本轮重跑。

明确采用完整 PSTACK 方法时，按同包适用的[建立](references/establish-project-check.md)或[维护](references/maintain-project-check.md)原法条件核实际原件；普通无影响复核不能代原法要求的原样复跑。缺权限、入口或所需原证，保已证范围，不报该原法完成。

生成及维护原法分支参照固定 PSTACK [生成形式化验证技能](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/create-formal-verification-skill/SKILL.md)和[维护形式化验证技能](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/maintain-formal-verification-skill/SKILL.md)。相应改编 Copyright (c) 2026 Lauren Tan，随包保[完整 MIT 许可](assets/licenses/pstack-license.txt)；不为其它材料扩大授权。
