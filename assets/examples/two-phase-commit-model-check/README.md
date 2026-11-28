# 两阶段提交模型：固定输入、取证与许可

本目录是一份可静态阅读的上游测试用例。两对原有模型和对应配置逐字保留，均来自 Cursor PSTACK 0.15.48 固定提交 [b7b93c36](https://github.com/cursor/plugins/tree/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus)。无新增模型、配置、启动器或运行程序。

- **反例版**：[本地 TwoPhase.tla](TwoPhase/TwoPhase.tla)、[本地 TwoPhase.cfg](TwoPhase/TwoPhase.cfg)。原件为 [TwoPhase.tla](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhase/TwoPhase.tla) 与 [TwoPhase.cfg](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhase/TwoPhase.cfg)，Git blob 分别为 e7504b7bfe17a37b79f4af00d1d2f715ddc21899、bbecf5002218920224d95830c738117990045ccf。
- **基线版**：[本地 TwoPhaseFixed.tla](TwoPhaseFixed/TwoPhaseFixed.tla)、[本地 TwoPhaseFixed.cfg](TwoPhaseFixed/TwoPhaseFixed.cfg)。原件为 [TwoPhaseFixed.tla](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/TwoPhaseFixed.tla) 与 [TwoPhaseFixed.cfg](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/TwoPhaseFixed.cfg)，Git blob 分别为 9cec1f87ca23424fea63685d010c729e3bb494da、bbecf5002218920224d95830c738117990045ccf。两份 cfg 均为 76 字节，内容完全相同。
- **许可及署名**：[PSTACK 的固定 MIT 通知](license-cursor-pstack.txt)。模型注释归因 Lamport 的协议；[TLA+ Examples 原示例](https://github.com/tlaplus/Examples/blob/b4f5c74b7cdd9cc7735ed9451858901d330b7815/specifications/transaction_commit/TwoPhase.tla)不是上面两个实际受检源文件，同时留[该版原 MIT 通知](license-tlaplus-examples.md)。如果复用相应实物，保随件版权及许可通知。许可只适用相应原件，不为真实项目、运行环境或此文稿全集授予发布权。
- **上游实际所见**：[事实卡及固定原输出入口](observed-facts.md)。本包只随精选静态事实、不随已提交原日志的完整字节；可离线阅读源与本地判断，不能称可在离线取到上游原日志或实际工具。

## 将来获准时怎样重跑这两对输入

1. 准备已获准的 Java 与官方 [TLA+ Tools 1.7.4](https://github.com/tlaplus/tlaplus/releases/tag/v1.7.4) JAR，验证来源和摘要；上游 [Statechart 固定源码](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/run.ts#L67-L70) 给该 JAR 的 SHA-256：936a262061c914694dfd669a543be24573c45d5aa0ff20a8b96b23d01e050e88。这里未随 Java/JAR，也未在本地验证启动；缺授权、工具、隔离和输出保留条件就不执行。
2. 将两对输入置于两个单独的新工作目录，分别从对应目录启动原生 TLC。扩展名保原件名；显式选择该对配置。下列是供另行获准后复核的调用形态，TLC_JAR 必须替换为已核的 JAR 绝对位置。本稿没有运行这些命令。

```sh
# 在暂存 TwoPhase.tla 和 TwoPhase.cfg 的独立目录
java -cp "$TLC_JAR" tlc2.TLC -config TwoPhase.cfg TwoPhase.tla

# 在另一个只暂存基线这一对文件的独立目录
java -cp "$TLC_JAR" tlc2.TLC -config TwoPhaseFixed.cfg TwoPhaseFixed.tla
```

3. 各自保原输出、实际工具身份、启用性质、非空初态、首个反例或检查终止及待查计数。按同一性质比对“反例版会触发、基线在给定范围无反例”；原生调用不等同 Statechart 的首判、其它规则追加及绘图整套管线，不承诺轨迹顺序、状态计数、输出字节或报告形式跟上游记录相同。取不到相称输出就报未证，不把启动失败、只看图或退出码写成性质结论。

若确需重做上游 Statechart 投影，另核兼容的 TS 宿主、Java/TLC、显式配置、独立新输出和视图代码许可，先审联网、安装或执行副作用。视图是会执行的脚本，本包不随它，也不承诺一键复跑该原管线。
