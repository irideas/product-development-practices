# pip：把一个本地文件命令做成可复验步骤

要交的是下一位可以重做的一项用户行为：从本地文件取得摘要，区分默认算法、显式选择和不支持的算法。实际入口已经是公开命令，无需加代理界面。固定到 PyPA [pip 26.2.2](https://github.com/pypa/pip/tree/b3b696fe2122f2339d782517559bfade2cb6b879)。[命令文档](https://github.com/pypa/pip/blob/b3b696fe2122f2339d782517559bfade2cb6b879/docs/html/cli/pip_hash.rst)说明用途，[实现](https://github.com/pypa/pip/blob/b3b696fe2122f2339d782517559bfade2cb6b879/src/pip/_internal/commands/hash.py)读取指定文件字节，[项目功能测试](https://github.com/pypa/pip/blob/b3b696fe2122f2339d782517559bfade2cb6b879/tests/functional/test_hash.py)给出精确五字节输入及正常和拒绝的预期。

## 实际看到什么

实测环境是 Linux、Python 3.12.14 和其中已安装的 pip 26.2.2。最初手工观察过默认命令，随后隔离驱动记录了三种调用。非作者在相同版本及隔离条件下独立复跑的是该驱动。下节的手工步骤由案例编制者另在相同版本的隔离环境复验，不依赖这个驱动。本文不分发驱动或原日志。

- 默认算法：退出 **0**，输出指向本轮的 `hashable`，给出该文件的 SHA-256；stderr 为空。
- 显式指定 SHA-512：退出 **0**，输出仍指向同一文件，摘要与独立计算一致；stderr 为空。
- 无效算法 `invalidname`：退出 **2**，stderr 明确拒绝所指定的算法值，stdout 为 **0 字节**。这是目标命令明确拒绝，不是因为没启动、找不到文件或运行器失败。

原驱动另做过一个对照：只在临时副本把默认摘要的预期改错一位。pip 的原输出逐字不变，驱动却报告失败。因此能确认检查器不是无条件给通过；这不证明 pip 曾出现回归。

## 怎样手工复验

1. 在获准、不允许外联的 Linux 隔离环境，使用已有 Python、目标 pip、`sha256sum` 和 `sha512sum`。工作目录和证据目录都用自己获准新建的位置，彼此独立，只接触本轮自建文件。为当前进程准备临时 `HOME`、`XDG_CONFIG_HOME`、`XDG_CACHE_HOME` 和 `TMPDIR`，并设 `PIP_CONFIG_FILE=/dev/null`；不改全局配置。用 `python --version` 和下列第一条命令核实际解释器、pip 版本和位置。不匹配则记录受阻，不在本轮安装或用别的 pip 冒充。
2. 在新工作目录用 `printf '%s' hello > hashable` 生成输入，确认是精确五字节，没有换行。按下列命令走同一对象，每条分别记命令、退出码、stdout 和 stderr，证据写到工作目录外。每次返回后立即记录该命令的退出码，不用最后一条命令的状态代替整轮。

   ```sh
   python -I -B -m pip --isolated --disable-pip-version-check --no-cache-dir --no-input --no-color --version
   python -I -B -m pip --isolated --disable-pip-version-check --no-cache-dir --no-input --no-color hash hashable
   python -I -B -m pip --isolated --disable-pip-version-check --no-cache-dir --no-input --no-color hash -a sha512 hashable
   python -I -B -m pip --isolated --disable-pip-version-check --no-cache-dir --no-input --no-color hash -a invalidname hashable
   ```

3. 用独立的 `sha256sum hashable`、`sha512sum hashable` 计算同一文件的预期，与 CLI 报出的算法、文件和摘要分别对照；拒绝路径则看错误指向和有没有成功结果。用受检命令自己生成的值充当预期，会使错误结果也被接受。
4. 只清除本轮工作目录中的自建夹具及临时目录，再重新打开证据目录里的命令、输出、退出状态和预期。能看见文件名不等于可核对；未重新打开或缺少一项原证，就标那项未证。

这里实跑的是 `hash` 的三条路径，不包括 SHA-384、其它平台或工具版本、其他 pip 命令，也未跑 pip 的完整功能套件。结果不证明包来源可信、安装成功、行为地图已覆盖或整轮维护已完成。
