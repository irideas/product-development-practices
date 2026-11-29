# 〔工作名称〕技能准入与编制单

- **自然委托和效用**：〔用户会如何问；希望拿到何种可核成品；用哪个已见错误或重复成本说明需要；未发生事故时，给有效规则、代表输入、实际受影响对象及后果。只有推测就注明待核〕
- **固定输入和权限**：〔现行专业主本、相邻包、当前修订、题设/实见、允许运行或写入对象；仅起草则明示〕
- **适用、近邻与停点**：〔何时用；只改变哪个条件就选别包、只答问题或停止；什么未经确认不能直接做〕
- **承载决定**：〔新增、并入、改名/合并、放主稿/案例/模板、独立工具；为什么；实际旧消费者/入口迁移〕
- **技能入口与随件**：〔英文名/目录、人读描述、主路径、关键分支、输入缺失和权限不足的举措；明确同包路径、每件用途、可读证据及上游许可〕
- **交件和验证**：〔正常交件、应改走别路或只作答的合法近邻、必要异常和停点；受检对象、版本、实际读入、产物及缺证。正反可内联；交件有重复填写或固定结构的复用需要时，才指明可直接填写的空模板及相称已填例；无此需要不附模板；其他随件按实际取用需要提供。〕
- **维护**：〔本次修改项与已证依据；要保的旧行为、差异风险、复验动作、责任方、采用或回退前提〕

<a id="agent-skills-metadata"></a>
## 采用 Agent Skills 格式时的入口核对

`SKILL.md` 使用 YAML 前置元数据和 Markdown 正文，至少写 `name` 与 `description`。名称 1–64 字符，限格式允许的小写字母、数字和连字符；不以连字符开头或结尾、不连续使用，且与目录同名。描述 1–1024 字符，说明能做什么、何时应选、相近但不适用的情形。按需选 `license`（适用许可或许可文件）、`compatibility`（实际环境要求，1–500 字符）、`metadata`（字符串到字符串的映射）。`allowed-tools` 是实验字段，用空格分隔工具且依宿主支持，不代当次授权。对照[官方格式](https://agentskills.io/specification)核需用的部分。

<a id="pstack-skill-building"></a>
## 明确采用 PSTACK 时的附加交件

- **Authoring a skill。** 从实际独立工程工作划入口，核元数据、链接与取用的真实随件。引用另一项能力须有实际理由并明确输入输出关系；结构可判才做相应测试，主观判断用专业证据。保能改变决定的内容，缺真实入口或权限只交候选和未证。
- **Build the Lever。** 针对非琐碎工作，不以已经重复或出事故为前提。先手做最小事务单元，明确验点；再交能重跑的工具，并在该单元证明工具有效及可安全重跑。确需分派时给实际配方文件，说明每一步的输入、输出、验证契约和动作边界。仅获准写作时不给工具已跑的结论。

采用这些方法不继承上游宿主或项目操作权。固定出处：[Authoring a skill](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/authoring-a-skill.md)、[Build the Lever](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/principle-build-the-lever/SKILL.md)。相关改编保留以下 MIT 许可。

```text
MIT License

Copyright (c) 2026 Lauren Tan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
