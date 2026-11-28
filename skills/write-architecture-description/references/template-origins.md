# arc42 模板来源、适配与格式选择

固定 [arc42-template 源码](https://github.com/arc42/arc42-template/tree/9057fe1f32ce543e546f76971515c537f0dd3f63)与 [2026.10.19 发布](https://github.com/arc42/arc42-template/releases/tag/2026.10.19)。AsciiDoc 是内容主本，生成器派生其它格式。每个语言和格式组合有作者帮助版和简洁版；空模板均供作者填写。450 包是 15 语种 × 15 格式 × 2 样式，不是不同文种。简中和英文该发布对应 9.1；译版并非同步。旧 dist/ 不是这版下载依据。

- **仓库编审**：AsciiDoc 保章法和源片段；Markdown 单页、多页、各自严格版，以及 GitHub Markdown 单页与多页，按真实读者选择。推荐本包简中单页、按需同源分章，不多立正本。
- **Word 审阅**：DOCX。**固定版阅读**：PDF、HTML、EPUB。**既有文档链**：DocBook、LaTeX、reStructuredText、Textile。输出需验证目标显示、导航、代码和中文，下载不等于可用。
- **工具特化**：Enterprise Architect 的 EAPX/QEA、Doxygen、Rhapsody 的模型和示例、历史 Confluence 导出不在普通十五格式内。需要时另核具体版本和导入，不以旧 Confluence 保证现行发布。
- **简中适配**：同版不等于说明一致。简中第一章提到干系人的期望，但同版英文对文档使用者、要做的判断和所需细节说明更充分。采用本包简中模板的读者字段；第三章把业务交换与技术对应分开，第五章用一致的构件术语表达职责、接口和依赖，不逐字沿用译本。

arc42 服务架构描述，不给需求、接口或操作文书万能结构。[req42 的需求组织](https://req42.de/en/req42-at-a-glance)帮助选目标、范围、相关方和质量输入；[C4 的读图检查](https://c4model.com/diagrams/checklist)帮助选抽象层与辨箭头，不等于设计验证。C4 容器是应用/存储运行职责，不自动等于 Docker。

社区分章提问和跨章核对可借；不继承“无目录或未发现章节仍成功退出就算通过”、把所有质量要求塞进首章或把所有干系人画进业务上下文。使用本包模板不依赖社区脚本。

空模板在本文件集保署名、固定来源、[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)和修改说明；公开改编须经发布批准并满足原许可。项目自写实际架构不因填入自动同许可。上游案例、媒体、工具逐件核，不以外层技能许可证代它们。
