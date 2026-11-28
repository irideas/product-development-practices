# pip 工程文档实例：给不同读者交不同内容

两组材料分开使用：第一组依据 pip 26.2.2 的固定源码及已完成的 `hash` 实测；第二组依据 pip 25.3 已发布的源码构建变更，为准备迁移的维护者写指南。第二组没有执行构建、迁移或切换。

<a id="pip-hash-readers"></a>
## pip 26.2.2：同一个 hash 命令，三种交件

### 实现说明｜给维护这段代码的人

源码固定为 [pip 26.2.2](https://github.com/pypa/pip/tree/b3b696fe2122f2339d782517559bfade2cb6b879)。[命令实现](https://github.com/pypa/pip/blob/b3b696fe2122f2339d782517559bfade2cb6b879/src/pip/_internal/commands/hash.py#L24-L59) 先解析 `-a`，再对每个传入文件计算摘要。默认值和可选值从[算法定义](https://github.com/pypa/pip/blob/b3b696fe2122f2339d782517559bfade2cb6b879/src/pip/_internal/utils/hashes.py#L16-L21)取得：默认 SHA-256，显式选择还允许 SHA-384 和 SHA-512。计算按二进制读文件，将数据分块交给 `hashlib`；输出包含文件路径和对应的 `--hash=算法:摘要`。定位错误先分清是算法值在参数解析阶段被拒，还是有效参数进入后的文件处理问题。SHA-384 是源码列出的选项，不在下述实测范围。

### 接手指南｜给要核证或修改这条命令的人

先固定手边的源码修订，以及实际执行的 Python、pip 版本和安装位置。对照上面的参数入口、逐文件计算和输出；改算法范围或格式时，分别重核这些受影响的位置与[原功能测试](https://github.com/pypa/pip/blob/b3b696fe2122f2339d782517559bfade2cb6b879/tests/functional/test_hash.py)。没有获准工作副本时，到贴出定位和影响为止。

只需复核原行为时，走[独立工作目录、五字节输入、执行命令和清理读回](pip-cli-behavior-verification.md#怎样手工复验)。已验对象是 Linux、Python 3.12.14 和已安装的 pip 26.2.2：默认 SHA-256 与显式 SHA-512 退出 0，非法算法值退出 2 且无成功输出。有变更则固定当前版本和差异复查；不能把另一份 pip 的通过填给候选，不用旧证宣称其它算法或平台通过。

### 使用说明｜给要取得一个本地文件摘要的人

在已有 pip 26.2.2 的 Python 环境，确认文件存在且当前用户可读；用实际文件名替换下面的 `hashable`：

```sh
python -m pip hash hashable
python -m pip hash -a sha512 hashable
```

一般只运行其中一条。未另设算法时，第一条给 SHA-256；第二条明确选 SHA-512。先看输出的文件名是否是自己指定的文件，再取所需的摘要行。若指定值不被接受，先改用该版本支持的算法，不把错误输出当摘要。取得摘要不证明文件来源或安装结果。上面的简写是[官方命令](https://github.com/pypa/pip/blob/b3b696fe2122f2339d782517559bfade2cb6b879/docs/html/cli/pip_hash.rst)的使用入口；实际复验使用同一入口与固定隔离选项。

<a id="pip-253-release-and-migration"></a>
## pip 25.3：已发布的构建变更，给使用者和维护者各一份

### 发布说明｜给准备升级 pip 的使用者

[PyPI 的 pip 25.3](https://pypi.org/project/pip/25.3/#files) 已发 wheel `pip-25.3-py3-none-any.whl` 和源码包 `pip-25.3.tar.gz`，制品记录指向[固定源码](https://github.com/pypa/pip/tree/a52069365063ea813fe3a3f8bac90397c9426d35)。其中一项变化是：要求 pip 从源码构建普通 wheel 时，不再走直接调用 `setup.py bdist_wheel` 的旧路线。pip 改为通过 PEP 517 调用构建后端，`--no-use-pep517` 已移除。[该版变更记录](https://github.com/pypa/pip/blob/a52069365063ea813fe3a3f8bac90397c9426d35/NEWS.rst#L27-L32)

受影响的是显式关闭 PEP 517 或依赖上述直调路径的源码构建。若已有可用 wheel，直接使用它不走这一源码构建路径；已经按 PEP 517 构建的流程也不因这一项被要求换后端。从源码构建不要求删 `setup.py`：[没有构建声明且保有 setup.py 的分支](https://github.com/pypa/pip/blob/a52069365063ea813fe3a3f8bac90397c9426d35/src/pip/_internal/pyproject.py#L53-L78) 仍可由 setuptools 的兼容后端处理。这里只说明这项普通构建变化，不替可编辑安装或其余 25.3 变化给结论。

### 迁移指南｜给维护源码构建和 CI 的人

1. **先找受影响的旧入口。** 核实际旧 pip、代表性源码修订、旧 CI 真正执行的命令和可验的原 wheel。若只是安装现成 wheel，或旧流程已走 PEP 517，这一项不要求改配置；没有实际构建证据时先补入口，不据有 `setup.py` 断定旧流程走直调。
2. **只改已证受影响的候选。** 在获准的新隔离环境，先核解释器是否符合 25.3 发布元数据的 Python 3.9 或更高要求，再用 `python -m pip --version` 核目标版及安装位置。旧命令若带 `--no-use-pep517`，在候选中去掉这一参数。保同一源码和已有的 `setup.py`，按项目采取的构建后端及依赖准备验证。若只有 `setup.py` 而没有构建声明，25.3 选择 `setuptools.build_meta:__legacy__`，并声明 `setuptools>=40.8.0` 为构建依赖；这不是已证满足项目的全部构建条件。不在全局环境直接更换 pip。构建隔离会另取构建依赖；没有可信、获准的依赖来源就不要启动。[该版构建说明](https://github.com/pypa/pip/blob/a52069365063ea813fe3a3f8bac90397c9426d35/docs/html/reference/build-system.md#L19-L56)
3. **先验产物，再考虑换实际 CI。** 在同一源码的可丢副本根目录，先选工作副本之外、在获准范围内的新输出目录。以 `../wheel-out-25.3` 为例，可按[官方普通 wheel 入口](https://github.com/pypa/pip/blob/a52069365063ea813fe3a3f8bac90397c9426d35/docs/html/cli/pip_wheel.rst#L25-L39)使用：

   ```sh
   python -m pip wheel --no-deps --wheel-dir ../wheel-out-25.3 .
   ```

   `--no-deps` 不免除构建依赖。记录所用构建声明、实际取得的构建依赖、原输出和生成的目标 wheel；核包名、版本和项目要求打包的内容。原流程若承诺安装后可用，还要在另一个获准的干净环境装验这个具体 wheel，从项目已有使用入口核结果。依赖拿不到、出现错误或产物与已用验点不符，就停在候选试验，保原有流程和失败证据；不靠删除源文件、擅改生产或关闭隔离掩盖缺项。实际切换需要项目授权和相称验证。

这份指南来自 25.3 的真实发布和固定文档，**没有执行任何迁移**。26.2.2 的 `hash` 实测读的是本地文件，不能证明这里的构建、安装或升级通过。
