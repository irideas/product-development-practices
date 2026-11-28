# DeepSeek Harness 怎样统一 Agent Note 的写法，又保住当时的决定

接手一个迭代多次的仓库，Agent 往往要判断一份写过取舍的文件是不是仍在讲计划。DeepSeek Harness 发现，仅依赖从相邻记录抄格式，会让提案和实施事实混在一起。记录进了实施目录，正文却还像尚未开始；状态行一致也救不了这种歧义。

## 当时比较了什么

[统一格式的中文记录（归档前，L1–32）](https://github.com/deepseek-ai/deepseek-harness/blob/bbf599483ecb2a182c7ce31f2facc7a20cb6005a/.agents/notes/implemented/process/2026-07-05-uniform-agent-note-format.zh.md#L1-L32)提出统一正文的关键部分：提议描述尚待发生的选择和验点，实施后的正文改写成真正选了什么、放弃什么、实际后果是什么；否决保留提案，读者仍能理解其吸引力和落选依据。对于真正有项目特点的技术段落，作者可按需要组织，不为校验格式拆散正文。

只统一标题和状态行更省事，但读者面对的正文歧义仍在。强制所有技术章节套同一完整顺序更容易机械检查，却容易牺牲大型设计的自然组织。记录选择居中做法：让读者依赖的正文骨架与形态可校验，给复杂技术内容留下自由。正文提到 `doc-sync` 中的检查；这证明该 Note 如何描述检查规则，不是某个提交的 CI（持续集成）运行记录。

## 归档时真正留下了什么

所取前版中文件位于 `.agents/notes/implemented/process/`；所取[归档版（L1–17）](https://github.com/deepseek-ai/deepseek-harness/blob/c7f66d13a646ae54926bc3784f7544db643d6653/.agents/notes/archived/process/2026-07-05-uniform-agent-note-format.zh.md#L1-L17) 位于 `.agents/notes/archived/process/`，仍写原来的 `Status: implemented`；字节对照只新增了一行 `Archived: 2026-09-30`。读者从归档版仍能看到问题、被选择的解决方法、舍弃的方案及后果。相比把历史改写成一段摘要，这样可回到当时真正要解决的问题。

现在从归档版能核到**正文保留和实际新位置**。不能仅凭两份文件推知谁批准、哪些读者的相对引用已经逐一检查、格式检查实际在哪些提交通过，或该程序现时仍如何执行。两份同期仓库许可证为 MIT；这里转述现有公开原件，没有复制其他旧资料。

## 另一个固定版本怎样规定封存

[DSH 的中文规则](https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/39163dd30f703a79079e2d2446545cff3c453738/.agents/notes/README.zh.md)以活跃的状态和类别目录树供接手者查找，不另外维护集中索引。[冻结说明](https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/39163dd30f703a79079e2d2446545cff3c453738/.agents/notes/archived/AGENTS.md)与[执行归档的项目技能](https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/39163dd30f703a79079e2d2446545cff3c453738/.agents/skills/dsh-archive-agent-notes/SKILL.md)要求把英文、中文和伴随记录完整移置，两份正文只在状态下加同日的归档日期，按原工具重录伴随记录，在旧封存完整匹配之后仅追加新封存哈希。若现行材料过去指向这份 Note，指到现在的权威原件；确为追历史才改指归档新址，无需要则按授权去掉旧入口。该项目不查看、验证或修复源于封存 Note 的正文引用，也不能据此宣称它们仍可用。其归档技能另要求聚焦封存测试与验证、运行该仓的 `doc-sync`、`lint` 和 `git diff --check`；[DSH 预推技能](https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/39163dd30f703a79079e2d2446545cff3c453738/.agents/skills/dsh-pre-push-checks/SKILL.md)按实际待推差异选额外证据，不重复同一份仍有效的结果。本案没有执行这些检查，也不把工具和双语结构施加给其它项目。

这是上述固定规则的内容，不是本案早期移置动作的全量运行日志。读到原记录与归档版、确认封存后正文相同，不能代替检查实际项目的新旧权威入链。

## 读者可以怎么用

- 当被问“为什么不是只统一头部”时，先解原记录的该段，能答就交原有出处。要改变当前正文约束，另找当前生效规则和采用决定；归档稿不是新的授权。
- 若你要判断另一份 Note 可否归档，先只读查当时的确切范围、仍会用它的支持线，拟归档位置是否占用，以及哪些现行、历史入口还需打开它；如果该项目要求读者仍能沿正文打开必要原据，再查那一侧。资格、可读和移动权是三个不同结论。采用上述封存约定的项目，不因普通保义对照去验或修封存出链。不要把这个历史实例当作任意 Note 已脱离当前用途的证据。
- 此处核对真实取舍和原件，属于维护方法；独立判断历史资格或实际移置才试用归档路线。[主规范](../11-agent-notes.md)说明两路的条件，可分别用[维护](../skills/maintain-agent-notes/SKILL.md)与[归档](../skills/archive-agent-note/SKILL.md)，本例不授予宿主、推送或迁移权限。

**贴近的错判。** 只看到归档版 `implemented` 就声称当前所有版本仍适用，或拿不到前版还推断整个动作只更一行。前者缺当前依据，后者缺用于逐字比较的来源。相反，如果仅凭移动到历史区就报整个决定已被否决，也超出了实际改动。
