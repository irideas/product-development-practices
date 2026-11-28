# DeepSeek Harness 的两个 App 怎样声明同一个 UI 包

接手多应用仓库时，一个根 packages 目录只能让人找到候选依赖。要回答 Web 和 Desktop 是否依赖同一个包，先看每一方实际清单，再看提供方的公开声明。

在固定修订 [DeepSeek Harness 39163dd](https://github.com/deepseek-ai/deepseek-harness/tree/39163dd30f703a79079e2d2446545cff3c453738)，[Web 清单 L33–45](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/apps/web/package.json#L33-L45)和 [Desktop 清单 L58–86](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/apps/desktop/package.json#L58-L86)各自在 devDependencies 中声明 @deepseek-ai/dsh-client-ui-primitives，范围都是 workspace:*。[提供方清单 L2–24](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/packages/client/ui-primitives/package.json#L2-L24)声明同名包、公开入口 lib/index.js 及类型 lib/types/index.d.ts，还列有别的导出路径。

[同版新增包的一般手册 L25–29](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/docs/cookbook/adding-a-package.zh.md#L25-L29)指示一般工作区包填写 private: true；这一个包实际无此字段，并声明 publishConfig.access 为 public。两份都是证据，后者不能被手册改写成 private，也不能据此宣布这是已批准例外，或已在 npm 发布。

## 接手时怎样使用

- 只问谁声明：两个应用各有同一工作区开发依赖，提供者声明入口和类型路径。到这里即可回答。声明路径不证明那些产物或接口文件实际存在，开发依赖也不证明运行时已加载。
- 要改共享依赖、包发布配置或实际的制品：先查本次适用决定、动作权限及影响到哪些对象，确知调用方式和实际构建/接收件后才下相应结论。缺权利或原件只阻相依写及发布，不阻静态报告。这个实际案例不证明当初为何抽包、哪一个消费者已执行或两个制品已包含它。
- 在自己的仓库抽根 packages，要确认真正共享的一项实施能力、公共入口和实际消费，不因为两端共读说明就抽空包。Repository 主稿及[共享包说明](../assets/templates/shared-package.md)承载这个判断；[接手候选](../skills/prepare-repository-entry/SKILL.md)承载固定对象与入口，不能替实际收件和功能验证。

**相近错判。** 保留包目录、公开清单和 Web 声明，只去掉 Desktop 那条依赖声明，不能继续报“双端声明”。反过来，原题两端声明都在，只是 Desktop 制品没读到，仍能报双端声明，不因缺制品否定它或证明已经打入。

来源为上述固定 Git 原件和同版 MIT 许可；未重跑构建、查询发布、索取所有消费者或运行，不把外部依赖的许可包含在本例内。
