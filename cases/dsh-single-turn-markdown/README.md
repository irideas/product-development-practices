# 只导出一个回合，也保住工具证据

一位 DeepSeek Harness 使用者要把一轮工作交给另一个助手继续处理：只复制最后回复，接手者看不到工具怎样得出结果；导出全会话，又会带上很多无关工作。[原问题和建议](https://github.com/deepseek-ai/deepseek-harness/discussions/12550)还包括多个回合、不同客户端和更多输出形式。这个案例完成其中一项：**维护者已有一份会话的逻辑事件时，离线导出一个正常结束的回合为 Markdown。**

## 把实际需求变成可交的范围

在固定 DSH 版本中，[已有 Markdown 出口](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/packages/session-query/session-log-export/README.md#L30-L34)输出整个会话，[真实 Host 路径](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/packages/session-query/session-log-export/src/index.ts#L133-L150)取得快照后调用同一渲染器。我们没有更换原入口。在[这个切片的有效规格](specs.md)中，新入口明确接收一份按序的逻辑事件和一个回合号。原 `turn/start` 与 `turn/end` 的同编号边界决定选取哪些事件；缺边界或未正常完成就拒绝，并且不打印全量记录。

这是可核的一次新增行为，选用[实现已采用的功能](../../skills/implement-verified-feature/SKILL.md)的普通分路（实际所用入口 Git blob `9f48d96eff6c1dd8b4e8f5e60567decd2ca8b29a`）。先从实际全会话渲染入口取该版基准，另在写实现前确定新输出、失效情形和继续生效的旧输出。实现放在[新选择器](src/turn-markdown.ts)与[一个可运行的本地入口](render-turn.mjs)，不动[原渲染器](src/markdown.ts)。

## 为什么先选事件，再渲染

若先生成整个 Markdown 再截一段，它已经没有原事件的配对信息，标题或会话文件位置也可能一起流出。新入口先用[已有的逻辑回合边界](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/docs/subsystems/session.md#L27-L47)选一个正常结束的区间，再交给原渲染器。它沿用原格式中人、工具和最终回复的显示规则，也沿用不显示系统消息、开发者上下文和内部推理的边界。新页只用 `# Turn N` 做标题，不传全会话标题或源文件位置；**范围缩小不等于脱敏**，选中回合的可见工具参数和结果仍要在分享前检查。

## 用真实入口取得的交件

从本目录用已有 Node.js 24.22.3 运行，不联网、不安装依赖。示例是用已核字段构造的[合成逻辑事件](sample/committed-events.json)，只覆盖选择与渲染读取的字段，不是真实会话或能交给 DSH 持久化读取器的文件。

```sh
node --permission --allow-fs-read="$(pwd -P)" ./render-turn.mjs --turn 2 < sample/committed-events.json
```

- 该命令实际退出 0，得到[本次输出](sample/turn-2.md)。第二回合的提问、工具名称和参数、计数 `7` 与最终回复都在；第一回合、全会话标题、源路径及样例中用于辨别的系统和推理文字未出现在导出。
- 只撤第二回合的结束记录时，退出 5，标准输出 0 字节；只把关闭原因改为中断时，退出 6，也不出件。回合号不存在时另报没有该回合；没有选择参数也不会退回导出全会话。
- 在改动前后从原全会话函数重读同一输入，包含两回合、原标题和显式传入的合成源路径，输出逐字节相同。原渲染器和输入也保持原字节。

交接给维护者的是一个可运行的单回合选择、渲染和回验路径，不是 DSH 的 Web、TUI 或 CLI 已新增这项功能。没有运行 DSH、原构建或宿主，没有取得实际用户数据，没有向上游提交或部署；Node 的本地运行也不代替上游 TypeScript 类型检查、格式验证或环境集成。

[固定原渲染器](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/packages/session-query/session-log-export/src/markdown.ts) Git blob `4ebd1d6be455679b8f6a9ad7285a7c4c3a54961d`，逐字节随同本案，保留 DeepSeek 的[完整原 MIT](UPSTREAM-LICENSE.txt)。该通知指向沿用的上游文件，不替其它新制品声明许可。
