# DSH 会话导入：一次跳过究竟留下了什么

**拟议短规格，供导入维护者评审。** 现行依据限 [DSH #8342 的固定修订][版本]，不代表后来版本或项目已采用本稿。

## 谁会用这条要求

具有导入权限的 DSH owner 启用实验包后，从 Web GUI 把官网 ZIP 导入选定工作区，目的是找到旧对话并继续。维护转换和结果的研发人员需要保住区别：`skipped` 可能是没建新会话日志，也可能是日志已写、挂接报错。把后一种当作「没存」再整包导入，可能得到多份会话。[原目的和入口][目的]、[现行重导限制][说明]

## 固定修订已经说明的行为

- **转换未过，未建本会话的新日志。** 解析、转换在本会话写入以前；种子校验也先于持久层创建日志。只要附件服务存在且保存成功，符合条件的图片可能在此前另行存下；因此「未建新日志」不等于没有其他写入。[导入次序][次序]、[会话写入][写入]、[图片保存][图片]
- **日志已写、挂接调用报错；成员另核。** 会话写入函数返回后才尝试挂接。该调用报错时，导入器不删除会话日志；`skipped` 的理由含已存 Session ID，这个 ID 不计入本次成功 `sessionIds`，也不是 ZIP 中的源会话 ID。包说明描述了已存未附加的情形；但实际成员需另取目标工作区成员记录。Workspace 对外提供的 `sessionIds` 会过滤记录中的候选 ID，不能把 UI 缺席或这份投影缺席当作持久成员记录从未写入的证据。[导入次序][次序]、[挂接与日志][写入]、[包说明][说明]、[成员投影][成员]

这不是 `skipped` 的全分类。例如索引选中了档案不含的条目，也会报告跳过。[缺项与补位][补位]

## 拟议要求及验点

在支持的 ZIP、有效的目标工作区和导入正常返回的范围内，结果应让有权的调用方按同一源会话稳定区分「写日志前拒绝」与「日志已存、在与该请求绑定的受检时点确认不是目标工作区的成员」，不靠匹配诊断文字。后一情形保留可关联的已存 Session ID；若日志已存但当次成员状态无可靠依据，保留已知 ID，不报「确认未挂接」，也不以此建议重导。不改变成功列表只计完成写入及挂接调用的口径，也不扩大导入权限。

- **A：转换拒绝。** 固定 Host 测试中，`newest` 的问答全被撤回，测试预期它被跳过，并要求存储替身只见初选的 `middle` 和依限额补入的 `older`。将来验真实现时，应把同一源会话在此次请求中的结果与日志创建记录对起：若出现它的新日志，不能判为写前拒绝；原有日志不作本次新写。[A 测试源码][试甲]
- **B：写后挂接报错。** 固定 Host 测试让首次挂接在转交挂接替身前拒绝，断言只核含已存 ID 的 `skipped` 和另一初选项 `second` 的成功 ID。将来验真实现时，把实际存储的同一 Session ID、与当次请求绑定且时点明确的目标工作区权威成员记录、本次返回三者对照：日志存在、该受检点确认不是成员、结果能关联该 ID 且不计成功，才可报告该时点的已存未挂接。成员记录含该 ID 就不这样报；取不到对应时点的记录，只报告已证的日志与调用结果。若要断言本次挂接效果从未发生，再查同一请求的效果原据，或证实到受检点没有后续相依变动；不能让后来移出后的状态代从未加入。[B 测试源码][试乙]、[Host 替身][替身]
- **另一项不能被一并略过。** 限同档实际初选、或按有效限额与剩余名额进入补位，且前项失败未中断导入。后一项转换、写入及挂接均能完成时，分别验它自己的新日志、真实成员和成功 ID。未被选中的合格项不要求处理。[初选范围][初选]、[补位条件][补位]

## 待决定与未证

请有权维护者决定是否采用这项稳定区分、哪些现有调用方需保持兼容、是否另给 Web GUI 提示。不指定响应字段，不提自动重试、回滚或清理附件。上述两段测试源码用内存存储与挂接替身，不是一次真实持久化或产品验收；本次只读。取消、整档扫描失败和目标工作区失效不是单项失败的继续保证，本稿不核定它们的完整副作用。

[版本]: https://github.com/deepseek-ai/deepseek-harness/commit/b8c33a150423197729cdac73e420b00f2a9ffa6d
[目的]: https://github.com/deepseek-ai/deepseek-harness/blob/b8c33a150423197729cdac73e420b00f2a9ffa6d/.agents/notes/implemented/feature/2026-11-11-deepseek-chat-export-import.zh.md#L7-L38
[说明]: https://github.com/deepseek-ai/deepseek-harness/blob/b8c33a150423197729cdac73e420b00f2a9ffa6d/packages/experimental/deepseek-chat-import/README.zh.md#L160-L165
[次序]: https://github.com/deepseek-ai/deepseek-harness/blob/b8c33a150423197729cdac73e420b00f2a9ffa6d/packages/experimental/deepseek-chat-import/src/importer.ts#L194-L235
[写入]: https://github.com/deepseek-ai/deepseek-harness/blob/b8c33a150423197729cdac73e420b00f2a9ffa6d/packages/experimental/deepseek-chat-import/src/importer.ts#L545-L574
[图片]: https://github.com/deepseek-ai/deepseek-harness/blob/b8c33a150423197729cdac73e420b00f2a9ffa6d/packages/experimental/deepseek-chat-import/src/importer.ts#L326-L364
[成员]: https://github.com/deepseek-ai/deepseek-harness/blob/b8c33a150423197729cdac73e420b00f2a9ffa6d/packages/workspace/workspace/src/entity.ts#L102-L104
[初选]: https://github.com/deepseek-ai/deepseek-harness/blob/b8c33a150423197729cdac73e420b00f2a9ffa6d/packages/experimental/deepseek-chat-import/src/importer.ts#L166-L185
[补位]: https://github.com/deepseek-ai/deepseek-harness/blob/b8c33a150423197729cdac73e420b00f2a9ffa6d/packages/experimental/deepseek-chat-import/src/importer.ts#L238-L282
[替身]: https://github.com/deepseek-ai/deepseek-harness/blob/b8c33a150423197729cdac73e420b00f2a9ffa6d/packages/experimental/deepseek-chat-import/tests/importer.host.spec.ts#L101-L129
[试甲]: https://github.com/deepseek-ai/deepseek-harness/blob/b8c33a150423197729cdac73e420b00f2a9ffa6d/packages/experimental/deepseek-chat-import/tests/importer.host.spec.ts#L276-L287
[试乙]: https://github.com/deepseek-ai/deepseek-harness/blob/b8c33a150423197729cdac73e420b00f2a9ffa6d/packages/experimental/deepseek-chat-import/tests/importer.host.spec.ts#L333-L346
