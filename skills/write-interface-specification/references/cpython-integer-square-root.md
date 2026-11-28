# 整数平方根：CPython 的独立接口规格填写例

## 交件目标与适用范围

公共函数 `math.isqrt(n, /)` 给调用者精确的整数平方根。例如，要在 17 个单位中取能排成的最大正方形边长，就直接取 4，不先求浮点平方根再舍入。这是用途示意，不是假称有一个已上线的方格应用。

提供端是 **CPython 3.12.14 的 `math` 模块**，调用端是手头使用该解释器的 Python 程序。以[该版正式库文档](https://github.com/python/cpython/blob/2abcf904b8dac8c999d2b3aac76681abb333798a/Doc/library/math.rst#L193-L204)确认用途和结果，再用[同版入口与实现](https://github.com/python/cpython/blob/2abcf904b8dac8c999d2b3aac76681abb333798a/Modules/mathmodule.c#L1676-L1709)和[同版测试](https://github.com/python/cpython/blob/2abcf904b8dac8c999d2b3aac76681abb333798a/Lib/test/test_math.py#L1075-L1126)澄清具体输入和错误。规格只回述该公共接口；不替下游应用决定是否采用，也不发明新标准。

## 双方照这份约定实现和验收

- **入口和前置：** 在已具备该解释器和标准库的进程中，直接调用 `math.isqrt(n)`。`n` 必填，只能按位置传入，没有默认值。不是网络接口，无凭据、响应码或待查请求身份。
- **提供方接收什么：** `n` 表示要开方的整数，不附单位，不从小数截断，也不从字符串读取。直接传非负 `int`，包括 0。该版也接收可按整数索引协议 `__index__` 返回整数的对象；例如 Python 的 `True` 对应 1。调用侧若只约定业务类型 `int`，可在自己的边界限制可接受输入，不能把该限制说成 CPython 报错。
- **产物与观察点：** 函数同步返回 `int` 类型的非负整数 r，满足 `r² ≤ n < (r+1)²`，这里的 n 取实际传入的整数值。调用方直接接收返回值，提供方可以独立以整数平方的不等式判定，不要求照抄 CPython 内部算法。以 15、16、17 三个紧邻输入校准，可区分向下取整、刚好平方和刚超过平方。
- **两类常见异常：** 实际整数值为负，抛 `ValueError`；不支持整数索引的值，例如 `16.0` 或 `"16"`，抛 `TypeError`，不先替用户转换。若有 `__index__` 但它返回非整数，也抛 `TypeError`。调用 `math.isqrt(n=16)` 也会因参数只能按位置传入而抛 `TypeError`。调用方按实际错误类型纠正数据或调用方式，不依赖错误字符串。若自定义 `__index__` 自己抛异常，其异常可能传播；不能把它归为上述两类固定结果。[该版索引转换](https://github.com/python/cpython/blob/2abcf904b8dac8c999d2b3aac76681abb333798a/Objects/abstract.c#L1391-L1424)和[isqrt 负值分支](https://github.com/python/cpython/blob/2abcf904b8dac8c999d2b3aac76681abb333798a/Modules/mathmodule.c#L1685-L1709)分别支持这两个判法。
- **重复与版本：** 普通内建整数的同步计算不产生外部写入，不需要超时恢复、冲突对账或幂等键；相同整数重复得到相同结果。传自定义对象会调用其代码，不许据此承诺对象没有副作用。库文档记载该函数从 Python 3.8 加入；本规格的异常与取证只覆盖注明版本，不能据加入版本断言所有解释器与版本组合已经验证。

## 从真实入口确认完成

先看解释器是否确为 CPython 3.12.14。无需安装或联网，在获准的本地环境，以 `python -I -S -B -` 启动已装解释器，将下面的代码送入标准输入，可重做正常与近邻检查：

~~~python
import math
import sys

assert sys.implementation.name == "cpython"
assert sys.version_info[:3] == (3, 12, 14)
for n, expected in [(15, 3), (16, 4), (17, 4)]:
    got = math.isqrt(n)
    assert type(got) is int and got == expected
    assert got * got <= n < (got + 1) * (got + 1)

for n, expected_error in [(-1, ValueError), (16.0, TypeError)]:
    try:
        math.isqrt(n)
    except expected_error:
        pass
    else:
        raise AssertionError(n)
~~~

本案例已在本机 Linux 的 CPython 3.12.14 检查 13 次调用：0、15、16、17、显式的大整数 `10**40 + 13`、`True`、返回 17 的自定义索引对象、重复 17 均得到期望的 `int`；负整数得到 `ValueError`；浮点、字符串、命名参数和让 `__index__` 返回浮点数的对象均得到 `TypeError`。没有执行 CPython 的完整测试，没有用其它解释器、做性能比较或为任何业务应用验收；实测对象是一个同版本的已装解释器，未对它的二进制和上游源码作逐字节同源证明。若要选择新的部署版本，以目标解释器重新核同一正反样本。

原件出处：上文的 CPython 固定修订和[原许可](https://github.com/python/cpython/blob/2abcf904b8dac8c999d2b3aac76681abb333798a/LICENSE#L59-L67)。本例独立整理事实并编写小样本，不搬上游实现或整段代码。
