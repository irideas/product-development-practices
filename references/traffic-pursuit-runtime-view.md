# Traffic Pursuit Unit：哪种运行视图能说明同时发生的动作

负责接手的 Agent 若想知道“测量与整批数据刷新是否经过同一等待链”，只列构件不够；还得看同一段过程中的时序和等待。这个真实示例针对车辆测量记录，将同一场景以不同图法呈现。

- 原运行视图区分一次测量与完整数据更新这两类实际工作，其时间尺度不同。只画基本活动顺序会弱化并发；将异步和并行关系写入视图，读者才有机会判断测量与完整更新是否在相同等待链上。
- 选择图的判断不是“哪种标准更知名”，而是读者能否在图里找到开始者、外部交互、等待对象、可并行步骤和可见结果。若只能看动作顺序，却不能辨是否阻塞，给时序解释或改合适图。无需照搬源图、图法或时间数字。
- 此例供编制架构运行说明，不代真实系统的并发、性能或部署观察；也不能从一个图推出完整接口语义或适用全部运行路径。

来源：[Traffic Pursuit Unit 的运行时视图及各图对照](https://examples.arc42.org/systems/tpu/06-runtime-view/)；按章复核见官方仓[固定的正常与并发运行视图](https://github.com/arc42/examples.arc42.org-site/blob/cc56eb6ab25cbd5c2db8afe9a9aaaab29c9b183f/_systems/tpu/06-runtime-view.md#L9-L46)。基于 Wolfgang Reimesch 与 Peter Hruschka 的原案例作简体中文归纳，本改编保 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)；不携带原图。
