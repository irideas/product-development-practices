# DeepSeek Harness 的 RFC 换了引用入口，还能回答原来的问题吗

一位维护者从事件分类 RFC 找“哪些功能其实由扩展机制承担，不必改主循环”。在实际合并提交的第一父 [旧 RFC L21–25](https://github.com/deepseek-ai/deepseek-harness/blob/87683733458632ea952d64affcb2cb39bdbfc50e/docs/rfc/implemented/architecture/2026-06-11-microkernel-event-taxonomy.md#L21-L25)，第 23 行用文字指向架构说明中的 [扩展机制对照表 L215–224](https://github.com/deepseek-ai/deepseek-harness/blob/87683733458632ea952d64affcb2cb39bdbfc50e/docs/architecture.md#L215-L224)。这是一个可读文字指向，不能声称原文已经有一条 Markdown 链接。

在[合并后的同路径 RFC L21–25](https://github.com/deepseek-ai/deepseek-harness/blob/734ffcc8a26c80340276d4bfbd4e72604f207584/docs/rfc/implemented/architecture/2026-06-11-microkernel-event-taxonomy.md#L21-L25)，第 23 行改为真正的相对链接。以该 RFC 所在目录起算，将 ../../../cookbook/extension-cookbook.md#the-feature--mechanism-map 解析为 [Cookbook 的对应表 L86–95](https://github.com/deepseek-ai/deepseek-harness/blob/734ffcc8a26c80340276d4bfbd4e72604f207584/docs/cookbook/extension-cookbook.md#L86-L95)。新表仍说明功能如何由扩展机制承担；抽查新表 L93 的 /goal，与旧表中可见的继续执行事件和提醒相称。所查表的用途和这个答项承接下来，不证明所有行均相同、所有来链已改或功能已经实跑。

## 写给实际搬运和接手的人

先固定前后确切版本与引用者所在目录，说明读者真正要的那个答项；不要只查 URL 存在，更不拿同名的当前 main 代原结果。新目标如果仍是同一个已验内容，就用旧语义证据；新目标、版本或锚身份拿不准，只补读与这一问题有关的段。另核被移动文件本身的相对去向。适用和不适用的来链范围按实际需要分开，不扩大覆盖。

**相近错判。** 同一个 RFC 暂把后锚指向同一 Cookbook L82 的 Runnable wirings；它打开正常，但讲的是运行示例，不是如何映射 /goal 的扩展机制。可达但不保义。若无法取得目标，就只能报该答项未证。此反例是静态说明，不是修改过上游仓库。类似地平台自动锚名或相同链接文本可能有同名分节变化，实际落点和答项才是证据。

用[引用迁移填写件](../assets/templates/reference-transition.md)逐条交旧、新入口、版本、目标和所查结果；实际项目的改链与移动另核授权。PR 说明只按受影响入口写变化，不能通过提及这个案例证明全部引用已改。两个固定修订的同期许可证均 BSD-3-Clause；迁移批准、当时动机、全部消费者、实际发布和运行未证。本篇转述公开原件，未复制旧私有案例。
