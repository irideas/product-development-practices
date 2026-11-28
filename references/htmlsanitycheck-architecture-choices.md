# HtmlSanityCheck：为何选解析器并接入构建

当生成的 HTML 作为文档产物时，文件能打开不等于页内链接、图片及跨页链接都准确。HtmlSanityCheck 的架构文档把检查定位在生成之后，以便在构建中发现这些实际错误。

- **为何在构建中接入**。已发布的策略说明给出 Gradle 集成与可扩展的检查方式。生成文档的项目可把 HTML 检查纳入现有构建过程。这个来源支撑“工具怎样适合目标”，不支撑“每个文档项目必须用 Gradle”。
- **如何比较解析选择**。项目的架构决定列了 jsoup、HTTPUnit、HtmlCleaner 等备选。维护者关注解析 HTML 后的 DOM 访问及依赖负担，选择 jsoup，并指出 HTTPUnit 的依赖负担；HtmlCleaner 在原记录仅列为备选，未见具体否决证据。只写“使用 jsoup”会失去后续维护者判断该选择还能否适用的条件。
- **怎样写质量而不造数字**。质量说明要求找到损坏的内部链接和缺失的本地图片、形成完整报告且不修改输入。可以在真正受控材料分别放一个破损链接和不应改写的输入，再核实际报告及前后字节；本文件没有做该运行或任何性能比较。

从这个真实例学习，把目标和约束连到策略，把备选与代价连到决定，把不修改输入写成可判的质量场景。编制架构稿可直接用“解决策略、架构决定、质量要求”对应段落；实施或测试另获准。

来源：[实际策略](https://examples.arc42.org/systems/htmlsc/04-solution-strategy/)、[备注的选型依据](https://examples.arc42.org/systems/htmlsc/09-architecture-decisions/)、[质量要求](https://examples.arc42.org/systems/htmlsc/10-quality-requirements/)；同一官方仓固定的[Gradle 集成](https://github.com/arc42/examples.arc42.org-site/blob/cc56eb6ab25cbd5c2db8afe9a9aaaab29c9b183f/_systems/htmlsc/04-solution-strategy.md#L13-L24)、[解析选择](https://github.com/arc42/examples.arc42.org-site/blob/cc56eb6ab25cbd5c2db8afe9a9aaaab29c9b183f/_systems/htmlsc/09-architecture-decisions.md#L17-L43)和[质量要求](https://github.com/arc42/examples.arc42.org-site/blob/cc56eb6ab25cbd5c2db8afe9a9aaaab29c9b183f/_systems/htmlsc/10-quality-requirements.md#L17-L33)可按章复核。基于 Gernot Starke 的 CC BY-SA 4.0 案例作简体中文归纳，不复制原图或原文；本改编案例保[原许可](https://creativecommons.org/licenses/by-sa/4.0/)。它不证明源项目当前部署、性能或真实用户结果。
