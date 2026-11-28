# 两阶段提交：公开历史首判事实卡

本页只转述与判定有关的观察值，不是工具日志、脱敏后原始日志或本次运行。配对模型、配置、来源和字节身份见[用例入口](README.md)。输出由上游 Statechart 管线调用 TLC；首判自报为 TLC 2.19（修订 5a47802），不能据此倒推当时安装的 JAR 字节。没有复制公开日志中的绝对路径、机器字段、进程号、精确时间或种子。

- **TwoPhase 反例，首判。** [公开原输出](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhase/verdict-1.out#L25-L85)，Git blob 65bace05d6847bba05ebb0bd2056f664024a0f4c。L25 有 1 个不同初态，L28 报 TCConsistent 违例。L34–78 的同一六状态依次是：双方工作中、r1 准备、管理者记 r1 已准备、管理者发提交、r1 接收并提交、r2 仍未准备而自行中止。L85 是生成 117、不同状态 52、待查队列 16。退出记录另为 12；证据是同轮轨迹和性质，不是退出码。
- **TwoPhaseFixed 基线，首判。** [公开原输出](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhaseFixed/verdict-1.out#L25-L37)，Git blob 790d0918a63648d639a77e1b701e696c79c2db3d。L25 有 1 个不同初态，L28 完成、未报错；L37 是生成 154、不同状态 56、队列 0。没有同目录固定的本轮退出文件，不填退出码。报告仅限两个参与者及该次启用的检查。
- **TwoPhase 另有追加与绘图输出，不是反例首判。** [追加轮](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhase/verdict-2.out#L35-L47) L38/L47 和[绘图轮](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/TwoPhase/ChartRun.out#L50-L59) L50/L59，各有未报错和 76 个不同状态。追加轮仅继续判其余规则；绘图轮探索用于投影，别借它改写首判。轮次分工可追[上游固定实现](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/run.ts#L338-L380)。

## 先用事实卡，后对照判读

1. 保两对配置，找真正不同的动作条件。它改变轨迹的哪一步？第一处不变量违例又在哪一步？
2. 只拿到追加轮或绘图轮的未报错，能否报 TwoPhase 的 TCConsistent 已查无违例？
3. 只撤反例版的配置或它的相称首判，哪项判断失去依据？另一侧已经取得的证据是否也失效？

可用[只读回件](../../../skills/interpret-formal-verification/assets/templates/verification-result-readback.md)填写，再比[两阶段提交案例判读](../../../references/two-phase-commit-formal-verification.md)。
