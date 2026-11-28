# DeepSeek Harness：两端声明同一包，能否当作已迁移

这是公开仓固定版本的**真实静态案例**，与本主题的合成发布包不是一件事。制作实施方案时往往先想把共享能力移到一个包，或想删一个重复实现。判断旧入口是否可退场，先确认谁是候选消费者。这里能从源头找到线索，但不能自动证明迁移结果。

在同一修订 `39163dd30f703a79079e2d2446545cff3c453738`：

- [Web 的 package.json L33、L45](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/apps/web/package.json#L33-L45)在 `devDependencies` 声明 `@deepseek-ai/dsh-client-ui-primitives: workspace:*`。
- [Desktop 的 package.json L58、L86](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/apps/desktop/package.json#L58-L86)也有这一开发依赖声明。
- [共享包的 package.json L2、L5–6、L14–24](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/packages/client/ui-primitives/package.json#L2-L24)声明同名包，含 `lib/index.js`、`lib/types/index.d.ts` 和根/其它导出路径。这里能判所声明入口，不是证明对应输出实物存在。公开发布相关字段是声明配置，不证已经发布。

**实施者怎样使用。** 将已定位的两端列入待核消费者；如果委托是行为等价，从两端实际入口固定原行为，读代码引用和特定依赖解析，再核同一版本两端的真实制品与相同场景中的行为。若委托是迁移，还须知道可独立升级者、已采用义务、在途消费和退出依据；这三份清单本身不提供它们。只证 Web 的真实运行也不能补 Desktop。相邻职责由 Repository 给读取/制品身份，测试负责选判定力高的实际入口，本篇实施者不以两份声明写“迁完”。

**反例。** 保同名根库和 Web 声明，假定移去 Desktop 声明，则不能再称“两个应用的清单都声明”。原双声明都在但没有实际导入、构建、加载或接收证时，仍可报告双声明，不报告“两端已经使用新入口”。没有写出实际抽取的因果动机、安装、已发布、全消费者或等价；不把假设的近邻冒充历史新修订。此案只读方法本身不触发实现/重构技能，也不授予改仓。
