# 来源与本地吸收

## 实际纳入的代码

- 上游：pre-commit/pre-commit-hooks。
- 固定提交：`cef0300fd0fc4d2a87a85fa2093c6b283ea36f4b`（v5.0.0）。
- 文件：[pre_commit_hooks/check_json.py](https://github.com/pre-commit/pre-commit-hooks/blob/cef0300fd0fc4d2a87a85fa2093c6b283ea36f4b/pre_commit_hooks/check_json.py)。
- 原文件 Git blob：`6a679feefda4b088b2c48383569c30b90938361a`。
- 本地 `src/json_preflight.py` 的 `raise_duplicate_keys` 改编自该函数，保留对象键值对进入字典前检测、重复时报错的处理；仅调整函数排版和字符串引号。JSON 解析仍由 Python 标准库承担。
- 原 MIT 许可逐字保留在 `LICENSE.pre-commit`，Git blob 为 `4a071fc533d4fd07dbe81e1e8f0f0998b17220be`。构建物内同样包含此文件。

本地新增：必填文件参数、UTF-8 输入约定、逐文件 JSON 结果、读取错误后继续检查、拒绝 NaN/Infinity、独立 zipapp 构建。测试和项目文档按本地规格编写；没有搬入上游 pytest 或安装其依赖。

## 问题依据与约定

[serde-rs/json #1112](https://github.com/serde-rs/json/issues/1112) 是公开问题依据，不是本地项目收到的上游任务授权；本地预检工具只覆盖其中“发现重复键”一项。

[RFC 8259 第 4 节](https://www.rfc-editor.org/rfc/rfc8259) 用于解释互操作风险。本地项目自行采用“重复键拒绝”这一明确政策，不声称 RFC 将所有重复键列为语法错误。
