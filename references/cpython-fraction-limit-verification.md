# 真实案例：分数近似的同一承诺，怎样跟着 CPython 实现变化复验

把出版比例或版面尺寸近似成小分母整数比时，调用者需要的是“最近的一个”，不能由实现细节任意换值。CPython 的 Fraction.limit_denominator 一直用真实公开函数表达这一责任；源码另明确等距时优先较小分母、分母仍相同时取较低值。在分母上限为 1 时，1/2 的结果为 0，不是 1。这里不假设某个特定产品使用该库，也没有发现生产事故。

## 从承诺出发选择检查

[v3.11.0 固定源码](https://github.com/python/cpython/blob/deaf509e8fc6e0363bd6f26d52ad42f976ec42f2/Lib/fractions.py#L202-L255)先构造两个候选再比较它们到原数的距离。[v3.12.0 固定源码](https://github.com/python/cpython/blob/0fb18b02c8ad56299d6a2910be0bab8ad601ef24/Lib/fractions.py#L340-L396)改成整数比较、用内部方法构造已约分的返回值；两处真实变化可见[整数比较改动](https://github.com/python/cpython/commit/420f0df862cf2290ad6a5e25286925ad197c9ef5)和[内部构造改动](https://github.com/python/cpython/commit/4f3786b7616dd464242b88ad6914053d409fe9d2)。要核守卫和返回表示都没有让承诺改变，而不是看改动很小就复用旧结论。

一种独立精确判据：给输入分数 n/d 和整数上限，逐一取允许的正整数分母 q，最接近的分子只能在 n×q/d 的相邻两整数中取得。对候选约分，用“分子偏差乘另一候选分母”比较精确距离；等距再按约定排序。这个判据不复刻源函数的连分数过程，可直接检查真实函数输出。当代项目在没有适配的代码级验证器时可采用这一路，但有限域必须写明。

## 用一个现有 Python 复核三个实际输入

在获准的离线临时目录，将 [CPython v3.12.0 的固定 `Lib/fractions.py` 原文件](https://raw.githubusercontent.com/python/cpython/0fb18b02c8ad56299d6a2910be0bab8ad601ef24/Lib/fractions.py) 保存为 `fixed-fractions.py`，保留原字节。用目录外已有的 Python；不安装库。断网后在临时目录运行以下命令。程序先核文件身份，不导入宿主自带的同名模块来冒充目标。

```sh
python3 -I -B - <<'PYTHON'
import hashlib
import runpy
from pathlib import Path

source = Path("fixed-fractions.py")
if hashlib.sha256(source.read_bytes()).hexdigest() != (
    "8e8332fbb22d666ee48e1aae31d7e1c19a2508c0e3ceb5e9f7f043efbe529a08"
):
    raise SystemExit("not the fixed CPython v3.12.0 source")
fraction = runpy.run_path(str(source))["Fraction"]
for numerator, denominator, limit, expected in (
    (7, 5, 3, (4, 3)),
    (1, 2, 1, (0, 1)),
    (-5, 2, 1, (-3, 1)),
):
    result = fraction(numerator, denominator).limit_denominator(limit)
    actual = (result.numerator, result.denominator)
    print(f"{numerator}/{denominator}; max={limit}: {actual[0]}/{actual[1]}")
    if actual != expected:
        raise SystemExit(f"expected {expected[0]}/{expected[1]}")
PYTHON
```

- **先算预期。** 分母上限为 3 时，最接近 7/5 的三个候选分别为 1、3/2、4/3，误差为 2/5、1/10、1/15，所以应得 4/3。分母上限为 1 时只比较整数：1/2 距离 0 和 1 相同，取 0；−5/2 距离 −3 和 −2 相同，取 −3。预期不从被检查函数得出。
- **再记结果。** 记录实际 Python 版本、源文件摘要、输出和整条命令的退出状态。三组返回值都一致才结束于 0；取不到、验不了原件或宿主不能加载时，不报告性质通过，也不拿别版源码补位。这段在 Linux 的 CPython 3.12.14 用上述固定原件实际跑到了三组预期值。
- **只签这一小步。** 这是另取证的三次真实调用；两个等距输入只检查分母相同时取较低值，不检查不同分母间的选择。没有改动源码制造故障，没有重跑两版历史检查、TLC 或 Statechart，也没有证明任意输入。要重做下面的历史运行，仍需当轮完整的入口、工具、输入及证据。

## 实际所见，以及怎样识别过时验证

- 两版固定源均在同一个 Python 3.12.14 宿主加载，未把当前已安装同名库当成目标，也没有声称跑过完整 Python 3.11, 3.12 发行环境。每一正常基准执行 9840 个合法组合（分子 −20 至 20、输入分母 1 至 20、上限 1 至 12），另加一次已在集合内的定点探针与两个非法上限测试，合计 9843 次调用。正常范围内未发现违反。
- 在各自隔离副本的实际比较去掉处理等号的分支条件，保持输入和性质不变。两版均实际返回 1 而非 0。原字节恢复后同一检查重新给出范围内未发现违反。这个破坏不是线上缺陷或 CPython 的发布错误。它只证明等距选择能被这套检查抓错；其它分母约束、归约与最近性只得到了固定域的检查结果，未分别验证故障检出能力。
- 另把 528 行实取的固定输入输出（分子 −5 至 5、输入分母 1 至 8、上限 1 至 6）交给独立 TLA+ 关系规格。在 [TLA+ Tools v1.7.4](https://github.com/tlaplus/tlaplus/releases/tag/v1.7.4) 发行包中的 TLC2 2.19 实查，基准和撤销的有限模型均 528 个不同状态、队列为空；故障均违反平局性质。TLC 的原反例输入为 −5/2、上限 1，故障返回 −2，应取 −3；不是 Python 检查先报的 1/2。以后处理类似结果，应按同一轮真实输入和输出逐一对应，不把两条反例拼起来。
- 旧工具如果仍读旧源，也会继续通过且证明不了新版。把新版装进旧身份应先拒绝；随后查改动如何改变候选比较与构造、为何采用承诺不变，才给新版重挂映射及同范围三次检查。在此案例只更新这项检查的对应修订；其它代码和真实性质的更大主张不推断。

TLA+ 在这里检查一个有限的**实际观测关系**，不是把解释器、运行过程和实际函数内部代码翻译成形式语义；没有验证所有输入、所有 Python API、运行性能或无界性质。若项目交给另一人落地，要有项目明确采用的入口、确切运行命令、受检源码及工具身份、反例与复原证据。上述历史整轮给公开源码、检查范围和实际所见；不随当轮完整工具日志、脚本或捕获结果表，不能仅凭本页原样重做那些整轮。不从这份案例推断任何采用项目已安装或验过工具；复跑需有经批准的隔离环境与实际项目入口。源文许可仅覆盖相应上游文件。
