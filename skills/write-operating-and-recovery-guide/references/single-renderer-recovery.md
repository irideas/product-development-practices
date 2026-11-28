# 填例：同一构建的独立预览实例因内存不足退出

这是合成手册：环境、样本、容量及授权是题设；平台只用其真实 Kubernetes 部署、容器状态与资源约定。不在任何真实环境施用。

## 范围、正常行为与实际异常

- 试验环境中，Kubernetes Deployment `card-preview` 为单副本，使用镜像-制品 `preview-renderer-2.3.1`。工作负载专供获准的试验操作者发样本；当前没有外部流量入口或共用存储写，不涉及收费、发布或替换版本。正常入口是「研发试验台 → 卡片预览」；用 `standard-card` 查看预览，通过结果详情联系响应所用的实例。大图样本为同一入口的 `wide-photo-card`。
- 两次真观察均指同一镜像。在 14:13 大图请求未取得预览，Pod 的容器上次终止原因记录 `OOMKilled`；同一实例在请求时内存到达 256 MiB 所设限制，随后退出。它支持排查限额与本次故障，不证明整个应用存在泄漏。已采用的容量配置约定为 384 MiB（256 MiB 来自误用的原示例配置），实际采用滚动替换，旧 Pod 可能和新 Pod 重叠。给定命名空间的 limits.memory 配额为 768 MiB，无其它占额 Pod；旧 256 MiB 与新 384 MiB 共 640 MiB，配额容得下当次重叠，且现有资源请求和可调度余量另有原件支持。处理前仍需核真实非终态 Pod 及容量是否相同；无另占共享容量的许可。
- 给定控制路径只有读本试验 Deployment/Pod、按已有批准更新本对象的 Pod 模板、观察替换。无“排空”入口或任意停启许可。编稿授权不等于上述真实实施权；只写说明到可用的位置。

## 有权者执行时的最小步骤

1. **定位真实实例和证据。** 在选定试验命名空间读 `card-preview` 的 Deployment、Pod 身份、实际镜像、容器当前和上次状态、内存限制、容量和运行中请求，看是否对应 14:13 的观察和同一试验实例。直至此步只读。该 Deployment 专用、没有其它可进入的请求路径，操作者停止自己发送样本，且给定失败请求已终止、不重放，才可确保替换时无在办。若真发现新的请求入口、活动写或停止被拒，没有已获准可用的排空机制，就停替换，交真实在办/拒绝回执；独立获准的只读继续。
2. **恢复已采用配置，而不是盲目调大上限。** 对当时获准的 Deployment 更新，按项目已有变更方式把对应容器 Pod 模板的 `resources.limits.memory` 恢复为 384 MiB，保镜像不变；同时按实际替换策略分别核非终态 Pods 的总配额、有效请求/限制和可调度余量。只把本例配额换为 512 MiB，单个新 Pod 的 384 MiB 虽在限内，重叠的 640 MiB 不能经该配额准入；没有足够余量或策略未证则停相依更新，不自行改策略或配额。Deployment 模板变化会启动一次更新；不要凭臆想再要求另一次手动重启。读取该对象的模板、实际新 Pod 的资源值和容器实际 imageID，核仍对应已知构建，再看 Deployment/Pod 的真实状态；显示相同镜像标签不能单独证明。若实际对象、容量或权限变化，停止相依修改；没有回执，先读真实当前状态，不重复改。
3. **从相同使用入口验恢复。** 实际观察已命中新 Pod 与原制品，再分别走给定 `standard-card` 和 `wide-photo-card`，核两种确实显示完整缩略图、实际响应和实例相连、本次没有重复内存限制退出。一般样本通过只保它；大图仍失败，不提高第二次限额或报全面恢复，交相关原日志和下一值得测的假设。
4. **收束。** 报实施时实际采用的镜像、Pod、当次容量、两种样本结果与仍未验的场景。书面步骤不替未来填写“已恢复”。没有实际版本切换，不需要找发布指针、回退包或历史读窗。

平台来源：[Kubernetes 的容器内存限制与 OOM 观察](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#troubleshooting)；[Deployment 的更新、滚动替换余量](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-update-deployment)与[命名空间配额的非终态 Pods 计算口径](https://kubernetes.io/docs/concepts/policy/resource-quotas/#quota-for-infrastructure-resources)。本例数字、样本、独立请求入口和批准才是本题的应用条件。若真有版本生效机制，见[发布故障近邻](versioned-renderer-recovery.md)。
