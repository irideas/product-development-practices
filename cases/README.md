# 实践案例｜Practice Cases

每个案例用适用技能完成一件工程工作：按项目的有效约定选取做法，用实际输入交出结果，说明它能用在哪里。沿用上游代码或取用公开问题，不表示原项目采用了本案例。

## 从空仓交出首项

- [从空仓交付 JSON 文件预检工具](json-preflight-first-delivery/README.md)：先定本地规格，再交不改写输入的离线命令；接收者只有构建物和规则，也能判断一份文件是否符合项目采用的 JSON 预检规则。

## 在已有项目里改进或判断

- [只导出一个回合，也保住工具证据](dsh-single-turn-markdown/README.md)：在保留原全会话导出的前提下，交出能离线选取一个正常结束回合的 Markdown 入口。
- [会话导入说「跳过」时，先查清留下了什么](dsh-session-import-boundary/README.md)：从固定的 DSH 原件澄清写前拒绝和写入后挂接报错，交可供维护者判断的行为短规格。
- [只保留 JSONL 后，哪些旧决定仍然有效？](dsh-session-persistence-decisions/README.md)：核实际取舍与当前源码，交项目可据以继续维护的判断，区分服务归属、权威存储与派生索引。
