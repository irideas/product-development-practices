# 从空仓交付 JSON 文件预检工具

本例从一个没有文件、提交或代码入口的新 Git 仓开始，交付了可独立运行的离线命令：在多人维护 JSON 配置时，发现会被后值悄悄覆盖的重复键。程序只检查，不改写输入。

## 真实需要与首项范围

[serde-rs/json #1112](https://github.com/serde-rs/json/issues/1112) 的用户维护多人编辑、没有统一结构的 JSON 文件，希望重复键能报错，提醒维护者修改原条目。本例选取“读取前的独立预检”这一小切片，没有修改 serde，也未声称解决整个上游提案。

首次提交只建立 [需求规格](specs/requirements.md)、README、研发工作入口和忽略规则，README 当时明确尚无运行命令。随后才加入代码、黑盒测试和构建，完成文件检查子系统的第一项：输入本地 JSON，逐文件输出通过或错误。未创建远端、Issue、PR、Projects 或 Actions。

当时根目录实际使用的 `AGENTS.md`，以相同字节保存为 [project-AGENTS.md](project-AGENTS.md)。这里把它作为案例资料，不作为本规范仓可自动发现的工作指令；另建项目的读者应按自己的范围采用并决定是否改名。

## 实现怎样吸收成熟做法

不重写 JSON 解析器。标准解析器通过 `object_pairs_hook` 交出尚未合并成字典的键值对，程序在这一步发现重复并报错；嵌套对象和转义后同名的键也经过同样检查。

重复键检测函数实际改编自 pre-commit-hooks 的固定公开版本，并保留其原 MIT 许可。固定源码、原件身份、本地改动与许可位置见 [NOTICE.md](NOTICE.md)。本地只补齐命令输入输出、读取错误处理、非 JSON 数字检查及单文件构建，不安装上游依赖。

## 构建、使用与复验

用本例已验证的 Python 3.12.14 复做，无需安装依赖；其它解释器版本未作兼容验证。在本例目录运行：

```sh
python3 -B build.py
python3 -I -B dist/json-preflight.pyz path/to/config.json

python3 -B -m unittest discover -s tests -v
JSON_PREFLIGHT_ENTRY=dist/json-preflight.pyz python3 -B -m unittest discover -s tests -v
```

构建将 `src/json_preflight.py`、`LICENSE.pre-commit`、`NOTICE.md` 三项打入 `dist/json-preflight.pyz`。源码随例提供，制品由此生成，不重复提交二进制副本。复制这一 `.pyz` 到别处即可运行，运行端仍需 Python。

每个文件输出一行 JSON。全部通过时退出码 0，任一失败时为 1，用法错误为 2。一个文件失败不会跳过后续文件。

## 本次实际结果

本次使用 Python 3.12.14：源码入口 12 项测试通过，同一构建物入口 12 项测试通过。检查覆盖根级与嵌套重复、转义后同名、不同对象同名、语法和编码错误、缺失文件、批量输入及输入字节不变。

同一环境连续两次构建得到相同制品：

```text
dist/json-preflight.pyz
2900 bytes
SHA-256 2a2f2982bfffc73342e2812cebc1b2911e06f313e29b72dd0d199ffaf7706097
```

独立消费目录没有源码，只放制品、适用规则和两份合成输入。实际运行：

- `good.json` 内容为 `{"mode":"fast","nested":{"enabled":true}}`，退出码 0。
- `duplicate.json` 内容为 `{"mode":"fast","mode":"safe"}`，退出码 1。

对应实际输出：

```json
{"file": "good.json", "ok": true}
{"file": "duplicate.json", "ok": false, "error": "Duplicate key: mode"}
```

两份输入运行前后字节相同。上述结果证明本地首项和独立制品可用，不代表线上使用、真实用户采用或上游验收。首版不做字段业务校验、自动修复或流式大文件处理。公开的规格注明现有 Python 解析范围：同样合法的 JSON，超过解释器深度或数值转换等实现限制时也可能无法完成预检；读入失败不等于重复键。

## 本例实际使用的技能

走普通项目分路，不额外启用未采用的专用流程：

- [建立仓库入口](../../skills/prepare-repository-entry/SKILL.md)：先核实新仓，建立与当时能力相符的阅读和工作入口。
- [澄清产品需求](../../skills/clarify-product-requirement/SKILL.md)：从公开真实问题中选定可独立交付的窄结果。
- [编写需求规格](../../skills/write-requirements-specification/SKILL.md)：先固定正反预期，再交给实现与测试取用。
- [实现已采用功能](../../skills/implement-verified-feature/SKILL.md)：完成命令、构建物和实际消费入口，而非只交源码。
- [设计行为测试](../../skills/design-behavior-tests/SKILL.md)：在同一规则下分别验证源码与制品，检查失败结果及输入未改变。
