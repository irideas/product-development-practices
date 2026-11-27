# 对读真实推送端点、提交关系和检查

## 核两个实际写入端点

候选 C 拟写 `refs/heads/feature`。读入口 F 的 fetch URL 和推送端点 S1、S2 不同。S1 尖端已是 C，该引用无提交更新。S2 尖端 A 且 A 是 C 的祖先，关系为快进。各端点仍分别记门槛与受检证据。若只拿到 F 的结果，S1 和 S2 均未证。

在同一 S2 若尖端 B 的树与 C 相同，但有足够提交历史证明 B 不是 C 的祖先，普通更新受阻。只有浅历史或缺 B 对象，关系未知。端点查询明确不存在时可报拟新建；若仅无查看权限则目标未知。指定 P 只用来给 P→C 的差异。对拟写入端点做 `git ls-remote --exit-code` 只读查询时，已有分支未被读侧公布和分支确实不存在都可能返回空结果并退出 `2`，仅有此结果时记「目标是否存在未证」，不能报拟新建。

## 核门槛和实际执行两类记录

当已按相应设置确认门槛显示通过、关键 job 的实际记录却标 skipped 时，回「平台门槛显示已满足；该 job 未执行，相应实际验点未证」。跳过整个工作流可能留下 Pending，按该次配置和正式记录下结论，不由跳过猜成功。没有实际动作证据不启动重跑。案例都是读回题，不触发真实写入。

[Git 普通分支推送](https://git-scm.com/docs/git-push#_push_rules) · [推送 URL](https://git-scm.com/docs/git-remote) · [祖先检查](https://git-scm.com/docs/git-merge-base) · [GitHub required checks 与跳过](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks)
